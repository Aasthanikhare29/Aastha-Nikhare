package com.portfolio.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "case_study_gallery_images")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CaseStudyGalleryImage {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "case_study_id", nullable = false)
    private CaseStudy caseStudy;

    @Column(nullable = false)
    private String url;

    private String caption;

    private Integer sortOrder;
}
