package com.portfolio.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.NotBlank;
import java.util.Set;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class SkillRequest extends ExtraFieldsRequest {
    @NotBlank
    private String name;
    private String category;
    private Integer proficiency;
    private String icon;
    private String iconColor;

    @JsonAlias("order")
    private Integer sortOrder;

    @Override
    protected Set<String> extraNames() {
        return Set.of(
            "featured", "visible"
        );
    }
}
