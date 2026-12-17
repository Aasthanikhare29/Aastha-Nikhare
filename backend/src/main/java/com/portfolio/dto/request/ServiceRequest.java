package com.portfolio.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class ServiceRequest {
    @NotBlank
    private String title;

    @JsonAlias({"fullDescription", "shortDescription"})
    private String description;

    private String icon;
    private String iconColor;
    private String imageUrl;
    private Boolean featured;

    @JsonAlias("order")
    private Integer sortOrder;

    private List<String> features;
}
