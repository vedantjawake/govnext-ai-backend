package com.govnext.backend.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;

import java.util.Map;
import java.util.List;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/ai")
@SuppressWarnings({"null","unchecked"})
public class AiController {

    private final RestClient pythonClient = RestClient.create("http://localhost:8000");
    private final ObjectMapper objectMapper = new ObjectMapper();

    // ── Chat ──────────────────────────────────────────────────────────────────
    @PostMapping(value = "/chat", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<String> chat(@RequestBody Map<String, Object> chatRequest) {
        try {
            return pythonClient.post()
                    .uri("/routes/chat")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(chatRequest)
                    .retrieve()
                    .toEntity(String.class);
        } catch (Exception e) {
            // Python AI service not running — use local knowledge base
            String message = chatRequest.getOrDefault("message", "").toString().toLowerCase();
            String reply = localChatResponse(message);
            return ResponseEntity.ok("{\"reply\":\"" + escapeJson(reply) + "\"}");
        }
    }

    // ── Resume Analysis ───────────────────────────────────────────────────────
    @PostMapping(value = "/resume", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<String> resume(@RequestBody Map<String, Object> resumeRequest) {
        try {
            return pythonClient.post()
                    .uri("/routes/resume")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(resumeRequest)
                    .retrieve()
                    .toEntity(String.class);
        } catch (Exception e) {
            String resumeText = resumeRequest.getOrDefault("resumeText", "").toString().toLowerCase();
            String result = localResumeAnalysis(resumeText);
            return ResponseEntity.ok(result);
        }
    }

    // ── OCR ───────────────────────────────────────────────────────────────────
    @PostMapping(value = "/ocr", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<String> ocr(@RequestBody Object ocrRequest) {
        try {
            return pythonClient.post()
                    .uri("/routes/ocr")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(ocrRequest)
                    .retrieve()
                    .toEntity(String.class);
        } catch (Exception e) {
            return ResponseEntity.ok("{\"text\":\"OCR service unavailable. Please ensure the Python AI service is running.\"}");
        }
    }

    // ── Local fallback: rule-based career Q&A ────────────────────────────────
    private String localChatResponse(String message) {
        if (contains(message, "ssc", "cgl", "chsl", "combined graduate")) {
            return "SSC CGL (Combined Graduate Level) is conducted by Staff Selection Commission for Group B and C posts. Eligibility: Graduate degree, Age 18-32 years. Exam has 4 tiers. Apply at ssc.gov.in. SSC CHSL is for 10+2 pass candidates, Age 18-27 years for LDC/DEO/PA posts.";
        }
        if (contains(message, "upsc", "ias", "civil services", "ips", "ifs")) {
            return "UPSC Civil Services Examination is for IAS, IPS, IFS and other Group A central services. Eligibility: Graduate degree from any recognized university, Age 21-32 years (6 attempts for General). Exam has 3 stages: Prelims, Mains and Interview. Apply at upsc.gov.in.";
        }
        if (contains(message, "ibps", "bank", "probationary officer", "po", "clerk")) {
            return "IBPS conducts PO and Clerk exams for public sector banks. IBPS PO: Graduate, Age 20-30 years, salary ~₹52,000/month. IBPS Clerk: Graduate, Age 20-28 years. Both have Prelims + Mains exam pattern. Apply at ibps.in. SBI conducts its own exams at sbi.co.in/careers.";
        }
        if (contains(message, "rrb", "railway", "ntpc", "group d")) {
            return "Railway Recruitment Boards (RRB) recruit for Indian Railways. RRB NTPC: 12th pass/Graduate for various posts, Age 18-30. RRB Group D: 10th + ITI, Age 18-33, ~1 lakh vacancies. Both have CBT exams. Apply at indianrailways.gov.in.";
        }
        if (contains(message, "drdo", "scientist", "defence", "defense")) {
            return "DRDO recruits Scientist B through CEPTAM exam for Computer Science, Electronics, Mechanical and other engineering disciplines. Eligibility: B.E/B.Tech with 60%+, Age 18-28 years. Salary Level 10 (~₹56,100). Apply at drdo.gov.in/drdo/ceptam.";
        }
        if (contains(message, "isro", "space", "scientist engineer")) {
            return "ISRO recruits Scientists/Engineers SC for Chandrayaan, Gaganyaan and other space missions. Eligibility: B.E/B.Tech with 65% in relevant discipline, Age up to 35 years. Salary Level 10. Apply at isro.gov.in/careers.";
        }
        if (contains(message, "nda", "national defence", "army", "air force", "navy")) {
            return "NDA (National Defence Academy) exam is for entry into Army, Navy and Air Force. Eligibility: 12th pass (PCM for Air Force/Navy), Age 16.5-19.5 years, unmarried. Written exam followed by SSB interview. Salary after training ~₹56,100. Apply at upsc.gov.in.";
        }
        if (contains(message, "age", "limit", "relaxation")) {
            return "Government job age relaxations: SC/ST get +5 years, OBC get +3 years, PWD get +10 years (General), +13 (OBC), +15 (SC/ST). Ex-servicemen get relaxation up to 3-8 years based on service. Check the specific recruitment notification for exact limits.";
        }
        if (contains(message, "obc", "sc", "st", "category", "reservation")) {
            return "Government reservation: SC: 15%, ST: 7.5%, OBC (non-creamy layer): 27%, EWS: 10%. To claim OBC benefit you must have valid non-creamy layer certificate. OBC creamy layer income limit is ₹8 lakh/year. Certificates must be issued by competent authority.";
        }
        if (contains(message, "salary", "pay scale", "7th cpc", "pay matrix")) {
            return "Government salaries follow the 7th Pay Commission Pay Matrix. Level 1 (Group D): ~₹18,000 basic. Level 4 (SSC CHSL): ~₹25,500. Level 6 (SSC CGL/IBPS PO): ~₹35,400-44,900. Level 10 (DRDO/ISRO/UPSC): ~₹56,100. HRA, DA and other allowances are added on top.";
        }
        if (contains(message, "preparation", "study", "tips", "strategy", "how to prepare")) {
            return "Government exam preparation tips:\\n1. Understand the syllabus and exam pattern\\n2. Focus on NCERT books for basics\\n3. Practice previous year question papers\\n4. Follow Current Affairs daily (The Hindu, PIB)\\n5. Join a test series for mock exams\\n6. Study General Studies, Quantitative Aptitude, Reasoning, and English\\n7. Stay consistent — most exams need 6-12 months of preparation.";
        }
        if (contains(message, "eligib", "qualify", "qualification", "degree")) {
            return "Most central government jobs require: Group D - 10th pass/ITI. Group C (Clerk, LDC) - 10+2 (12th pass). Group B (SSC CGL, Banking) - Bachelor's Degree. Group A (UPSC, DRDO, ISRO) - Bachelor's/Master's Degree or B.E/B.Tech. Always read the official notification for exact qualification requirements.";
        }
        if (contains(message, "document", "certificate", "required")) {
            return "Common documents required for government job applications: 10th/12th/Degree Marksheets & Certificate, Caste Certificate (if applicable), Domicile/State Certificate, Date of Birth proof, Recent passport-size photographs, Signature, Valid ID proof (Aadhaar/PAN), Non-creamy layer certificate (for OBC). Keep both originals and self-attested copies ready.";
        }
        if (contains(message, "hello", "hi ", "hey", "good morning", "good afternoon")) {
            return "Hello! I'm your GovCareer AI assistant. I can help you with:\\n• Government job information and eligibility\\n• SSC, UPSC, IBPS, RRB, DRDO, ISRO exam details\\n• Age limits and reservation policies\\n• Salary and pay scale information\\n• Application procedures\\n\\nWhat would you like to know?";
        }
        return "I can help you with government career guidance including SSC, UPSC, IBPS, RRB, DRDO, ISRO and other central/state government recruitment. Please ask about specific exams, eligibility criteria, age limits, salary, reservation policies, or preparation strategies. Note: The AI microservice is not running — I'm using my built-in knowledge base.";
    }

    private String localResumeAnalysis(String resumeText) {
        List<String> skills = new java.util.ArrayList<>();
        List<String> qualifications = new java.util.ArrayList<>();
        List<String> jobs = new java.util.ArrayList<>();

        // Skill detection
        String[] techSkills = {"java","python","c++","sql","javascript","react","spring","machine learning",
                "data analysis","excel","word","communication","leadership","management","accounting"};
        for (String s : techSkills) {
            if (resumeText.contains(s)) skills.add(capitalize(s));
        }

        // Qualification detection
        if (resumeText.contains("b.e") || resumeText.contains("b.tech") || resumeText.contains("bachelor of engineering"))
            qualifications.add("B.E/B.Tech Engineering");
        if (resumeText.contains("bca") || resumeText.contains("bachelor of computer"))
            qualifications.add("BCA Computer Applications");
        if (resumeText.contains("bsc") || resumeText.contains("b.sc"))
            qualifications.add("B.Sc Science");
        if (resumeText.contains("ba ") || resumeText.contains("bachelor of arts"))
            qualifications.add("B.A Arts");
        if (resumeText.contains("mca") || resumeText.contains("master of computer"))
            qualifications.add("MCA Computer Applications");
        if (resumeText.contains("mba") || resumeText.contains("master of business"))
            qualifications.add("MBA Business Administration");
        if (resumeText.contains("12th") || resumeText.contains("hsc") || resumeText.contains("higher secondary"))
            qualifications.add("12th / Higher Secondary");
        if (resumeText.contains("10th") || resumeText.contains("ssc") || resumeText.contains("matriculation"))
            qualifications.add("10th / Matriculation");
        if (qualifications.isEmpty()) qualifications.add("Qualification not detected — please add degree details");

        // Job suggestions based on qualifications
        if (resumeText.contains("b.e") || resumeText.contains("b.tech") || resumeText.contains("engineering")) {
            jobs.add("SSC JE (Junior Engineer)"); jobs.add("DRDO Scientist B"); jobs.add("ISRO Scientist/Engineer SC"); jobs.add("IBPS SO IT Officer");
        }
        if (resumeText.contains("bca") || resumeText.contains("mca") || resumeText.contains("computer")) {
            jobs.add("SSC CGL (Data Entry / Asst)"); jobs.add("IBPS SO IT Officer"); jobs.add("DRDO CEPTAM (Computer Science)");
        }
        if (jobs.isEmpty()) {
            jobs.add("SSC CGL"); jobs.add("IBPS PO"); jobs.add("RRB NTPC"); jobs.add("SBI Clerk");
        }

        String summary = qualifications.isEmpty() ? "General graduate profile" :
                "Profile shows " + qualifications.get(0) + " background" +
                        (skills.isEmpty() ? "." : " with skills in " + String.join(", ", skills.subList(0, Math.min(3, skills.size()))) + ".");

        try {
            ObjectMapper m = new ObjectMapper();
            Map<String,Object> result = Map.of(
                    "skills", skills.isEmpty() ? List.of("Communication", "Computer Basics") : skills,
                    "qualifications", qualifications,
                    "jobMatches", jobs,
                    "summary", summary
            );
            return m.writeValueAsString(result);
        } catch (Exception ex) {
            return "{\"skills\":[],\"qualifications\":[],\"jobMatches\":[],\"summary\":\"Analysis failed.\"}";
        }
    }

    private boolean contains(String text, String... keywords) {
        for (String kw : keywords) if (text.contains(kw)) return true;
        return false;
    }

    private String capitalize(String s) {
        if (s == null || s.isEmpty()) return s;
        return s.substring(0,1).toUpperCase() + s.substring(1);
    }

    private String escapeJson(String s) {
        return s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n").replace("\r", "");
    }
}
