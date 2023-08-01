package com.gsnms.server.service.alarms;

import com.gsnms.server.dto.AlarmRequestDTO;
import com.gsnms.server.dto.AlarmsResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.entity.AlarmEventEntity;
import com.gsnms.server.entity.AlarmsEntity;
import com.gsnms.server.entity.EventsEntity;
import com.gsnms.server.repository.AlarmEventRepository;
import com.gsnms.server.repository.AlarmsRepository;
import com.gsnms.server.repository.EventsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AlarmsServiceImpl implements AlarmsService {

    @Autowired
    private AlarmsRepository alarmsRepository;

    @Autowired
    private EventsRepository eventsRepository;

    @Autowired
    private AlarmEventRepository alarmEventRepository;

    @Override
    public ResponseEntity<AlarmsResponseDTO> getAlarmsList() {
        List<AlarmsEntity> alarmsEntityList = alarmsRepository.findAll();
        List<EventsEntity> eventsEntityList = eventsRepository.findAll();
        return ResponseEntity.ok(new AlarmsResponseDTO(alarmsEntityList, eventsEntityList));
    }

    @Override
    public ResponseEntity<List<EventsEntity>> getEventsList() {
        List<EventsEntity> eventsEntityList = eventsRepository.findAll();
        return new ResponseEntity<>(eventsEntityList, HttpStatus.OK);
    }

    @Override
    public ResponseEntity<List<AlarmEventEntity>> getAlamEvent() {
        List<AlarmEventEntity> alarmEventEntityList = (List<AlarmEventEntity>) alarmEventRepository.findAll();
        return new ResponseEntity<>(alarmEventEntityList, HttpStatus.OK);
    }

    @Override
    public ResponseEntity<Object> deleteAlarm(AlarmRequestDTO alarmRequestDTO) {
        if (alarmRequestDTO.getName() != null) {
            Optional<AlarmEventEntity> alarmEventEntityOptional = alarmEventRepository.findByDeviceIdAndName(alarmRequestDTO.getDeviceId(), alarmRequestDTO.getName());
            alarmEventRepository.delete(alarmEventEntityOptional.get());
        }
        List<AlarmEventEntity> alarmEventEntityList = alarmEventRepository.findByDeviceId(alarmRequestDTO.getDeviceId());
        alarmEventRepository.deleteAll(alarmEventEntityList);
        return ResponseEntity.ok(new BaseResponseDTO("Alarm Deleted Successfully", 200));
    }
}
