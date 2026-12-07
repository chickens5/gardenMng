// chickens5: 12/7/26 ~ 1300 |
package com.org.dbMng.domain;

import jakarta.persistence.*;

// Entity class represents garden records
@Entity
@Table
public class Garden {
    @Id
    @GeneratedValue
    @Column(nullable = false, updatable = false)
    private Long id;

    @Column(nullable = false, unique = true)
    private Integer gardenId;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    private Integer year;

    public Garden() {
    }

    public Garden(Integer gardenId, String name, String description, Integer year) {
        this.gardenId = gardenId;
        this.name = name;
        this.description = description;
        this.year = year;
    }

    public Integer getGardenId() {
        return gardenId;
    }

    public void setGardenId(Integer gardenId) {
        this.gardenId = gardenId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getYear() {
        return year;
    }

    public void setYear(Integer year) {
        this.year = year;
    }
}
