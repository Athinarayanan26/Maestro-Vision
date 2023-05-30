package com.gsnms.server.dto;

import com.gsnms.server.entity.DeviceProcessEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OpticalTransponderResDTO {

    private String piuName;

    private String currentPreFecBer;

    private String currentSnr;

    private Instant timestamp;

    public OpticalTransponderResDTO(DeviceProcessEntity deviceProcessEntity, TransponderResponseDTO transponderResponseDTO) {
        this.piuName = transponderResponseDTO.getPiuName();
        this.currentPreFecBer = transponderResponseDTO.getCurrentPreFecBer();
        this.currentSnr = transponderResponseDTO.getCurrentSnr();
        this.timestamp = deviceProcessEntity.getTimestamp();
    }
}
