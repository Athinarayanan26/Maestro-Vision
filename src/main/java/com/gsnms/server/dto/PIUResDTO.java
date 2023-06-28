package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PIUResDTO {

    private String name;

    private Boolean piuStatus;

    public static List<PIUResDTO> getPiuList(List<PiuListDTO> piuList) {
        List<PIUResDTO> piuResDTOList = new ArrayList<>();
        piuList.forEach(piu -> {
            PIUResDTO piuResDTO = new PIUResDTO();
            piuResDTO.setName(piu.getName());
            piuResDTO.setPiuStatus(piu.getPiu().getState().getPiuStatus().equalsIgnoreCase("PRESENT") ? true : false);
            piuResDTOList.add(piuResDTO);
        });
        return piuResDTOList;
    }
}
