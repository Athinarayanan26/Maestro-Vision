package com.restconf.scheduler.controller;

import com.restconf.scheduler.dto.MapRequestDTO;
import com.restconf.scheduler.model.MapEntity;
import com.restconf.scheduler.service.MapService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MapController {

    @Autowired
    private MapService mapService;


    @PostMapping("/map")
    public ResponseEntity<String> saveMapData(@RequestBody MapRequestDTO requestDTO) {
       return mapService.saveMapData(requestDTO);
    }

    @GetMapping("/map")
    public ResponseEntity<Iterable<MapEntity>> getMapData() {
        return mapService.getMapData();
    }
}
