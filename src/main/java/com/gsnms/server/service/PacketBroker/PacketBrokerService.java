package com.gsnms.server.service.PacketBroker;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.OperationRequestDTO;
import org.springframework.http.ResponseEntity;

public interface PacketBrokerService {
    
    ResponseEntity<BaseResponseDTO> setCoordinates(OperationRequestDTO operationRequestDTO);

    ResponseEntity<Object> getCoordinates(String deviceId);
}
