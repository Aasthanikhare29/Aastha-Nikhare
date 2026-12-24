package com.portfolio.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.portfolio.util.jackson.YearLocalDateSerializer;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "education")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Education extends ExtraFields {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String institution;

    @Column(nullable = false)
    private String degree;

    private String field;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String location;

    @JsonProperty("startYear")
    @JsonSerialize(using = YearLocalDateSerializer.class)
    @Column(name = "start_date")
    private LocalDate startDate;

    @JsonProperty("endYear")
    @JsonSerialize(using = YearLocalDateSerializer.class)
    @Column(name = "end_date")
    private LocalDate endDate;

    @JsonProperty("grade")
    private Double gpa;

    @Column(name = "institution_logo")
    private String institutionLogo;

    @JsonProperty("order")
    private Integer sortOrder;
}
