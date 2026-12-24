package com.portfolio.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.portfolio.util.jackson.CaseStudyImageUrlSerializer;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "case_studies")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CaseStudy extends ExtraFields {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(unique = true)
    private String slug;

    @Column(nullable = false)
    private String client;

    private String role;
    private String duration;

    @JsonProperty("projectOverview")
    @Column(columnDefinition = "TEXT")
    private String overview;

    @JsonProperty("challenges")
    @Column(columnDefinition = "TEXT")
    private String challenge;

    @JsonProperty("solutions")
    @Column(columnDefinition = "TEXT")
    private String solution;

    @Column(columnDefinition = "TEXT")
    private String results;

    @Column(name = "cover_image")
    private String coverImage;

    @Column(name = "project_url")
    private String projectUrl;

    private Boolean featured;

    @Column(name = "completion_date")
    private LocalDate completionDate;

    @Column(name = "created_at")
    private LocalDate createdAt;

    @JsonProperty("gallery")
    @JsonSerialize(contentUsing = CaseStudyImageUrlSerializer.class)
    @OneToMany(mappedBy = "caseStudy", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<CaseStudyGalleryImage> galleryImages = new ArrayList<>();
}
