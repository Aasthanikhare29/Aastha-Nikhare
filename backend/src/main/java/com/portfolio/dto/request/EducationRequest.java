package com.portfolio.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.portfolio.util.jackson.LenientDoubleDeserializer;
import com.portfolio.util.jackson.LenientLocalDateDeserializer;
import jakarta.validation.constraints.NotBlank;
import java.util.Set;
import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class EducationRequest extends ExtraFieldsRequest {
    @NotBlank
    private String institution;

    @NotBlank
    private String degree;

    private String field;
    private String description;
    private String location;

    @JsonAlias("startYear")
    @JsonDeserialize(using = LenientLocalDateDeserializer.class)
    private LocalDate startDate;

    @JsonAlias("endYear")
    @JsonDeserialize(using = LenientLocalDateDeserializer.class)
    private LocalDate endDate;

    @JsonAlias("grade")
    @JsonDeserialize(using = LenientDoubleDeserializer.class)
    private Double gpa;

    private String institutionLogo;

    @JsonAlias("order")
    private Integer sortOrder;

    @Override
    protected Set<String> extraNames() {
        return Set.of(
            "gradeText", "achievements", "visible"
        );
    }
}
