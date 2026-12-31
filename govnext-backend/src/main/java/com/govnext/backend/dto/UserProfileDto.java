package com.govnext.backend.dto;

import java.time.LocalDate;
import java.util.List;

public class UserProfileDto {

    private Long id;
    private String name;
    private String email;
    private LocalDate dob;
    private String state;
    private String category;
    private String experience;
    private List<String> qualifications;
    private List<String> skills;

    public UserProfileDto() {}

    // Full constructor
    public UserProfileDto(Long id, String name, String email, LocalDate dob, String state,
                          String category, String experience,
                          List<String> qualifications, List<String> skills) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.dob = dob;
        this.state = state;
        this.category = category;
        this.experience = experience;
        this.qualifications = qualifications;
        this.skills = skills;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public LocalDate getDob() { return dob; }
    public void setDob(LocalDate dob) { this.dob = dob; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }

    public List<String> getQualifications() { return qualifications; }
    public void setQualifications(List<String> qualifications) { this.qualifications = qualifications; }

    public List<String> getSkills() { return skills; }
    public void setSkills(List<String> skills) { this.skills = skills; }
}
