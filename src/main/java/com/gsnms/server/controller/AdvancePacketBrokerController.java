package com.gsnms.server.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.gsnms.server.dto.*;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDeviceBaseDTO;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDeviceDTO;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDevicePagingResponseDTO;
import com.gsnms.server.service.advancePacketBroker.AdvancePackerBrokerService;
import com.gsnms.server.service.advancePacketBroker.AdvanceResponseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/advance")
public class AdvancePacketBrokerController {
    @Autowired
    AdvancePackerBrokerService advanceService;

    @Autowired
    AdvanceResponseService advanceResponseService;
    @PostMapping
    public ResponseEntity<BaseResponseDTO> addDevices(@RequestBody AdvanceDeviceDTO advanceDeviceDTO) throws Exception {
        return advanceService.saveAdvanceDevices(advanceDeviceDTO);
    }

    @PostMapping("/list")
    public ResponseEntity<AdvanceDevicePagingResponseDTO> listDevicesWithPagination(@RequestBody PaginationDTO paginationDTO) {
        return advanceService.fetchDevicesWithPagination(paginationDTO, true);
    }

    @PostMapping("/system/info")
    public ResponseEntity<Object> getSystemInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceService.getSystemInfo(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/status")
    public ResponseEntity<Object> getSystemStatus(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceService.getSystemStatus(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/config")
    public ResponseEntity<Object> getInterfaceConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceService.getInterfaceConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/stat")
    public ResponseEntity<Object> getInterfaceStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceService.getInterfaceStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/status")
    public ResponseEntity<Object> getInterfaceStatus(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceService.getInterfaceStatus(deviceIfRequestDTO.getDeviceId());
    }
    @GetMapping("/alarms")
    public ResponseEntity<List<AlarmResponseDTO>> getAlarms() {
        return advanceService.getAlarms();
    }


    @PostMapping("/netflow/config")
    public ResponseEntity<Object> getNflowConfig(@RequestBody DeviceIfRequestDTO deviceBaseDTO) {
        return advanceResponseService.getNetflowConfig(deviceBaseDTO.getDeviceId());
    }

    @PostMapping("/netflow/stat")
    public ResponseEntity<Object> getNflowStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getNetflowStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/sflow/config")
    public ResponseEntity<Object> getSflowConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSflowConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/sflow/stat")
    public ResponseEntity<Object> getSflowStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSflowStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/setsflow/config")
    public ResponseEntity<Object> setSflowConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceService.setSflowConfig(deviceIfRequestDTO.getDeviceId());
    }


}
