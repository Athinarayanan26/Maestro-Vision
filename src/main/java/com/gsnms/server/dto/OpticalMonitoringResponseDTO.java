package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OpticalMonitoringResponseDTO {

    private List<PIUResponseDTO> piuList;

    private List<OpticalTransponderResDTO> transponderList;

    private List<CustomOidResponseDTO> customOidFieldList;
}
