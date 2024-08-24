package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.dto.advancePacketBroker.*;
import com.gsnms.server.dto.advanceResponse.flows.NetflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigInterfaceDTO;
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

    @PostMapping("/all/list")
    public ResponseEntity<AdvanceDevicePagingResponseDTO> listOfAllDevicesWithPagination(@RequestBody PaginationDTO paginationDTO) {
        return advanceService.fetchAllDevicesWithPagination(paginationDTO, true);
    }

    @PostMapping("/system/info")  //changed to map
    public ResponseEntity<Object> getSystemInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemInfo(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/status")
    public ResponseEntity<Object> getSystemStatus(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemStatus(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/sfrestmem")
    public ResponseEntity<Object> getSystemFrestMem(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemFrestMem(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/mode")
    public ResponseEntity<Object> getSystemMode(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemMode(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/slot")
    public ResponseEntity<Object> getSystemSlot(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemSlot(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/sfcfg")
    public ResponseEntity<Object> getSystemSfcfg(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemSfcfg(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/config") //done
    public ResponseEntity<Object> getInterfaceConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getInterfaceConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/stat")
    public ResponseEntity<Object> getInterfaceStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getInterfaceStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/status")
    public ResponseEntity<Object> getInterfaceStatus(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getInterfaceStatus(deviceIfRequestDTO.getDeviceId());
    }
    @PostMapping("/interface/phy")
    public ResponseEntity<Object> getInterfacePhysicalInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getInterfacePhysicalInfo(deviceIfRequestDTO.getDeviceId());
    }
    @GetMapping("/alarms")
    public ResponseEntity<List<AlarmResponseDTO>> getAlarms() {
        return advanceService.getAlarms();
    }


    @PostMapping("/netflow/config")
    public ResponseEntity<Object> getNflowConfig(@RequestBody DeviceIfRequestDTO deviceBaseDTO) {
        return advanceResponseService.getNetflowConfig(deviceBaseDTO.getDeviceId());
    }

    @PostMapping("/setnetflow/config")
    public ResponseEntity<Object> setNetflowConfig(@RequestBody NetflowConfigDTO netflowConfigDTO) {
        return advanceService.setNetflowConfig(netflowConfigDTO);
    }

    @PostMapping("/netflow/stat")
    public ResponseEntity<Object> getNflowStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getNetflowStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/sflow/config")
    public ResponseEntity<Object> getSflowConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSflowConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/setsflow/config")
    public ResponseEntity<Object> setSflowConfig(@RequestBody SflowConfigDTO configureSflowConfigDTO) {
        return advanceService.setSflowConfig(configureSflowConfigDTO);
    }

    @PostMapping("/setsflow/configInterface")
    public ResponseEntity<Object> setSflowConfigInterface(@RequestBody SflowConfigInterfaceDTO sflowConfigDTO) {
        return advanceService.setSflowConfigInterface(sflowConfigDTO);
    }

    @PostMapping("/sflow/stat")
    public ResponseEntity<Object> getSflowStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSflowStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/setsflow/statInterface") //THIS is NOT WORKING from POSTMAN... if its not worked remove the complete method.
    public ResponseEntity<Object> setSflowStatInterface(@RequestBody ConfigSflowStatInterface sflowStatDTO) {
        return advanceService.setSflowStatInterface(sflowStatDTO);
    }

    @PostMapping("/loginTest")
    public ResponseEntity<Object> getLogin(@RequestBody DeviceRequestDTO deviceRequestDTO) {
        return advanceService.getLogin(deviceRequestDTO.getDeviceId());
    }



}
