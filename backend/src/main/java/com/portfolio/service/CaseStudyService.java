package com.portfolio.service;

import com.portfolio.dto.request.CaseStudyRequest;
import com.portfolio.entity.CaseStudy;
import java.util.List;

public interface CaseStudyService {
    List<CaseStudy> getAllCaseStudies();
    CaseStudy getCaseStudyById(Long id);
    CaseStudy getCaseStudyBySlug(String slug);
    CaseStudy createCaseStudy(CaseStudyRequest request);
    CaseStudy updateCaseStudy(Long id, CaseStudyRequest request);
    void deleteCaseStudy(Long id);
}
