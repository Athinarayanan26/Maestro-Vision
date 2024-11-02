package com.gsnms.server.dto;

import com.gsnms.server.entity.advance.AdvanceEventEntity;
import com.gsnms.server.entity.EventEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlarmResponseDTO {

    private String deviceId;

    private String alarmType;

    private String createdDate;

    private String description;

    private String details;
    public AlarmResponseDTO(EventEntity eventEntity) {
        this.deviceId = eventEntity.getDeviceId();
        this.alarmType = eventEntity.getAlarmType();
        this.createdDate = eventEntity.getCreatedDate().toString();
        this.description = eventEntity.getDescription();
        this.details = eventEntity.getDetails();
    }
    public AlarmResponseDTO(AdvanceEventEntity eventEntity) {
        this.deviceId = eventEntity.getDeviceId();
        this.alarmType = eventEntity.getAlarmType();
        this.createdDate = eventEntity.getCreatedDate().toString();
        this.description = eventEntity.getDescription();
    }
}
