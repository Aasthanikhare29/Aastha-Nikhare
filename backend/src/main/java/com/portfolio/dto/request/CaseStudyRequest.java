package com.portfolio.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.portfolio.util.jackson.LenientLocalDateDeserializer;
import jakarta.validation.constraints.NotBlank;
import java.util.Set;
import lombok.*;
import java.time.LocalDate;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class CaseStudyRequest extends ExtraFieldsRequest {
    @NotBlank
    private String title;
    private String slug;
    private String client;
    private String role;
    private String duration;

    @JsonAlias("projectOverview")
    private String overview;

    @JsonAlias("challenges")
    private String challenge;

    @JsonAlias("solutions")
    private String solution;

    private String results;
    private String coverImage;
    private String projectUrl;
    private Boolean featured;

    @JsonDeserialize(using = LenientLocalDateDeserializer.class)
    private LocalDate completionDate;

    private List<String> gallery;

    @Override
    protected Set<String> extraNames() {
        return Set.of(
            "published", "subtitle", "category", "problemStatement", "goals", "research", "userPersonas",
            "userFlow", "wireframes", "designDecisions", "finalOutcome", "lessonsLearned", "toolsUsed",
            "relatedProject", "seoTitle", "seoDescription"
        );
    }
}
