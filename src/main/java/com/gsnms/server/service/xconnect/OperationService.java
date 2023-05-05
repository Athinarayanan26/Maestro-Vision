package com.gsnms.server.service.xconnect;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.OperationRequestDTO;
import com.gsnms.server.dto.XconnectResponseDTO;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface OperationService {

    ResponseEntity<BaseResponseDTO> setConnection(OperationRequestDTO operationRequestDTO);

    ResponseEntity<List<XconnectResponseDTO>> getConnection(String deviceId);

    ResponseEntity<BaseResponseDTO> setCoordinates(OperationRequestDTO operationRequestDTO);

    ResponseEntity<Object> getCoordinates(String deviceId);

    ResponseEntity<BaseResponseDTO> deleteConnection(OperationRequestDTO operationRequestDTO);
}
