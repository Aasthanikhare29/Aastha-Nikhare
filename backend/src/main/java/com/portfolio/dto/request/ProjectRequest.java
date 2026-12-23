package com.portfolio.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.NotBlank;
import java.util.Set;
import lombok.*;
import java.time.LocalDate;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class ProjectRequest extends ExtraFieldsRequest {
    @NotBlank
    private String title;
    private String slug;
    private String description;
    private String shortSummary;
    private String techStack;
    private String liveUrl;
    private String githubUrl;

    @JsonAlias("image")
    private String coverImage;

    private String category;
    private LocalDate startDate;
    private LocalDate endDate;
    private Boolean featured;

    @JsonAlias("order")
    private Integer sortOrder;

    private List<String> technologies;
    private List<String> features;
    private List<String> galleryImages;
    private List<String> galleryCaptions;

    @Override
    protected Set<String> extraNames() {
        return Set.of(
            "published", "clientName", "role", "projectDate", "duration", "fullDescription", "figmaUrl",
            "challenges", "solutions", "results", "lessonsLearned", "caseStudyUrl", "seoTitle",
            "seoDescription"
        );
    }
}
