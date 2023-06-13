package com.gsnms.server.service.device;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.DevicesEntity;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;

public interface DeviceService {

    void syncDevices() throws IOException;

    ResponseEntity<BaseResponseDTO> saveDevices(DeviceDTO deviceDTO) throws IOException;

    ResponseEntity<List<DeviceListResponseDTO>> fetchDevices();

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

    ResponseEntity<StatisticsDTO> getInterfaceStatistics(DeviceInterfaceDTO deviceInterfaceDTO);

    ResponseEntity<BaseResponseDTO> updateDevice(DeviceDTO deviceDTO);

    ResponseEntity<BaseResponseDTO> updateCustomGraphList(DeviceInterfaceDTO deviceInterfaceDTO);

    ResponseEntity<Object> getCustomGraphList(DeviceInterfaceDTO deviceInterfaceDTO);

    ResponseEntity<BaseResponseDTO> updateCustomOidList(DeviceInterfaceDTO deviceInterfaceDTO);

    ResponseEntity<Object> getOidList(DeviceInterfaceDTO deviceInterfaceDTO);

    ResponseEntity<Object> deleteOidList(DeviceInterfaceDTO deviceInterfaceDTO);
}