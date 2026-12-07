// chickens5: 12/7/26 ~ 1300 |
package com.org.dbMng.service;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.org.dbMng.domain.Garden;
import com.org.dbMng.domain.GardenRepository;

import java.util.List;
import java.util.Optional;

// Service Class ~ Handles CRUD logic for Garden Table
@Service
public class GardenService {

    private final GardenRepository gardenRepository;

    @Autowired
    public GardenService(GardenRepository gardenRepository) {
        this.gardenRepository = gardenRepository;
    }

    public List<Garden> getGardens() {
        return gardenRepository.findAll();
    }

    public Optional<Garden> getGardenByGardenId(Integer gardenId) {
        return gardenRepository.findByGardenId(gardenId);
    }

    public Garden addGarden(Garden garden) {
        return gardenRepository.save(garden);
    }

    public Garden updateGarden(Integer gardenId, Garden garden) {
        Garden existingGarden = gardenRepository.findByGardenId(gardenId)
                .orElseThrow(() -> new IllegalStateException
                ("[updateGarden] Garden with id " + gardenId + " does not exist"));

        existingGarden.setName(garden.getName());
        existingGarden.setDescription(garden.getDescription());
        existingGarden.setYear(garden.getYear());

        return gardenRepository.save(existingGarden);
    }

    @Transactional
    public void deleteGarden(Integer gardenId) {
        gardenRepository.findByGardenId(gardenId)
                .orElseThrow(() -> new IllegalStateException
                ("[deleteGarden] Garden with id " + gardenId + " does not exist"));

        gardenRepository.deleteByGardenId(gardenId);
    }
}
