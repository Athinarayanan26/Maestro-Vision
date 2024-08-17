package com.gsnms.server.service.advancePacketBroker;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.gsnms.server.dto.AlarmResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.PaginationDTO;
import com.gsnms.server.dto.advancePacketBroker.*;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;
import java.util.concurrent.ExecutionException;

public interface AdvancePackerBrokerService {
    ResponseEntity<BaseResponseDTO> saveAdvanceDevices(AdvanceDeviceDTO advanceDeviceDTO) throws IOException;

//    ResponseEntity<Object> getSystemInfo(String deviceId) throws ExecutionException, InterruptedException;

    ResponseEntity<List<AlarmResponseDTO>> getAlarms();

    ResponseEntity<Object> getSystemStatus(String deviceId);

    ResponseEntity<Object> getInterfaceConfig(String deviceId);

    ResponseEntity<Object> getInterfaceStat(String deviceId);

    ResponseEntity<Object> getInterfaceStatus(String deviceId);


    ResponseEntity<AdvanceDevicePagingResponseDTO> fetchDevicesWithPagination(PaginationDTO paginationDTO, boolean b);


    ResponseEntity<Object> setSflowConfig(ConfigureSflowConfigDTO configureSflowConfigDTO);

    ResponseEntity<Object> getLogin(String deviceId);


    ResponseEntity<Object> setSflowConfigInterface(ConfigureSflowConfigInterfaceDTO sflowConfigDTO);

    ResponseEntity<Object> setSflowStatInterface(ConfigSflowStatInterface sflowStatDTO);

    ResponseEntity<Object> setNetflowConfig(ConfigureNetflowConfigDTO netflowConfigDTO);
}
