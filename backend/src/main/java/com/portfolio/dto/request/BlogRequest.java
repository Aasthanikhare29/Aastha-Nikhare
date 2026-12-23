package com.portfolio.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.portfolio.util.jackson.LenientIntegerDeserializer;
import com.portfolio.util.jackson.LenientStringSetDeserializer;
import jakarta.validation.constraints.NotBlank;
import java.util.Set;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class BlogRequest extends ExtraFieldsRequest {
    @NotBlank
    private String title;
    private String slug;
    private String content;
    private String excerpt;
    private String coverImage;

    @JsonAlias("readingTime")
    @JsonDeserialize(using = LenientIntegerDeserializer.class)
    private Integer readTime;

    private Boolean published;

    @JsonDeserialize(using = LenientStringSetDeserializer.class)
    private Set<String> tags;

    @Override
    protected Set<String> extraNames() {
        return Set.of(
            "category", "author", "publishDate", "featured", "seoTitle", "seoDescription"
        );
    }
}
