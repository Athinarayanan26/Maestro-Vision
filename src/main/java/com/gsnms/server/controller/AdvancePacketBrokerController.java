package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDeviceDTO;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDevicePagingResponseDTO;
import com.gsnms.server.service.advancePacketBroker.AdvancePackerBrokerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/advance")
public class AdvancePacketBrokerController {
    @Autowired
    AdvancePackerBrokerService advancePackerBrokerService;
    @PostMapping
    public ResponseEntity<BaseResponseDTO> addDevices(@RequestBody AdvanceDeviceDTO advanceDeviceDTO) throws Exception {
        return advancePackerBrokerService.saveAdvanceDevices(advanceDeviceDTO);
    }

    @PostMapping("/list")
    public ResponseEntity<AdvanceDevicePagingResponseDTO> listDevicesWithPagination(@RequestBody PaginationDTO paginationDTO) {
        return advancePackerBrokerService.fetchDevicesWithPagination(paginationDTO, true);
    }

    @PostMapping("/system/info")
    public ResponseEntity<Object> getSystemInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advancePackerBrokerService.getSystemInfo(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/status")
    public ResponseEntity<Object> getSystemStatus(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advancePackerBrokerService.getSystemStatus(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/config")
    public ResponseEntity<Object> getInterfaceConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advancePackerBrokerService.getInterfaceConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/stat")
    public ResponseEntity<Object> getInterfaceStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advancePackerBrokerService.getInterfaceStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/status")
    public ResponseEntity<Object> getInterfaceStatus(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advancePackerBrokerService.getInterfaceStatus(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/netflow/config")
    public ResponseEntity<Object> getNetflowConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advancePackerBrokerService.getNetflowConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/netflow/stat")
    public ResponseEntity<Object> getNetflowStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advancePackerBrokerService.getNetflowStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/sflow/config")
    public ResponseEntity<Object> getSflowConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advancePackerBrokerService.getSflowConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/sflow/stat")
    public ResponseEntity<Object> getSflowStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advancePackerBrokerService.getSflowStat(deviceIfRequestDTO.getDeviceId());
    }

    @GetMapping("/alarms")
    public ResponseEntity<List<AlarmResponseDTO>> getAlarms() {
        return advancePackerBrokerService.getAlarms();
    }


}
