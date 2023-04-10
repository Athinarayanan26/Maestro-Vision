package com.gsnms.server.service.map;

import com.gsnms.server.dto.MapRequestDTO;
import com.gsnms.server.entity.MapEntity;
import org.springframework.http.ResponseEntity;

public interface MapService {

    ResponseEntity<String> saveMapData(MapRequestDTO requestDTO);

    ResponseEntity<Iterable<MapEntity>> getMapData();
}
