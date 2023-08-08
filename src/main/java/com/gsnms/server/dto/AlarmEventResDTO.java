package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlarmEventResDTO {

    private List<AlarmEventsDTO> alarmEventEntityList;

    private Long statusCount;

    private Long totalSize;
}
