package com.portfolio.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.NotBlank;
import java.util.Set;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class TestimonialRequest extends ExtraFieldsRequest {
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

    @Override
    protected Set<String> extraNames() {
        return Set.of(
            "approved", "visible"
        );
    }
}
