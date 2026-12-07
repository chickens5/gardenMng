// chickens5: 12/7/26 ~ 1300 |
package com.org.dbMng.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.org.dbMng.domain.Garden;
import com.org.dbMng.service.GardenService;

import java.util.List;
import java.util.Optional;

// Controller Class for Garden CRUD operations/endpoints that requires JWT Auth.
@RestController
@RequestMapping("garden")
@CrossOrigin
public class GardenController {

    private final GardenService gardenService;

    @Autowired
    public GardenController(GardenService gardenService) {
        this.gardenService = gardenService;
    }

    @GetMapping
    public ResponseEntity<List<Garden>> getGardens() {
        List<Garden> Gardens = gardenService.getGardens();
        return new ResponseEntity<>(Gardens, HttpStatus.OK);
    }

    @GetMapping("/{gardenId}")
    public ResponseEntity<Garden> getGardenByGardenId(@PathVariable Integer gardenId) {
        Optional<Garden> Garden = gardenService.getGardenByGardenId(gardenId);
        return Garden.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<Garden> addGarden(@RequestBody Garden Garden) {
        Garden createdGarden = gardenService.addGarden(Garden);
        return new ResponseEntity<>(createdGarden, HttpStatus.CREATED); // 201
    }

    @PutMapping("/{gardenId}")
    public ResponseEntity<Garden> updateGarden(@PathVariable Integer gardenId, @RequestBody Garden Garden) {
        Garden updatedGarden = gardenService.updateGarden(gardenId, Garden);
        return new ResponseEntity<>(updatedGarden, HttpStatus.OK); // 200
    }

    @DeleteMapping("/{gardenId}")
    public ResponseEntity<Void> deleteGarden(@PathVariable Integer gardenId) {
        gardenService.deleteGarden(gardenId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT); // 204
    }

}
