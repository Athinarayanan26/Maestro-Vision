package com.gsnms.server.service.device;

import com.gsnms.server.dto.DeviceDTO;
import com.gsnms.server.dto.DeviceInterfaceResponseDTO;
import com.gsnms.server.dto.InterfaceEdgesResponseDTO;
import com.gsnms.server.dto.InterfaceResponseDTO;
import com.gsnms.server.entity.DevicesEntity;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;

public interface DeviceService {

    void syncDevices() throws IOException;

    Iterable<DevicesEntity> saveDevices(DeviceDTO deviceDTO) throws IOException;

    Iterable<DevicesEntity> fetchDevices();

    ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges();

    ResponseEntity<List<InterfaceResponseDTO>> getInterfaces();

    ResponseEntity<List<DeviceInterfaceResponseDTO>> getInterfacesByDeviceId(String deviceId);
}