package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceStatisticsDTO {

    private String interfaceName;

    private Boolean isLicensed;

    private CountersDTO counter;

    public static int extractNumericValue(InterfaceStatisticsDTO interfaceStatisticsDTO) {
        String numericPart = interfaceStatisticsDTO.getInterfaceName().replaceAll("[^0-9]", "");
        return Integer.parseInt(numericPart);
    }
}
