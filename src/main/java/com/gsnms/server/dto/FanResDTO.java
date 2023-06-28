package com.gsnms.server.dto;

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

    public FanResDTO(List<FanListDTO> fanList) {
        fanList.forEach(fanListDTO -> {
            this.name = fanListDTO.getName();
            this.description = fanListDTO.getDescription();
            this.rpm = fanListDTO.getFan().getState().getRpm();
            this.fanStatus = fanListDTO.getFan().getState().getFanStatus();
            this.direction = fanListDTO.getFan().getState().getDirection();
            fanList.add(fanListDTO);
        });
    }


    public FanResDTO(List<SonicFanDTO> fanInfo, String sonic) {
        fanInfo.forEach(sonicFanDTO -> {
            this.name = sonicFanDTO.getName();
            this.description = sonicFanDTO.getFanName();
            this.rpm = Long.valueOf(sonicFanDTO.getSpeed());
            this.fanStatus = sonicFanDTO.getStatus();
            this.direction = sonicFanDTO.getDirection();
            fanInfo.add(sonicFanDTO);

        });
    }

    public static List<FanResDTO> getFanList(List<FanListDTO> fanList) {
        List<FanResDTO> fanResDTOS = new ArrayList<>();
        fanList.forEach(fanListDTO -> {
            FanResDTO fanResDTO = new FanResDTO();
            fanResDTO.setName(fanListDTO.getName());
            fanResDTO.setDescription(fanListDTO.getDescription());
            fanResDTO.setRpm(fanListDTO.getFan().getState().getRpm());
            fanResDTO.setFanStatus(fanListDTO.getFan().getState().getFanStatus());
            fanResDTO.setDirection(fanListDTO.getFan().getState().getDirection());
            fanResDTOS.add(fanResDTO);
        });
        return fanResDTOS;
    }

    public static List<FanResDTO> getFanListForSonic(List<SonicFanDTO> fanInfo) {
        List<FanResDTO> fanResDTOS = new ArrayList<>();
        fanInfo.forEach(fanListDTO -> {
            FanResDTO fanResDTO = new FanResDTO();
            fanResDTO.setName(fanListDTO.getName());
            fanResDTO.setDescription(fanListDTO.getFanName());
            fanResDTO.setRpm(Long.valueOf(fanListDTO.getSpeed()));
            fanResDTO.setFanStatus(fanListDTO.getStatus());
            fanResDTO.setDirection(fanListDTO.getDirection());
            fanResDTOS.add(fanResDTO);
        });
        return fanResDTOS;
    }
}
