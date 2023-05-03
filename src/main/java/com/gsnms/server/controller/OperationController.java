package com.gsnms.server.controller;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.DeviceDTO;
import com.gsnms.server.dto.OperationRequestDTO;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.service.operation.OperationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/operation")
public class OperationController {

    @Autowired
    private OperationService operationService;

    @PostMapping
    public ResponseEntity<String> setConnection(@RequestBody OperationRequestDTO operationRequestDTO) {
        return operationService.setConnection(operationRequestDTO);
    }
}
