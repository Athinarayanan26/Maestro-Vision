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

//    private String type;

    private String piuStatus;

//    private String piuType;
//
//    private String cfp2Presence;

    public static List<PIUResDTO> getPiuList(List<PiuListDTO> piuList) {
        List<PIUResDTO> piuResDTOList = new ArrayList<>();
        piuList.forEach(piu -> {
            PIUResDTO piuResDTO = new PIUResDTO();
            piuResDTO.setName(piu.getName());
//            piuResDTO.setType(piu.getType());
            piuResDTO.setPiuStatus(piu.getPiu().getState().getPiuStatus());
//            piuResDTO.setPiuType(piu.getPiu().getState().getPiuType());
            piuResDTOList.add(piuResDTO);
        });
        return piuResDTOList;
    }
}
