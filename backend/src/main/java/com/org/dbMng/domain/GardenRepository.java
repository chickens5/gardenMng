// chickens5: 12/7/26 ~ 1300 |
package com.org.dbMng.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface GardenRepository extends JpaRepository<Garden, Long> {
    Optional<Garden> findByGardenId(Integer gardenId);
    void deleteByGardenId(Integer gardenId);
}
