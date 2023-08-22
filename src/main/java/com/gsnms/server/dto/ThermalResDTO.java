package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ThermalResDTO {

    private String name;

    private String description;

    private String temperature;

    private String warning;

    private String error;

    private String shutdown;

    public static List<ThermalResDTO> getThermalListForSonic(List<SonicThermalDTO> thermalInfo) {
        List<ThermalResDTO> thermalResDTOList = new ArrayList<>();

        thermalInfo.forEach(thermalListDTO -> {
            ThermalResDTO thermalResDTO = new ThermalResDTO();
            thermalResDTO.setName(thermalListDTO.getName());
            thermalResDTO.setDescription(thermalListDTO.getName());
            thermalResDTO.setTemperature(thermalListDTO.getTemperature());
            thermalResDTO.setWarning(thermalListDTO.getWarningStatus());
            thermalResDTOList.add(thermalResDTO);
        });
        return thermalResDTOList;
    }
}
