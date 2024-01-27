package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.service.device.DeviceService;
import org.springframework.beans.factory.annotation.Autowired;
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
    public ResponseEntity<BaseResponseDTO> addDevices(@RequestBody DeviceDTO deviceDTO) throws Exception {
        return deviceService.saveDevices(deviceDTO);
    }

    @PutMapping
    public ResponseEntity<BaseResponseDTO> updateDevice(@RequestBody DeviceDTO deviceDTO) {
        return deviceService.updateDevice(deviceDTO);
    }

    @GetMapping
    public ResponseEntity<List<DeviceListResponseDTO>> listDevices() {
        return deviceService.fetchDevices();
    }

    @PostMapping("/list")
    public ResponseEntity<DevicePagingResponseDTO> listDevicesWithPagination(@RequestBody PaginationDTO paginationDTO) {
        return deviceService.fetchDevicesWithPagination(paginationDTO, true);
    }

    @PostMapping("/unknown/list")
    public ResponseEntity<DevicePagingResponseDTO> unknownListDevicesWithPagination(@RequestBody PaginationDTO paginationDTO) {
        return deviceService.fetchDevicesWithPagination(paginationDTO, false);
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

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponseDTO> getDashboardInfo() {
        return deviceService.getDashboardInfo();
    }

    @PostMapping("/process/info")
    public ResponseEntity<List<SystemProcessInfoResponseDTO>> getSystemProcessInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.getSystemProcessInfo(deviceIfRequestDTO);
    }

    @PostMapping("/interface/statistics")
    public ResponseEntity<StatisticsDTO> getInterfaceStatistics(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.getInterfaceStatistics(deviceInterfaceDTO);
    }

    @PostMapping("/system/info")
    public ResponseEntity<Object> getSystemInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.getSystemInfo(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/optical-monitoring/info")
    public ResponseEntity<OpticalMonitoringResponseDTO> getOpticalMonitoringInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.getOpticalMonitoringInfo(deviceIfRequestDTO);
    }

    @PostMapping("/custom/graph")
    public ResponseEntity<BaseResponseDTO> updateCustomGraphList(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.updateCustomGraphList(deviceInterfaceDTO);
    }

    @PostMapping("/custom/graph/list")
    public ResponseEntity<Object> getCustomGraphList(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.getCustomGraphList(deviceInterfaceDTO);
    }

    @PostMapping("/custom/oid")
    public ResponseEntity<BaseResponseDTO> updateOidList(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.updateCustomOidList(deviceInterfaceDTO);
    }

    @PostMapping("/custom/oid/list")
    public ResponseEntity<Object> getOidList(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.getOidList(deviceInterfaceDTO);
    }

    @DeleteMapping("/custom/oid")
    public ResponseEntity<Object> deleteOidList(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.deleteOidList(deviceInterfaceDTO);
    }

    @PostMapping("/polling")
    public ResponseEntity<Object> updateDevicePolling(@RequestBody DevicePollingRequestDTO devicePollingRequestDTO) {
        return deviceService.updateDevicePolling(devicePollingRequestDTO);
    }

    @PostMapping("/polling/list")
    public ResponseEntity<Object> getDevicePolling() {
        return deviceService.getDevicePolling();
    }

    @PostMapping("/info")
    public ResponseEntity<Object> getDeviceCredentials(@RequestBody InterfaceListRequestDTO requestDTO) {
        return deviceService.getDeviceCredentials(requestDTO);
    }

    @PostMapping("/license")
    public ResponseEntity<Object> configureLicense(@RequestBody LicenseDTO licenseDTO) {
        return deviceService.configureLicense(licenseDTO);
    }

    @PostMapping("/reboot")
    public ResponseEntity<Object> rebootDevice(@RequestBody RebootDTO rebootDTO) {
        return deviceService.rebootDevice(rebootDTO);
    }

    @PostMapping("/register")
    public ResponseEntity<Object> registerAPI(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.registerDevice(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/map/list")
    public ResponseEntity<Object> getMapList(@RequestBody ConfigureMapRequestDTO configureMapRequestDTO) {
        return deviceService.getMapList(configureMapRequestDTO.getDeviceId());
    }

    @PostMapping("/clear/interface-counters")
    public ResponseEntity<Object> clearInterfaceCounters(@RequestBody RebootDTO rebootDTO) {
        return deviceService.clearInterfaceCounters(rebootDTO.getDeviceId());
    }

    @PutMapping("/mgmt-ip")
    public ResponseEntity<Object> updateDevicePort(@RequestBody RebootDTO rebootDTO) {
        return deviceService.updateDevicePort(rebootDTO.getDeviceId());
    }

    @PostMapping("/snmp-community")
    public ResponseEntity<BaseResponseDTO> configureSnmpCommunity(@RequestBody SNMPCommunityDTO snmpCommunityDTO) {
        return deviceService.configureSnmpCommunity(snmpCommunityDTO);
    }

    @DeleteMapping("/snmp-community")
    public ResponseEntity<BaseResponseDTO> deleteSnmpCommunity(@RequestBody SNMPCommunityDTO snmpCommunityDTO) {
        return deviceService.deleteSnmpCommunity(snmpCommunityDTO);
    }

    @PostMapping("/snmp-community-list")
    public ResponseEntity<List<SNMPCommunityDTO>> getSnmpCommunityByDeviceId(@RequestBody SNMPCommunityDTO snmpCommunityDTO) {
        return deviceService.getSnmpCommunityByDeviceId(snmpCommunityDTO);
    }
}
