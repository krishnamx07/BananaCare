package com.bananacare.controller;

import com.bananacare.repository.StoredLeafImageRepository;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class StoredLeafImageController {
    private final StoredLeafImageRepository images;

    public StoredLeafImageController(StoredLeafImageRepository images) {
        this.images = images;
    }

    @GetMapping("/uploads/stored/{id}")
    public ResponseEntity<byte[]> getImage(@PathVariable String id) {
        return images.findById(id)
                .map(image -> ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(image.getContentType()))
                        .body(image.getContent()))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
