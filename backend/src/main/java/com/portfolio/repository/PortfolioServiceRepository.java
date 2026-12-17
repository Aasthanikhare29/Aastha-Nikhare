package com.portfolio.repository;

import com.portfolio.entity.PortfolioService;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PortfolioServiceRepository extends JpaRepository<PortfolioService, Long> {

    @EntityGraph(attributePaths = "features")
    List<PortfolioService> findAllByOrderBySortOrderAsc();

    @EntityGraph(attributePaths = "features")
    List<PortfolioService> findByFeaturedTrueOrderBySortOrderAsc();
}
