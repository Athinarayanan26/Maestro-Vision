package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.dto.advanceResponse.snmp.SnmpConfigDTO;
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

    @PostMapping("/list")
    public ResponseEntity<DevicePagingResponseDTO> listDevicesWithPagination(@RequestBody PaginationDTO paginationDTO) {
        return deviceService.fetchDevicesWithPagination(paginationDTO, true);
    }

    @PostMapping("/unknown/list")
    public ResponseEntity<DevicePagingResponseDTO> unknownListDevicesWithPagination(@RequestBody PaginationDTO paginationDTO) {
        return deviceService.fetchDevicesWithPagination(paginationDTO, false);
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

    @GetMapping("/alarms")
    public ResponseEntity<List<AlarmResponseDTO>> getAlarms() {
        return deviceService.fetchAlarms();
    }

    @PostMapping("/process/info")
    public ResponseEntity<List<SystemProcessInfoResponseDTO>> getSystemProcessInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.getSystemProcessInfo(deviceIfRequestDTO);
    }

    @PostMapping("/interface/historicaldata")
    public ResponseEntity<StatisticsDTO> getInterfaceStatistics(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.getInterfaceStatisticsWithFilter(deviceIfRequestDTO);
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

    @PostMapping("/device-polling")
    public ResponseEntity<Object> getDevicePollingByDeviceId(@RequestBody LicenseDTO licenseDTO) {
        return deviceService.getDevicePollingByDeviceId(licenseDTO);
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

//    @PostMapping("/maprule")
//    public ResponseEntity<Object> getMapRuleList(@RequestBody ConfigureMapRequestDTO configureMapRequestDTO) {
//        return deviceService.getMapRuleList(configureMapRequestDTO.getDeviceId());
//    }

    @PostMapping("/maprulepage")
    public ResponseEntity<Object> getMapRulePageList(@RequestBody PaginationDTO paginationDTO) {
        return deviceService.getMapRulePageList(paginationDTO);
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

    @PostMapping("/snmp-trap")
    public ResponseEntity<Object> configSnmpTrap(@RequestBody SnmpTrapDTO snmpTrapDTO) {
        return deviceService.configSnmpTrap(snmpTrapDTO);
    }

    @DeleteMapping("/snmp-trap")
    public ResponseEntity<Object> deleteSnmpTrap(@RequestBody SnmpTrapDTO snmpTrapDTO) {
        return deviceService.deleteSnmpTrap(snmpTrapDTO);
    }

    @PostMapping("/snmp-trap-list")
    public ResponseEntity<Object> getSnmpTrap(@RequestBody SnmpTrapDTO snmpTrapDTO) {
        return deviceService.getSnmpTrap(snmpTrapDTO);
    }

    @PostMapping("/upgrade")
    public ResponseEntity<Object> upgradeImage(@RequestBody ImageUpgradeRequestDTO imageUpgradeRequestDTO) {
        return deviceService.upgradeImage(imageUpgradeRequestDTO);
    }

    @PostMapping("/image")
    public ResponseEntity<Object> switchImage(@RequestBody ImageUpgradeRequestDTO imageUpgradeRequestDTO) {
        return deviceService.switchImage(imageUpgradeRequestDTO);
    }

    @PostMapping("/image-list")
    public ResponseEntity<Object> getImageList(@RequestBody ImageUpgradeRequestDTO imageUpgradeRequestDTO) {
        return deviceService.getImageList(imageUpgradeRequestDTO.getDeviceId());
    }

    @PostMapping("/route")
    public ResponseEntity<Object> configRoute(@RequestBody RouteRequestDTO requestDTO) {
        return deviceService.configRoute(requestDTO);
    }

    @PostMapping("/route-list")
    public ResponseEntity<Object> getRouteList(@RequestBody RouteRequestDTO requestDTO) {
        return deviceService.getRouteList(requestDTO);
    }

    @PostMapping("/set-mgmt-ip")
    public ResponseEntity<Object> configMgmtIp(@RequestBody RouteRequestDTO requestDTO) {
        return deviceService.configMgmtIp(requestDTO);
    }

    @DeleteMapping("/route")
    public ResponseEntity<Object> deleteRoute(@RequestBody RouteRequestDTO requestDTO) {
        return deviceService.deleteRoute(requestDTO);
    }

    @DeleteMapping("/mgmt-ip")
    public ResponseEntity<Object> deleteMgmtIp(@RequestBody RouteRequestDTO requestDTO) {
        return deviceService.deleteMgmtIp(requestDTO);
    }

    @PostMapping("/config-license")
    public ResponseEntity<Object> configLicense(@RequestBody LicenseDTO licenseDTO) {
        return deviceService.configLicense(licenseDTO);
    }

    @PostMapping("/license-list")
    public ResponseEntity<Object> getLicenseList(@RequestBody LicenseDTO licenseDTO) {
        return deviceService.getLicenseList(licenseDTO);
    }

    @DeleteMapping("/license")
    public ResponseEntity<Object> deleteLicense(@RequestBody LicenseDTO licenseDTO) {
        return deviceService.deleteLicense(licenseDTO);
    }

    @PostMapping("/validate-license")
    public ResponseEntity<Object> validateLicense(@RequestBody LicenseDTO licenseDTO) {
        return deviceService.validateLicense(licenseDTO);
    }

    @PostMapping("/license-addon")
    public ResponseEntity<Object> configLicenseAddOn(@RequestBody LicenseDTO licenseDTO) {
        return deviceService.configLicenseAddOn(licenseDTO);
    }

    @DeleteMapping("/license-addon")
    public ResponseEntity<Object> deleteLicenseAddon(@RequestBody LicenseDTO licenseDTO) {
        return deviceService.deleteLicenseAddon(licenseDTO);
    }

//    @GetMapping("/system/info")//APB system Info
//    public ResponseEntity<Object> getAPBSystemInfo(DeviceSystemInfoDTO deviceSystemInfoDTO) {
//        return deviceService.getAPBSystemInfo(deviceSystemInfoDTO);
//    }

    @GetMapping("/nodes")
    public ResponseEntity<List<InterfaceResponseDTO>> getInterfaces() {
        return deviceService.getInterfaces();
    }

    @GetMapping("/links")
    public ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges() {
        return deviceService.getInterfaceEdges();
    }

    @GetMapping("/lldp")
    public ResponseEntity<Object> getLldpResponse() {
        return deviceService.getLldpResponse();
    }

    @PostMapping("/saveconfig")
    public ResponseEntity<Object> saveConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.saveConfig(deviceIfRequestDTO.getDeviceId());
    }
}
