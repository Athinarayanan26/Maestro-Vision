package com.gsnms.server.service.operation;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.OperationRequestDTO;
import com.gsnms.server.dto.XconnectResponseDTO;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface OperationService {

    ResponseEntity<String> setConnection(OperationRequestDTO operationRequestDTO);

    ResponseEntity<List<XconnectResponseDTO>> getConnection(String deviceId);
}
