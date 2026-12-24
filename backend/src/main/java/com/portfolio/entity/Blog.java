package com.portfolio.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.portfolio.util.jackson.BlogTagNameSerializer;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "blogs")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Blog extends ExtraFields {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(unique = true)
    private String slug;

    @Column(columnDefinition = "TEXT")
    private String content;

    @Column(name = "excerpt", columnDefinition = "TEXT")
    private String excerpt;

    @Column(name = "cover_image")
    private String coverImage;

    @JsonProperty("readingTime")
    @Column(name = "read_time")
    private Integer readTime;

    private Boolean published;

    @Column(name = "published_at")
    private LocalDate publishedAt;

    @Column(name = "created_at")
    private LocalDate createdAt;

    @JsonSerialize(contentUsing = BlogTagNameSerializer.class)
    @ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    @JoinTable(
        name = "blog_tags_join",
        joinColumns = @JoinColumn(name = "blog_id"),
        inverseJoinColumns = @JoinColumn(name = "tag_id")
    )
    @Builder.Default
    private Set<BlogTag> tags = new HashSet<>();

    /** Blog posts have a real published column, and stay private until it is set. */
    @Override
    public boolean shown() {
        return Boolean.TRUE.equals(published);
    }
}
