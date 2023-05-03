package com.gsnms.server.service.operation;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.OperationRequestDTO;
import org.springframework.http.ResponseEntity;

public interface OperationService {

    ResponseEntity<String> setConnection(OperationRequestDTO operationRequestDTO);
}
