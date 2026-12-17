package com.portfolio.repository;

import com.portfolio.entity.CaseStudy;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CaseStudyRepository extends JpaRepository<CaseStudy, Long> {

    @EntityGraph(attributePaths = "galleryImages")
    List<CaseStudy> findAllByOrderByCompletionDateDesc();

    @EntityGraph(attributePaths = "galleryImages")
    List<CaseStudy> findByFeaturedTrueOrderByCompletionDateDesc();

    @EntityGraph(attributePaths = "galleryImages")
    Optional<CaseStudy> findBySlug(String slug);
}
