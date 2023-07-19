package com.gsnms.server.dto;

import com.gsnms.server.entity.AlarmEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlarmResponseDTO {

    private String deviceId;

    private String alarmType;

    private String createdDate;

    private String description;

    public AlarmResponseDTO(AlarmEntity alarmEntity) {
        this.deviceId = alarmEntity.getDeviceId();
        this.alarmType = alarmEntity.getAlarmType();
        this.createdDate = alarmEntity.getCreatedDate().toString();
        this.description = alarmEntity.getDescription();
    }
}
