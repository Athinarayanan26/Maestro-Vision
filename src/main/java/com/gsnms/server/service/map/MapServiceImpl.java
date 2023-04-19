package com.gsnms.server.service.map;

import com.gsnms.server.dto.MapRequestDTO;
import com.gsnms.server.entity.MapEntity;
import com.gsnms.server.repository.MapRepository;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public class MapServiceImpl implements MapService {

    @Autowired
    private MapRepository mapRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(MapServiceImpl.class);

    @Override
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

    @Override
    public ResponseEntity<Iterable<MapEntity>> getMapData() {
        return ResponseEntity.ok(mapRepository.findAll());
    }
}
