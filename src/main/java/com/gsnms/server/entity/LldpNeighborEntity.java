package com.gsnms.server.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LldpNeighborEntity {
    private String id;
    private LldpStateEntity state;
}

