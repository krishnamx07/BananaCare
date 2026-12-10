package com.bananacare.repository;

import com.bananacare.entity.StoredLeafImage;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StoredLeafImageRepository extends JpaRepository<StoredLeafImage, String> {
}
