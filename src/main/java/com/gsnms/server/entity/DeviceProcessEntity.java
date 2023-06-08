package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.CPUResponseDTO;
import com.gsnms.server.dto.CustomOidResponseDTO;
import com.gsnms.server.dto.MemoryResponseDTO;
import com.gsnms.server.dto.TransponderResponseDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.time.Instant;
import java.util.List;
import java.util.Set;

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

    private List<TransponderResponseDTO> transponder;

    private List<CustomOidResponseDTO> customOidFieldList;

    private Instant timestamp;
}
