package com.gsnms.server.controller;

import com.gsnms.server.dto.DeviceDTO;
import com.gsnms.server.dto.InterfaceEdgesResponseDTO;
import com.gsnms.server.dto.InterfaceListRequestDTO;
import com.gsnms.server.dto.InterfaceResponseDTO;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.service.device.DeviceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/device")
public class DeviceController {

    @Autowired
    private DeviceService deviceService;

    @PostMapping
    public ResponseEntity<Iterable<DevicesEntity>> addDevices(@RequestBody DeviceDTO deviceDTO) throws Exception {
        return new ResponseEntity<>(deviceService.saveDevices(deviceDTO), HttpStatus.OK);
    }

    @GetMapping
    public ResponseEntity<Iterable<DevicesEntity>> listDevices() {
        return new ResponseEntity<>(deviceService.fetchDevices(), HttpStatus.OK);
    }

    @GetMapping("/nodes")
    public ResponseEntity<List<InterfaceResponseDTO>> getInterfaces() {
        return deviceService.getInterfaces();
    }

    @GetMapping("/links")
    public ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges() {
        return deviceService.getInterfaceEdges();
    }

    @PostMapping("/id")
    public ResponseEntity<List<InterfaceResponseDTO>> getInterfacesByDeviceId(@RequestBody InterfaceListRequestDTO interfaceListRequestDTO) throws Exception {
        return deviceService.getInterfacesByDeviceId(interfaceListRequestDTO.getDeviceId());
    }

}
