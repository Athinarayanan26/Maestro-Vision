package com.gsnms.server.service.device;

import com.gsnms.server.dto.DeviceDTO;
import com.gsnms.server.dto.InterfaceEdgesResponseDTO;
import com.gsnms.server.dto.InterfaceResponseDTO;
import com.gsnms.server.entity.DeviceEntity;
import com.gsnms.server.entity.InterfacesEntity;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;

public interface DeviceService {

    void syncDevices() throws IOException;

    Iterable<DeviceEntity> saveDevices(DeviceDTO deviceDTO) throws IOException;

    Iterable<DeviceEntity> fetchDevices();

    ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges();

    ResponseEntity<List<InterfaceResponseDTO>> getInterfaces();
}