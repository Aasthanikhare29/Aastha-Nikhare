package com.portfolio.entity;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.portfolio.util.jackson.ProjectTechnologyNameSerializer;
import com.portfolio.util.jackson.ProjectFeatureTextSerializer;
import com.portfolio.util.jackson.ProjectGalleryImageUrlSerializer;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "projects")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Project extends ExtraFields {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(name = "slug", unique = true)
    private String slug;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "short_summary", columnDefinition = "TEXT")
    private String shortSummary;

    @Column(name = "tech_stack", columnDefinition = "TEXT")
    private String techStack;

    @Column(name = "live_url")
    private String liveUrl;

    @Column(name = "github_url")
    private String githubUrl;

    @Column(name = "cover_image")
    private String coverImage;

    private String category;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    private Boolean featured;

    private Integer sortOrder;

    @Column(name = "created_at")
    private LocalDate createdAt;

    @JsonSerialize(contentUsing = ProjectTechnologyNameSerializer.class)
    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<ProjectTechnology> technologies = new ArrayList<>();

    @JsonSerialize(contentUsing = ProjectGalleryImageUrlSerializer.class)
    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<ProjectGalleryImage> galleryImages = new ArrayList<>();

    @JsonSerialize(contentUsing = ProjectFeatureTextSerializer.class)
    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<ProjectFeature> features = new ArrayList<>();
}
