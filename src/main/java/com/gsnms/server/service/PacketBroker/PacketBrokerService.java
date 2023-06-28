package com.gsnms.server.service.PacketBroker;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.ConfigureMapRequestDTO;
import com.gsnms.server.dto.OperationRequestDTO;
import com.gsnms.server.dto.RuleRequestDTO;
import org.springframework.http.ResponseEntity;

public interface PacketBrokerService {
    
    ResponseEntity<BaseResponseDTO> setCoordinates(OperationRequestDTO operationRequestDTO);

    ResponseEntity<Object> getCoordinates(String deviceId);

    ResponseEntity<BaseResponseDTO> configureMap(ConfigureMapRequestDTO configureMapRequestDTO);

    ResponseEntity<BaseResponseDTO> deleteMap(ConfigureMapRequestDTO configureMapRequestDTO);

    ResponseEntity<BaseResponseDTO> configureRule(RuleRequestDTO ruleRequestDTO);

    ResponseEntity<BaseResponseDTO> deleteRule(RuleRequestDTO ruleRequestDTO);
}
