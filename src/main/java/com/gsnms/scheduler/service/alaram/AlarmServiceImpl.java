package com.gsnms.scheduler.service.alaram;

import com.gsnms.scheduler.entity.AlarmEventEntity;
import com.gsnms.scheduler.repository.AlarmEventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Optional;


@Service
public class AlarmServiceImpl implements AlarmService {

    @Autowired
    private AlarmEventRepository alaramEventRepository;

    @Override
    @Async
    public void captureAlarmEventForWarning(String deviceId, String name, String alaramdesc, String value) {
        Optional<AlarmEventEntity> alarmEventEntityOptional = alaramEventRepository.findByDeviceIdAndName(deviceId, name);
        AlarmEventEntity alarmEventEntity;
        if (alarmEventEntityOptional.isEmpty()) {
            alarmEventEntity = new AlarmEventEntity();
            alarmEventEntity.setDeviceId(deviceId);
            alarmEventEntity.setName(name);
            alarmEventEntity.setFirstEvent(Instant.now());
            alarmEventEntity.setLastEvent(Instant.now());
            alarmEventEntity.setCurrentStatus("on");
            alarmEventEntity.setSeverity("Warning");
            alarmEventEntity.setAlaramDesc(alaramdesc);
            alarmEventEntity.setValue(value);
        } else {
            alarmEventEntity = alarmEventEntityOptional.get();
            alarmEventEntity.setName(name);
            alarmEventEntity.setValue(value);
            alarmEventEntity.setLastEvent(Instant.now());
            Optional<AlarmEventEntity> alarmEvent = alaramEventRepository.findByDeviceIdAndNameAndCurrentStatus(deviceId, name, "off");
            if (!alarmEvent.isEmpty()) {
                alarmEventEntity = alarmEvent.get();
                alarmEventEntity.setFirstEvent(Instant.now());
                alarmEventEntity.setLastEvent(Instant.now());
                alarmEventEntity.setCurrentStatus("on");
                alarmEventEntity.setSeverity("Warning");
                alarmEventEntity.setAlaramDesc(alaramdesc);
                alarmEventEntity.setValue(value);
            }
        }
        alaramEventRepository.save(alarmEventEntity);
    }


    @Override
    @Async
    public void captureAlarmForNormal(String deviceId, String name, String alaramdesc, String value) {
        Optional<AlarmEventEntity> alarmEventEntityOptional = alaramEventRepository.findByDeviceIdAndName(deviceId, name);
        AlarmEventEntity alarmEventEntity;
        if (!alarmEventEntityOptional.isEmpty()) {
            alarmEventEntity = alarmEventEntityOptional.get();
            alarmEventEntity.setName(name);
            alarmEventEntity.setLastEvent(Instant.now());
            alarmEventEntity.setCurrentStatus("off");
            alarmEventEntity.setSeverity("Normal");
            alarmEventEntity.setAlaramDesc(alaramdesc);
            alarmEventEntity.setValue(value);
            alaramEventRepository.save(alarmEventEntity);
        }
    }
}
