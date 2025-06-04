package com.gsnms.server.dto.advanceResponse.lldp;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor

public class LldpListDTO {
    private String name;
    private List<LldpNeighborDTO> neighborsList = new ArrayList<>();

    public LldpListDTO(String name, Map<String, Object> neighborsList) {
        this.name = name;
        LldpNeighborDTO lldpNeighborDTO = new LldpNeighborDTO(neighborsList);
        this.neighborsList.add(lldpNeighborDTO);
    }
}
