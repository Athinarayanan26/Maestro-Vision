package com.gsnms.server.dto;

import com.gsnms.server.utils.CommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FanResDTO {

    private String name;

    private String description;

    private Long rpm;

    private String fanStatus;

    private String direction;

    public static List<FanResDTO> getFanListForSonic(List<SonicFanDTO> fanInfo) {
        List<FanResDTO> fanResDTOS = new ArrayList<>();
        fanInfo.forEach(fanListDTO -> {
            FanResDTO fanResDTO = new FanResDTO();
            fanResDTO.setName(fanListDTO.getName());
            fanResDTO.setDescription(fanListDTO.getFanName());
            fanResDTO.setRpm(fanListDTO.getSpeed() != null ? CommonUtils.convertStringToLong(fanListDTO.getSpeed()) : 0L);
            fanResDTO.setFanStatus(fanListDTO.getStatus());
            fanResDTO.setDirection(fanListDTO.getDirection());
            fanResDTOS.add(fanResDTO);
        });
        return fanResDTOS;
    }
}
