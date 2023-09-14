package com.gsnms.server.service.PacketBroker;

import com.gsnms.server.dto.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface PacketBrokerService {
    
    ResponseEntity<BaseResponseDTO> setCoordinates(OperationRequestDTO operationRequestDTO);

    ResponseEntity<BaseResponseDTO> configureMap(ConfigureMapRequestDTO configureMapRequestDTO);

    ResponseEntity<BaseResponseDTO> deleteMap(ConfigureMapRequestDTO configureMapRequestDTO);

    ResponseEntity<BaseResponseDTO> configureRule(RuleRequestDTO ruleRequestDTO);

    ResponseEntity<BaseResponseDTO> deleteRule(RuleRequestDTO ruleRequestDTO);

    ResponseEntity<Object> getRules(RulesReqDTO rulesReqDTO);

    ResponseEntity<Object> getRulesbyId(RulesReqDTO rulesReqDTO);

    ResponseEntity<BaseResponseDTO> configurePortChannel(PortChannelDTO portChannelDTO);

    ResponseEntity<BaseResponseDTO> deletePortChannel(PortChannelDTO portChannelDTO);

    ResponseEntity<BaseResponseDTO> deletePortChannelAll(PortChannelDTO portChannelDTO);

    ResponseEntity<Object> getRuleStats(RuleStatsRequestDTO ruleStatsRequestDTO);

    ResponseEntity<Object> clearMapCounters(RulesReqDTO rulesReqDTO);

    ResponseEntity<Object> clearRuleCounters(RulesReqDTO rulesReqDTO);
}
