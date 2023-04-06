package com.restconf.scheduler.service;

import com.restconf.scheduler.dto.MapRequestDTO;
import com.restconf.scheduler.model.MapEntity;
import com.restconf.scheduler.repository.MapRepository;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public class MapService {

    @Autowired
    private MapRepository mapRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(MapService.class);

    public ResponseEntity<String> saveMapData(MapRequestDTO requestDTO) {
        try {
            MapEntity mapEntity = new MapEntity();
            mapEntity.setDeviceId(requestDTO.getDeviceId());
            mapEntity.setMapData(new JSONObject(requestDTO.getMapData()).toMap());
            mapRepository.save(mapEntity);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
        return ResponseEntity.ok("Map Saved Successfully!");
    }

    public ResponseEntity<Iterable<MapEntity>> getMapData() {
        return ResponseEntity.ok(mapRepository.findAll());
    }
}
