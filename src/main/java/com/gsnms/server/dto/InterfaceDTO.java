package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceDTO {

    private String name;

    private StateDTO state;

    public static int extractNumericValue(InterfaceDTO deviceInterfaceResponseDTO) {
        String numericPart = deviceInterfaceResponseDTO.getName().replaceAll("_", "").replaceAll("[^0-9]", "");
        return Integer.parseInt(numericPart);
    }


}
