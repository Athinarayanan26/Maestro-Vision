package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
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
    public ResponseEntity<List<DeviceListResponseDTO>> listDevices() {
        return deviceService.fetchDevices();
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
    public ResponseEntity<Object> getInterfacesByDeviceId(@RequestBody InterfaceListRequestDTO interfaceListRequestDTO) throws Exception {
        return deviceService.getInterfacesByDeviceId(interfaceListRequestDTO.getDeviceId());
    }

    @DeleteMapping
    public ResponseEntity<BaseResponseDTO> deleteDeviceByDeviceId(@RequestBody DeviceListRequestDTO deviceListRequestDTO) {
        return deviceService.deleteDeviceByDeviceId(deviceListRequestDTO);
    }

    @PostMapping("/interfaces")
    public ResponseEntity<Object> getInterfaceByDeviceId(@RequestBody InterfaceListRequestDTO interfaceListRequestDTO) {
        return deviceService.getInterfaceByDeviceId(interfaceListRequestDTO);
    }

    @PostMapping("/interfaces/update")
    public ResponseEntity<Object> setInterfaceByDevice(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.setInterfaceByDevice(deviceIfRequestDTO);
    }

    @PostMapping("/netconf")
    public ResponseEntity<Object> performNetconf(@RequestBody NetConfRequestDTO netConfRequestDTO) {
        return deviceService.performNetconf(netConfRequestDTO);
    }

    @GetMapping("/alarms")
    public ResponseEntity<List<AlarmResponseDTO>> getAlarms() {
        return deviceService.fetchAlarms();
    }

}
