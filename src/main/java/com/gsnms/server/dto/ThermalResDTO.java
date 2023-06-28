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

    private Long temperature;

    private Long warning;

    private Long error;

    private Long shutdown;

    public static List<ThermalResDTO> getThermalList(List<ThermalListDTO> thermalListDTOList) {
        List<ThermalResDTO> thermalResDTOList = new ArrayList<>();
        thermalListDTOList.forEach(thermalListDTO -> {
            ThermalResDTO thermalResDTO = new ThermalResDTO();
            thermalResDTO.setName(thermalListDTO.getName());
            thermalResDTO.setDescription(thermalListDTO.getDescription());
            thermalResDTO.setTemperature(thermalListDTO.getThermal().getState().getTemperature());
            thermalResDTO.setError(thermalListDTO.getThermal().getState().getThresholds().getError());
            thermalResDTO.setWarning(thermalListDTO.getThermal().getState().getThresholds().getWarning());
            thermalResDTO.setShutdown(thermalListDTO.getThermal().getState().getThresholds().getShutdown());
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
            thermalResDTO.setTemperature(Long.valueOf(thermalListDTO.getTemperature()));
            thermalResDTO.setWarning(Long.valueOf(thermalListDTO.getWarningStatus()));
            thermalResDTOList.add(thermalResDTO);
        });
        return thermalResDTOList;
    }
}
