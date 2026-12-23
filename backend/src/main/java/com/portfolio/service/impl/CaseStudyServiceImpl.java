package com.portfolio.service.impl;

import com.portfolio.dto.request.CaseStudyRequest;
import com.portfolio.entity.CaseStudy;
import com.portfolio.entity.CaseStudyGalleryImage;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.repository.CaseStudyRepository;
import com.portfolio.service.CaseStudyService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CaseStudyServiceImpl implements CaseStudyService {

    private final CaseStudyRepository caseStudyRepository;

    @Override
    public List<CaseStudy> getAllCaseStudies() {
        return caseStudyRepository.findAllByOrderByCompletionDateDesc();
    }

    @Override
    public CaseStudy getCaseStudyById(Long id) {
        return caseStudyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("CaseStudy", id));
    }

    @Override
    public CaseStudy getCaseStudyBySlug(String slug) {
        return caseStudyRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("CaseStudy not found with slug: " + slug));
    }

    @Override
    @Transactional
    public CaseStudy createCaseStudy(CaseStudyRequest request) {
        CaseStudy cs = CaseStudy.builder()
                .title(request.getTitle())
                .slug(request.getSlug())
                .client(normalizeClient(request.getClient()))
                .role(request.getRole())
                .duration(request.getDuration())
                .overview(request.getOverview())
                .challenge(request.getChallenge())
                .solution(request.getSolution())
                .results(request.getResults())
                .coverImage(request.getCoverImage())
                .projectUrl(request.getProjectUrl())
                .featured(request.getFeatured() != null ? request.getFeatured() : false)
                .completionDate(request.getCompletionDate())
                .createdAt(LocalDate.now())
                .build();
        cs.setGalleryImages(buildGallery(cs, request.getGallery()));
        cs.mergeExtra(request.extraFields());
        return caseStudyRepository.save(cs);
    }

    @Override
    @Transactional
    public CaseStudy updateCaseStudy(Long id, CaseStudyRequest request) {
        CaseStudy cs = getCaseStudyById(id);
        if (request.getTitle() != null) cs.setTitle(request.getTitle());
        if (request.getSlug() != null) cs.setSlug(request.getSlug());
        if (request.getClient() != null) cs.setClient(normalizeClient(request.getClient()));
        if (request.getRole() != null) cs.setRole(request.getRole());
        if (request.getDuration() != null) cs.setDuration(request.getDuration());
        if (request.getOverview() != null) cs.setOverview(request.getOverview());
        if (request.getChallenge() != null) cs.setChallenge(request.getChallenge());
        if (request.getSolution() != null) cs.setSolution(request.getSolution());
        if (request.getResults() != null) cs.setResults(request.getResults());
        if (request.getCoverImage() != null) cs.setCoverImage(request.getCoverImage());
        if (request.getProjectUrl() != null) cs.setProjectUrl(request.getProjectUrl());
        if (request.getFeatured() != null) cs.setFeatured(request.getFeatured());
        if (request.getCompletionDate() != null) cs.setCompletionDate(request.getCompletionDate());
        if (request.getGallery() != null) {
            cs.getGalleryImages().clear();
            cs.getGalleryImages().addAll(buildGallery(cs, request.getGallery()));
        }
        cs.mergeExtra(request.extraFields());
        return caseStudyRepository.save(cs);
    }

    @Override
    @Transactional
    public void deleteCaseStudy(Long id) {
        caseStudyRepository.delete(getCaseStudyById(id));
    }

    private String normalizeClient(String client) {
        return client == null ? "" : client;
    }

    private List<CaseStudyGalleryImage> buildGallery(CaseStudy cs, List<String> urls) {
        List<CaseStudyGalleryImage> images = new ArrayList<>();
        if (urls == null) return images;
        for (int i = 0; i < urls.size(); i++) {
            if (urls.get(i) == null || urls.get(i).isBlank()) continue;
            images.add(CaseStudyGalleryImage.builder()
                    .caseStudy(cs)
                    .url(urls.get(i))
                    .sortOrder(i)
                    .build());
        }
        return images;
    }
}
