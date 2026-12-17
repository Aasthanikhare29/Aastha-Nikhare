package com.portfolio.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class SkillRequest {
    @NotBlank
    private String name;
    private String category;
    private Integer proficiency;
    private String icon;
    private String iconColor;

    @JsonAlias("order")
    private Integer sortOrder;
}
