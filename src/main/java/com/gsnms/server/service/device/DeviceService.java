package com.gsnms.server.service.device;

import com.gsnms.server.dto.*;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;

public interface DeviceService {

    ResponseEntity<BaseResponseDTO> saveDevices(DeviceDTO deviceDTO) throws IOException;

    ResponseEntity<BaseResponseDTO> updateDevice(DeviceDTO deviceDTO);

    ResponseEntity<DevicePagingResponseDTO> fetchDevicesWithPagination(PaginationDTO paginationDTO, Boolean isValid);

    ResponseEntity<Object> getInterfacesByDeviceId(String deviceId);

    ResponseEntity<BaseResponseDTO> deleteDeviceByDeviceId(DeviceListRequestDTO deviceListRequestDTO);

    ResponseEntity<Object> getInterfaceByDeviceId(InterfaceListRequestDTO interfaceListRequestDTO);

    ResponseEntity<Object> setInterfaceByDevice(DeviceIfRequestDTO deviceIfRequestDTO);

    ResponseEntity<List<AlarmResponseDTO>> fetchAlarms();

    ResponseEntity<List<SystemProcessInfoResponseDTO>> getSystemProcessInfo(DeviceIfRequestDTO deviceId);

    ResponseEntity<Object> getSystemInfo(String deviceId);

    ResponseEntity<OpticalMonitoringResponseDTO> getOpticalMonitoringInfo(DeviceIfRequestDTO deviceIfRequestDTO);

    ResponseEntity<BaseResponseDTO> updateCustomGraphList(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<Object> getCustomGraphList(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<BaseResponseDTO> updateCustomOidList(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<Object> getOidList(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<Object> deleteOidList(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<Object> updateDevicePolling(DevicePollingRequestDTO devicePollingRequestDTO);

    ResponseEntity<Object> getDevicePolling();

    ResponseEntity<Object> getDeviceCredentials(InterfaceListRequestDTO requestDTO);

    ResponseEntity<Object> configureLicense(LicenseDTO licenseDTO);

    ResponseEntity<Object> rebootDevice(RebootDTO rebootDTO);

    ResponseEntity<Object> registerDevice(String deviceId);

    ResponseEntity<Object> getMapList(String deviceId);

    ResponseEntity<StatisticsDTO> getInterfaceStatistics( DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<StatisticsDTO> getInterfaceStatisticsWithFilter(DeviceIfRequestDTO deviceIfRequestDTO);

    ResponseEntity<Object> clearInterfaceCounters(String deviceId);

    ResponseEntity<Object> updateDevicePort(String deviceId);

    ResponseEntity<BaseResponseDTO> configureSnmpCommunity(SNMPCommunityDTO snmpCommunityDTO);

    ResponseEntity<BaseResponseDTO> deleteSnmpCommunity(SNMPCommunityDTO snmpCommunityDTO);

    ResponseEntity<List<SNMPCommunityDTO>> getSnmpCommunityByDeviceId(SNMPCommunityDTO snmpCommunityDTO);

    ResponseEntity<Object> configSnmpTrap(SnmpTrapDTO snmpTrapDTO);

    ResponseEntity<Object> deleteSnmpTrap(SnmpTrapDTO snmpTrapDTO);

    ResponseEntity<Object> getSnmpTrap(SnmpTrapDTO snmpTrapDTO);

    ResponseEntity<Object> upgradeImage(ImageUpgradeRequestDTO imageUpgradeRequestDTO);

    ResponseEntity<Object> switchImage(ImageUpgradeRequestDTO imageUpgradeRequestDTO);

    ResponseEntity<Object> getImageList(String deviceId);

    ResponseEntity<Object> configRoute(RouteRequestDTO requestDTO);

    ResponseEntity<Object> configMgmtIp(RouteRequestDTO requestDTO);

    ResponseEntity<Object> getRouteList(RouteRequestDTO requestDTO);

    ResponseEntity<Object> deleteRoute(RouteRequestDTO requestDTO);

    ResponseEntity<Object> deleteMgmtIp(RouteRequestDTO requestDTO);

    ResponseEntity<Object> getDevicePollingByDeviceId(LicenseDTO licenseDTO);

    ResponseEntity<Object> configLicense(LicenseDTO licenseDTO);

    ResponseEntity<Object> validateLicense(LicenseDTO licenseDTO);

    ResponseEntity<Object> configLicenseAddOn(LicenseDTO licenseDTO);

    ResponseEntity<Object> getLicenseList(LicenseDTO licenseDTO);

    ResponseEntity<Object> deleteLicense(LicenseDTO licenseDTO);

    ResponseEntity<Object> deleteLicenseAddon(LicenseDTO licenseDTO);

//    ResponseEntity<Object> getMapRuleList(String deviceId);

    ResponseEntity<Object> getMapRulePageList(PaginationDTO deviceId);

    //ResponseEntity<Object> getAPBSystemInfo(AdvanceSystemInfoDTO deviceSystemInfoDTO);

    ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges();

    ResponseEntity<List<InterfaceResponseDTO>> getInterfaces();

    ResponseEntity<Object> getLldpResponse();

    ResponseEntity<Object> saveConfig(String deviceId);

}