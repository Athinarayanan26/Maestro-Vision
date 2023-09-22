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

    private String temp;

    private String power;

    private String outputPower;

    private Instant timestamp;

    public OpticalTransponderResDTO(DeviceProcessEntity deviceProcessEntity, TransponderResponseDTO transponderResponseDTO) {
        this.piuName = transponderResponseDTO.getPiuName();
        this.currentPreFecBer = transponderResponseDTO.getCurrentPreFecBer();
        this.currentSnr = transponderResponseDTO.getCurrentSnr();
        this.temp = transponderResponseDTO.getTemp();
        this.power = transponderResponseDTO.getPower();
        this.outputPower = transponderResponseDTO.getOutputPower();
        this.timestamp = deviceProcessEntity.getTimestamp();
    }
}
