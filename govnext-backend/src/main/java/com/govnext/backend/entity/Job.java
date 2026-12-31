package com.govnext.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "jobs")
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String department;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String location;
    private Double salary;

    @Column(columnDefinition = "TEXT")
    private String applyLink;

    private String lastDate;
    private String vacancies;
    private String eligibility;

    public Job() {}

    public Job(String title, String department, String description, String location, Double salary) {
        this.title = title;
        this.department = department;
        this.description = description;
        this.location = location;
        this.salary = salary;
    }

    public Job(String title, String department, String description, String location, Double salary,
               String applyLink, String lastDate, String vacancies, String eligibility) {
        this.title = title;
        this.department = department;
        this.description = description;
        this.location = location;
        this.salary = salary;
        this.applyLink = applyLink;
        this.lastDate = lastDate;
        this.vacancies = vacancies;
        this.eligibility = eligibility;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public Double getSalary() { return salary; }
    public void setSalary(Double salary) { this.salary = salary; }

    public String getApplyLink() { return applyLink; }
    public void setApplyLink(String applyLink) { this.applyLink = applyLink; }

    public String getLastDate() { return lastDate; }
    public void setLastDate(String lastDate) { this.lastDate = lastDate; }

    public String getVacancies() { return vacancies; }
    public void setVacancies(String vacancies) { this.vacancies = vacancies; }

    public String getEligibility() { return eligibility; }
    public void setEligibility(String eligibility) { this.eligibility = eligibility; }
}