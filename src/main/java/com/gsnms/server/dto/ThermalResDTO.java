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

    public static List<ThermalResDTO> getThermalList(List<ThermalListDTO> thermalListDTOList) {
        List<ThermalResDTO> thermalResDTOList = new ArrayList<>();
        thermalListDTOList.forEach(thermalListDTO -> {
            ThermalResDTO thermalResDTO = new ThermalResDTO();
            thermalResDTO.setName(thermalListDTO.getName());
            thermalResDTO.setDescription(thermalListDTO.getDescription());
            thermalResDTO.setTemperature(thermalListDTO.getThermal().getState().getTemperature().toString());
            thermalResDTO.setError(thermalListDTO.getThermal().getState().getThresholds().getError().toString());
            thermalResDTO.setWarning(thermalListDTO.getThermal().getState().getThresholds().getWarning().toString());
            thermalResDTO.setShutdown(thermalListDTO.getThermal().getState().getThresholds().getShutdown().toString());
            thermalResDTOList.add(thermalResDTO);
        });
        return thermalResDTOList;
    }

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
