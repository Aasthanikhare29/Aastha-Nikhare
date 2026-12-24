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
public class ExperienceRequest extends ExtraFieldsRequest {
    @NotBlank
    private String company;

    @NotBlank
    private String role;

    private String location;
    private String description;
    @JsonDeserialize(using = LenientLocalDateDeserializer.class)
    private LocalDate startDate;

    @JsonDeserialize(using = LenientLocalDateDeserializer.class)
    private LocalDate endDate;
    private Boolean current;
    private String companyLogo;
    private String companyUrl;

    @JsonAlias("order")
    private Integer sortOrder;

    @JsonAlias("technologies")
    private List<String> skills;

    @Override
    protected Set<String> extraNames() {
        return Set.of(
            "employmentType", "responsibilities", "visible"
        );
    }
}
