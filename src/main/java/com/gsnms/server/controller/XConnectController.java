package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.service.xconnect.OperationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/operation")
public class XConnectController {

    @Autowired
    private OperationService operationService;

    @PostMapping("/xconnect")
    public ResponseEntity<BaseResponseDTO> setConnection(@RequestBody OperationRequestDTO operationRequestDTO) {
        return operationService.setConnection(operationRequestDTO);
    }

    @PostMapping("/xconnect/deviceId")
    public ResponseEntity<List<XconnectResponseDTO>> getConnection(@RequestBody OperationRequestDTO operationRequestDTO) {
        return operationService.getConnection(operationRequestDTO.getDeviceId());
    }

    @PostMapping("/coordinates")
    public ResponseEntity<BaseResponseDTO> setCoordinates(@RequestBody OperationRequestDTO operationRequestDTO) {
        return operationService.setCoordinates(operationRequestDTO);
    }

    @PostMapping("/coordinates/deviceId")
    public ResponseEntity<Object> getCoordinates(@RequestBody OperationRequestDTO operationRequestDTO) {
        return operationService.getCoordinates(operationRequestDTO.getDeviceId());
    }

    @DeleteMapping("/xconnect")
    public ResponseEntity<BaseResponseDTO> deleteConnection(@RequestBody OperationRequestDTO operationRequestDTO) {
        return operationService.deleteConnection(operationRequestDTO);
    }

}
