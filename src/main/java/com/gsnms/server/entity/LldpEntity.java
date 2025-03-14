package com.gsnms.server.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LldpEntity {
    private String name;
    private List<LldpNeighborEntity> neighborsList;
}







