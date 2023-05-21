package com.gsnms.server.service.common;

import com.gsnms.server.entity.AlarmEntity;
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
    public void captureAlarm(String username, String alarmDesc, String alarmType, String deviceId, String result, String status) {
        AlarmEntity alarmEntity = new AlarmEntity();
        alarmEntity.setAlarmType(alarmType);
        alarmEntity.setDescription(username.split("@")[0] + (deviceId != null ? " " +  deviceId : "") + alarmDesc);
        alarmEntity.setCreatedDate(Instant.now());
        alarmEntity.setDeviceId(deviceId != null ? username.split("@")[0] + " @ " + deviceId.split(" ")[0] : null);
        alarmEntity.setResult(result);
        alarmEntity.setStatus(status);
        alarmRepository.save(alarmEntity);
    }

    @Async
    @Override
    public void captureAlarm(String username, String alarmDesc, String alarmType, String deviceId, String result, String status, String state) {
        AlarmEntity alarmEntity = new AlarmEntity();
        alarmEntity.setAlarmType(alarmType);
        alarmEntity.setDescription(username.split("@")[0] + (deviceId != null ? " " +  deviceId : "") + alarmDesc + " State: " + state);
        alarmEntity.setCreatedDate(Instant.now());
        alarmEntity.setDeviceId(deviceId != null ? username.split("@")[0] + " @ " + deviceId : null);
        alarmEntity.setResult(result);
        alarmEntity.setStatus(status);
        alarmRepository.save(alarmEntity);
    }
}
