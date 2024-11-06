package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceStatisticsDTO {

    private String interfaceName;

    private Boolean isLicensed;

    private CountersDTO counter;

    private Instant timestamp;

    public static int extractNumericValue(InterfaceStatisticsDTO interfaceStatisticsDTO) {
        String numericPart = interfaceStatisticsDTO.getInterfaceName().replaceAll("[^0-9]", "");
        return Integer.parseInt(numericPart);
    }
}
