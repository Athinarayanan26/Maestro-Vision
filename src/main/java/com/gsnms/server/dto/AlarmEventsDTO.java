package com.gsnms.server.dto;

import com.gsnms.server.entity.AlarmEventEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlarmEventsDTO {

    private String deviceId;

    private String name;

    private String firstEvent;

    private String lastEvent;

    private String severity;

    private String currentStatus;

    private String value;

    private String alaramDesc;

    public static List<AlarmEventsDTO> getAlarmList(List<AlarmEventEntity> alarmEventEntityList) {
        List<AlarmEventsDTO> alarmEventsDTOList = new ArrayList<>();
        alarmEventEntityList.forEach(alarmEventEntity -> {
            AlarmEventsDTO alarmEventsDTO = new AlarmEventsDTO();
        alarmEventsDTO.setDeviceId(alarmEventEntity.getDeviceId());
        alarmEventsDTO.setName(alarmEventEntity.getName());
        alarmEventsDTO.setFirstEvent(alarmEventEntity.getFirstEvent().toString());
        alarmEventsDTO.setLastEvent(alarmEventEntity.getLastEvent()!= null ? alarmEventEntity.getLastEvent().toString():null);
        alarmEventsDTO.setSeverity(alarmEventEntity.getSeverity());
        alarmEventsDTO.setCurrentStatus(alarmEventEntity.getCurrentStatus());
        alarmEventsDTO.setValue(alarmEventEntity.getValue());
        alarmEventsDTO.setAlaramDesc(alarmEventEntity.getAlaramDesc());
        alarmEventsDTOList.add(alarmEventsDTO);
        });
        return alarmEventsDTOList;
    }
}
