package com.gsnms.server.service.advancePacketBroker;

import com.gsnms.server.dto.AlarmResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.PaginationDTO;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDeviceDTO;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDevicePagingResponseDTO;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;

public interface AdvancePackerBrokerService {
    ResponseEntity<BaseResponseDTO> saveAdvanceDevices(AdvanceDeviceDTO advanceDeviceDTO) throws IOException;

    ResponseEntity<Object> getSystemInfo(String deviceId);

    ResponseEntity<List<AlarmResponseDTO>> getAlarms();

    ResponseEntity<Object> getSystemStatus(String deviceId);

    ResponseEntity<Object> getInterfaceConfig(String deviceId);

    ResponseEntity<Object> getInterfaceStat(String deviceId);

    ResponseEntity<Object> getInterfaceStatus(String deviceId);

    ResponseEntity<Object> getNetflowConfig(String deviceId);

    ResponseEntity<Object> getNetflowStat(String deviceId);

    ResponseEntity<AdvanceDevicePagingResponseDTO> fetchDevicesWithPagination(PaginationDTO paginationDTO, boolean b);

    ResponseEntity<Object> getSflowConfig(String deviceId);

    ResponseEntity<Object> getSflowStat(String deviceId);
}
