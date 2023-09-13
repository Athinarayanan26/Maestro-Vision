package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.service.PacketBroker.PacketBrokerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/packet-broker")
public class PacketBrokerController {

    @Autowired
    private PacketBrokerService packetBrokerService;

    @PostMapping("/coordinates")
    public ResponseEntity<BaseResponseDTO> setCoordinates(@RequestBody OperationRequestDTO operationRequestDTO) {
        return packetBrokerService.setCoordinates(operationRequestDTO);
    }

    @PostMapping("/map")
    public ResponseEntity<BaseResponseDTO> configureMap(@RequestBody ConfigureMapRequestDTO configureMapRequestDTO) {
        return packetBrokerService.configureMap(configureMapRequestDTO);
    }

    @DeleteMapping("/map")
    public ResponseEntity<BaseResponseDTO> deleteMap(@RequestBody ConfigureMapRequestDTO configureMapRequestDTO) {
        return packetBrokerService.deleteMap(configureMapRequestDTO);
    }

    @PostMapping("/rule")
    public ResponseEntity<BaseResponseDTO> configureRule(@RequestBody RuleRequestDTO ruleRequestDTO) {
        return packetBrokerService.configureRule(ruleRequestDTO);
    }

    @DeleteMapping("/rule")
    public ResponseEntity<BaseResponseDTO> deleteRule(@RequestBody RuleRequestDTO ruleRequestDTO) {
        return packetBrokerService.deleteRule(ruleRequestDTO);
    }

    @PostMapping("/rule/list")
    public ResponseEntity<Object> getRules(@RequestBody RulesReqDTO rulesReqDTO) {
        return packetBrokerService.getRules(rulesReqDTO);
    }

    @PostMapping("/rule/id")
    public ResponseEntity<Object> getRulesbyId(@RequestBody RulesReqDTO rulesReqDTO) {
        return packetBrokerService.getRulesbyId(rulesReqDTO);
    }

    @PostMapping("/port-channel")
    public ResponseEntity<BaseResponseDTO> configurePortChannel(@RequestBody PortChannelDTO portChannelDTO) {
        return packetBrokerService.configurePortChannel(portChannelDTO);
    }

    @DeleteMapping("/port-channel")
    public ResponseEntity<BaseResponseDTO> deletePortChannel(@RequestBody PortChannelDTO portChannelDTO) {
        return packetBrokerService.deletePortChannel(portChannelDTO);
    }

    @DeleteMapping("/port-channel/all")
    public ResponseEntity<BaseResponseDTO> deletePortChannelAll(@RequestBody PortChannelDTO portChannelDTO) {
        return packetBrokerService.deletePortChannelAll(portChannelDTO);
    }

    @PostMapping("/rule/stats")
    public ResponseEntity<Object> getRuleStats(@RequestBody RuleStatsRequestDTO ruleStatsRequestDTO) {
        return packetBrokerService.getRuleStats(ruleStatsRequestDTO);
    }

    @PostMapping("/clear/map-counters")
    public ResponseEntity<Object> clearMapCounters(@RequestBody RulesReqDTO rulesReqDTO) {
        return packetBrokerService.clearMapCounters(rulesReqDTO);
    }

    @PostMapping("/clear/rule-counters")
    public ResponseEntity<Object> clearRuleCounters(@RequestBody RulesReqDTO rulesReqDTO) {
        return packetBrokerService.clearRuleCounters(rulesReqDTO);
    }
}
