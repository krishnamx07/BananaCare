package com.bananacare.service;

import com.bananacare.entity.StoredLeafImage;
import com.bananacare.repository.StoredLeafImageRepository;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.HexFormat;
import java.util.UUID;

@Service
public class ImageStorageService {
    private static final byte[] PNG_SIGNATURE = HexFormat.of().parseHex("89504e470d0a1a0a");

    private final StoredLeafImageRepository images;

    public ImageStorageService(StoredLeafImageRepository images) {
        this.images = images;
    }

    public String storeImage(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please upload a banana leaf image");
        }

        String id = UUID.randomUUID().toString();
        try {
            byte[] content = file.getBytes();
            images.save(new StoredLeafImage(id, imageContentType(content), content));
        } catch (IOException exception) {
            throw new IllegalStateException("Failed to store banana leaf image", exception);
        }
        return "/uploads/stored/" + id;
    }

    private String imageContentType(byte[] content) {
        if (content.length >= 3
                && content[0] == (byte) 0xff
                && content[1] == (byte) 0xd8
                && content[2] == (byte) 0xff) {
            return MediaType.IMAGE_JPEG_VALUE;
        }
        if (content.length >= PNG_SIGNATURE.length
                && java.util.Arrays.equals(content, 0, PNG_SIGNATURE.length, PNG_SIGNATURE, 0, PNG_SIGNATURE.length)) {
            return MediaType.IMAGE_PNG_VALUE;
        }
        throw new IllegalArgumentException("Only JPG, JPEG and PNG images are allowed");
    }
}
