package com.portfolio.repository;

import com.portfolio.entity.Blog;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface BlogRepository extends JpaRepository<Blog, Long> {

    @EntityGraph(attributePaths = "tags")
    List<Blog> findAllByOrderByCreatedAtDesc();

    @EntityGraph(attributePaths = "tags")
    List<Blog> findByPublishedTrueOrderByPublishedAtDesc();

    @EntityGraph(attributePaths = "tags")
    Optional<Blog> findBySlug(String slug);
}
