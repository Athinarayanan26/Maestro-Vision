package com.gsnms.server.controller;

import com.gsnms.server.dto.MapRequestDTO;
import com.gsnms.server.entity.MapEntity;
import com.gsnms.server.service.map.MapService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/map")
public class MapController {

    @Autowired
    private MapService mapService;

    @PostMapping()
    public ResponseEntity<String> saveMapData(@RequestBody MapRequestDTO requestDTO) {
       return mapService.saveMapData(requestDTO);
    }

    @GetMapping()
    public ResponseEntity<Iterable<MapEntity>> getMapData() {
        return mapService.getMapData();
    }
}
