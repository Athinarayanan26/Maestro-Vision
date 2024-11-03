package com.gsnms.server.service.common;

import com.gsnms.server.entity.EventEntity;
import com.gsnms.server.repository.AlarmRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class CommonServiceImpl implements CommonService {

    @Autowired
    private AlarmRepository alarmRepository;

    @Async
    @Override
    public void captureAlarm(String username, String alarmDesc, String alarmType, String deviceId, String result, String status, String details) {
        EventEntity eventEntity = new EventEntity();
        eventEntity.setAlarmType(alarmType);
        eventEntity.setDescription(username.split("@")[0] + (deviceId != null ? " " +  deviceId : "") + alarmDesc);
        eventEntity.setCreatedDate(Instant.now());
        eventEntity.setDeviceId(deviceId != null ? username.split("@")[0] + " @ " + deviceId.split(" ")[0] : null);
        eventEntity.setResult(result);
        eventEntity.setStatus(status);
        eventEntity.setDetails(details);
        alarmRepository.save(eventEntity);
    }

    @Async
    @Override
    public void captureAlarm(String username, String alarmDesc, String alarmType, String deviceId, String result, String status, String state,String details) {
        EventEntity eventEntity = new EventEntity();
        eventEntity.setAlarmType(alarmType);
        eventEntity.setDescription(username.split("@")[0] + (deviceId != null ? " " +  deviceId : "") + alarmDesc + " State: " + state);
        eventEntity.setCreatedDate(Instant.now());
        eventEntity.setDeviceId(deviceId != null ? username.split("@")[0] + " @ " + deviceId : null);
        eventEntity.setResult(result);
        eventEntity.setStatus(status);
        eventEntity.setDetails(details);
        alarmRepository.save(eventEntity);
    }
}
