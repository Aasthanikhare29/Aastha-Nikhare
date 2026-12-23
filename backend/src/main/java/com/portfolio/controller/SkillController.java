package com.portfolio.controller;

import com.portfolio.dto.request.SkillRequest;
import com.portfolio.dto.response.ApiResponse;
import com.portfolio.entity.Skill;
import com.portfolio.service.SkillService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class SkillController {

    private final SkillService skillService;

    @GetMapping("/skills")
    public ResponseEntity<ApiResponse<List<Skill>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(PublicContent.only(skillService.getAllSkills())));
    }

    @GetMapping("/skills/{id}")
    public ResponseEntity<ApiResponse<Skill>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(PublicContent.require(skillService.getSkillById(id))));
    }

    /** Everything, including what visitors can't see. */
    @GetMapping("/admin/skills")
    public ResponseEntity<ApiResponse<List<Skill>>> getAllForAdmin() {
        return ResponseEntity.ok(ApiResponse.success(skillService.getAllSkills()));
    }

    @PostMapping("/admin/skills")
    public ResponseEntity<ApiResponse<Skill>> create(@Valid @RequestBody SkillRequest request) {
        return ResponseEntity.ok(ApiResponse.success(skillService.createSkill(request), "Skill created"));
    }

    @PutMapping("/admin/skills/{id}")
    public ResponseEntity<ApiResponse<Skill>> update(@PathVariable Long id, @Valid @RequestBody SkillRequest request) {
        return ResponseEntity.ok(ApiResponse.success(skillService.updateSkill(id, request), "Skill updated"));
    }

    @DeleteMapping("/admin/skills/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        skillService.deleteSkill(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Skill deleted"));
    }
}
