package com.portfolio.controller;

import com.portfolio.entity.StoredFile;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.repository.StoredFileRepository;
import java.time.Duration;
import lombok.RequiredArgsConstructor;
import org.springframework.http.CacheControl;
import org.springframework.http.MediaType;
import org.springframework.http.MediaTypeFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

/** Serves uploaded files. Each has a random name and never changes, so browsers can keep it. */
@RestController
@RequiredArgsConstructor
public class UploadedFileController {

    private final StoredFileRepository files;

    @GetMapping("/uploads/{folder}/{name}")
    public ResponseEntity<byte[]> file(@PathVariable String folder, @PathVariable String name) {
        StoredFile file = files.findById(folder + "/" + name)
                .orElseThrow(() -> new ResourceNotFoundException("File not found"));
        return ResponseEntity.ok()
                .contentType(MediaTypeFactory.getMediaType(name).orElse(MediaType.APPLICATION_OCTET_STREAM))
                .cacheControl(CacheControl.maxAge(Duration.ofDays(365)).cachePublic().immutable())
                .body(file.getData());
    }
}
