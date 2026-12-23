package com.portfolio.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.portfolio.util.jackson.ExperienceSkillNameSerializer;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "experiences")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Experience extends ExtraFields {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String company;

    @Column(nullable = false)
    private String role;

    private String location;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "current")
    private Boolean current;

    @Column(name = "company_logo")
    private String companyLogo;

    @Column(name = "company_url")
    private String companyUrl;

    @JsonProperty("order")
    private Integer sortOrder;

    @JsonProperty("technologies")
    @JsonSerialize(contentUsing = ExperienceSkillNameSerializer.class)
    @OneToMany(mappedBy = "experience", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<ExperienceSkill> skills = new ArrayList<>();
}
