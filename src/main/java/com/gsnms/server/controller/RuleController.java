package com.gsnms.server.controller;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.RuleRequestDTO;
import com.gsnms.server.service.rule.RuleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
public class RuleController {

    @Autowired
    private RuleService ruleService;

    @PostMapping("/rule}")
    public ResponseEntity<BaseResponseDTO> configureRule(@RequestBody RuleRequestDTO ruleRequestDTO) {
        return ruleService.configureRule(ruleRequestDTO);
    }

    @DeleteMapping("/rule/{mapId}/{ruleId}")
    public ResponseEntity<BaseResponseDTO> deleteRule(@PathVariable String mapId, @PathVariable String ruleId) {
        return ruleService.deleteRule(mapId, ruleId);
    }

}
