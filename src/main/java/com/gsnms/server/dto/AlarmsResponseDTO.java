package com.gsnms.server.dto;

import com.gsnms.server.entity.AlarmsEntity;
import com.gsnms.server.entity.AllEventsEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.domain.Page;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlarmsResponseDTO {

    private Page<AlarmsEntity> alarmList;

    private Page<AllEventsEntity> eventList;

    private Long totalSize;
}
