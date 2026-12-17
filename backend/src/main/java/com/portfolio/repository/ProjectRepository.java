package com.portfolio.repository;

import com.portfolio.entity.Project;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {

    @EntityGraph(attributePaths = "technologies")
    List<Project> findAllByOrderBySortOrderAsc();

    @EntityGraph(attributePaths = "technologies")
    List<Project> findByFeaturedTrueOrderBySortOrderAsc();

    @EntityGraph(attributePaths = "technologies")
    Optional<Project> findBySlug(String slug);
}
