package com.gsnms.server.service.device;

import com.gsnms.server.dto.*;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;

public interface DeviceService {

    ResponseEntity<BaseResponseDTO> saveDevices(DeviceDTO deviceDTO) throws IOException;

    ResponseEntity<List<DeviceListResponseDTO>> fetchDevices();

    ResponseEntity<DevicePagingResponseDTO> fetchDevicesWithPagination(PaginationDTO paginationDTO, Boolean isValid);

    ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges();

    ResponseEntity<List<InterfaceResponseDTO>> getInterfaces();

    ResponseEntity<Object> getInterfacesByDeviceId(String deviceId);

    ResponseEntity<BaseResponseDTO> deleteDeviceByDeviceId(DeviceListRequestDTO deviceListRequestDTO);

    ResponseEntity<Object> getInterfaceByDeviceId(InterfaceListRequestDTO interfaceListRequestDTO);

    ResponseEntity<Object> setInterfaceByDevice(DeviceIfRequestDTO deviceIfRequestDTO);

    ResponseEntity<Object> performNetconf(NetConfRequestDTO netConfRequestDTO);

    ResponseEntity<List<AlarmResponseDTO>> fetchAlarms();

    ResponseEntity<DashboardResponseDTO> getDashboardInfo();

    ResponseEntity<List<SystemProcessInfoResponseDTO>> getSystemProcessInfo(DeviceIfRequestDTO deviceId);

    ResponseEntity<Object> getSystemInfo(String deviceId);

    ResponseEntity<OpticalMonitoringResponseDTO> getOpticalMonitoringInfo(DeviceIfRequestDTO deviceIfRequestDTO);

    ResponseEntity<BaseResponseDTO> updateDevice(DeviceDTO deviceDTO);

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

    ResponseEntity<StatisticsDTO> getInterfaceStatistics(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<Object> clearInterfaceCounters(String deviceId);

    ResponseEntity<Object> updateDevicePort(String deviceId);

    ResponseEntity<BaseResponseDTO> configureSnmpCommunity(SNMPCommunityDTO snmpCommunityDTO);

    ResponseEntity<BaseResponseDTO> deleteSnmpCommunity(SNMPCommunityDTO snmpCommunityDTO);

    ResponseEntity<List<SNMPCommunityDTO>> getSnmpCommunityByDeviceId(SNMPCommunityDTO snmpCommunityDTO);
}