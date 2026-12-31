package com.govnext.backend.controller;

import com.govnext.backend.dto.UserProfileDto;
import com.govnext.backend.entity.Job;
import com.govnext.backend.entity.User;
import com.govnext.backend.exception.ResourceNotFoundException;
import com.govnext.backend.repository.JobRepository;
import com.govnext.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.Period;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;

    public UserController(UserRepository userRepository, JobRepository jobRepository) {
        this.userRepository = userRepository;
        this.jobRepository = jobRepository;
    }

    /** GET /api/users/me — return current user's full profile */
    @GetMapping("/me")
    public ResponseEntity<UserProfileDto> getMyProfile(Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return ResponseEntity.ok(toDto(user));
    }

    /** PUT /api/users/me — update current user's profile */
    @PutMapping("/me")
    public ResponseEntity<UserProfileDto> updateMyProfile(
            @RequestBody UserProfileDto dto,
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (dto.getName() != null && !dto.getName().isBlank()) user.setName(dto.getName());
        if (dto.getDob() != null) user.setDob(dto.getDob());
        if (dto.getState() != null) user.setState(dto.getState());
        if (dto.getCategory() != null) user.setCategory(dto.getCategory());
        if (dto.getExperience() != null) user.setExperience(dto.getExperience());

        userRepository.save(user);
        return ResponseEntity.ok(toDto(user));
    }

    /**
     * GET /api/users/me/recommended-jobs
     * Returns jobs that match the user's profile (eligibility text, category, location).
     * Uses keyword matching against job.eligibility and job.description fields.
     */
    @GetMapping("/me/recommended-jobs")
    public ResponseEntity<List<Job>> getRecommendedJobs(Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        List<Job> allJobs = jobRepository.findAll();
        List<Job> matched = new ArrayList<>();

        int age = (user.getDob() != null)
                ? Period.between(user.getDob(), LocalDate.now()).getYears()
                : -1;

        String category = user.getCategory() != null ? user.getCategory().toLowerCase() : "";
        String state    = user.getState() != null ? user.getState().toLowerCase() : "";
        String experience = user.getExperience() != null ? user.getExperience().toLowerCase() : "";

        for (Job job : allJobs) {
            String eligText = (job.getEligibility() != null ? job.getEligibility() : "").toLowerCase();
            String descText = (job.getDescription() != null ? job.getDescription() : "").toLowerCase();
            String combined = eligText + " " + descText;

            int score = 0;

            // Age check — look for patterns like "18-32" in eligibility text
            if (age > 0) {
                java.util.regex.Matcher m = java.util.regex.Pattern
                        .compile("(\\d+)\\s*[-–]\\s*(\\d+)\\s*years")
                        .matcher(eligText);
                if (m.find()) {
                    int minAge = Integer.parseInt(m.group(1));
                    int maxAge = Integer.parseInt(m.group(2));
                    if (age >= minAge && age <= maxAge) score += 3;
                } else {
                    score += 1; // no age rule defined — consider a soft match
                }
            }

            // Category match (OBC, SC, ST, General, EWS)
            if (!category.isEmpty()) {
                if (combined.contains(category)) score += 2;
                else if (category.equals("general") || combined.contains("any category")) score += 2;
            }

            // Location / state match
            if (!state.isEmpty() && (combined.contains(state) || combined.contains("pan india") || combined.contains("all india")))
                score += 1;

            // Experience match
            if (!experience.isEmpty()) {
                if (experience.equals("fresher") && (combined.contains("fresher") || combined.contains("fresh graduates")))
                    score += 2;
                else if (combined.contains(experience)) score += 1;
            }

            // Basic threshold: include if score >= 2
            if (score >= 2) matched.add(job);
        }

        // If profile is too sparse, fall back to all jobs
        if (age < 0 && category.isEmpty() && state.isEmpty()) {
            return ResponseEntity.ok(allJobs);
        }

        return ResponseEntity.ok(matched.isEmpty() ? allJobs : matched);
    }

    // ── helpers ────────────────────────────────────────────────
    private UserProfileDto toDto(User user) {
        return new UserProfileDto(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getDob(),
                user.getState(),
                user.getCategory(),
                user.getExperience(),
                Collections.emptyList(),
                Collections.emptyList()
        );
    }
}
