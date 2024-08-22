package com.gsnms.server.service.advancePacketBroker;

import com.gsnms.server.dto.AlarmResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.PaginationDTO;
import com.gsnms.server.dto.advancePacketBroker.*;
import com.gsnms.server.dto.advanceResponse.flows.NetflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigInterfaceDTO;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;

public interface AdvancePackerBrokerService {
    ResponseEntity<BaseResponseDTO> saveAdvanceDevices(AdvanceDeviceDTO advanceDeviceDTO) throws IOException;

    ResponseEntity<List<AlarmResponseDTO>> getAlarms();

    ResponseEntity<AdvanceDevicePagingResponseDTO> fetchDevicesWithPagination(PaginationDTO paginationDTO, boolean b);

    ResponseEntity<Object> setSflowConfig(SflowConfigDTO configureSflowConfigDTO);

    ResponseEntity<Object> getLogin(String deviceId);

    ResponseEntity<Object> setSflowConfigInterface(SflowConfigInterfaceDTO sflowConfigDTO);

    ResponseEntity<Object> setSflowStatInterface(ConfigSflowStatInterface sflowStatDTO);

    ResponseEntity<Object> setNetflowConfig(NetflowConfigDTO netflowConfigDTO);

    ResponseEntity<AdvanceDevicePagingResponseDTO> fetchAllDevicesWithPagination(PaginationDTO paginationDTO, boolean b);
}
