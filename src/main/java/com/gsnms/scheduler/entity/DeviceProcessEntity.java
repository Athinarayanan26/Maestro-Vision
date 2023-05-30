package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.scheduler.dto.CPUResponseDTO;
import com.gsnms.scheduler.dto.MemoryResponseDTO;
import com.gsnms.scheduler.dto.TransponderResponseDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.time.Instant;
import java.util.List;

@Document(collection = "device_process_info")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceProcessEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private MemoryResponseDTO memoryInfo;

    private CPUResponseDTO cpuInfo;

    private Object thermalSensorList;

    private Object fanList;

    private Object psuList;

    private Object piuList;

    private Object transceiverList;

    private List<TransponderResponseDTO> transponder;

    private Instant timestamp;
}
