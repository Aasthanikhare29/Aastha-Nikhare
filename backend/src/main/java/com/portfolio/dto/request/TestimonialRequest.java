package com.portfolio.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class TestimonialRequest {
    @NotBlank
    private String name;

    @NotBlank
    private String role;

    private String company;
    private String content;
    private Integer rating;

    @JsonAlias("avatar")
    private String avatarUrl;

    private Boolean featured;

    @JsonAlias("order")
    private Integer sortOrder;
}
