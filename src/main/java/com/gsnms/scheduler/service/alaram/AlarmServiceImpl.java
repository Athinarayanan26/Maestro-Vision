package com.gsnms.scheduler.service.alaram;

import com.gsnms.scheduler.dto.AlarmDTO;
import com.gsnms.scheduler.entity.AlarmEventEntity;
import com.gsnms.scheduler.repository.AlarmEventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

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
            alarmEventEntity.setCaptureAlarams(AlarmDTO.getList("on", "Warning", value, alaramdesc));
        } else {
            alarmEventEntity = alarmEventEntityOptional.get();
            alarmEventEntity.setName(name);
            alarmEventEntity.setCaptureAlarams(AlarmDTO.getList("Warning", value, alaramdesc));
        }
        alaramEventRepository.save(alarmEventEntity);
    }

    @Override
    @Async
    public void captureAlarmForNormal(String deviceId, String name, String alaramdesc, String value) {
        Optional<AlarmEventEntity> alarmEventEntityOptional = alaramEventRepository.findByDeviceIdAndName(deviceId, name);
        AlarmEventEntity alarmEventEntity;
        if (alarmEventEntityOptional.isEmpty()) {
            alarmEventEntity = new AlarmEventEntity();
            alarmEventEntity.setDeviceId(deviceId);
            alarmEventEntity.setName(name);
            alarmEventEntity.setCaptureAlarams(AlarmDTO.getList("off", "Normal", value, alaramdesc));
        } else {
            alarmEventEntity = alarmEventEntityOptional.get();
            alarmEventEntity.setName(name);
            alarmEventEntity.setCaptureAlarams(AlarmDTO.getList("Normal", value, alaramdesc));
        }
        alaramEventRepository.save(alarmEventEntity);
    }

}
