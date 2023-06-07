package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TransponderResponseDTO {

    private String piuName;

    private String currentPreFecBer;

    private String currentSnr;

    private String outputPower;

    private String temp;

    private String power;
}
