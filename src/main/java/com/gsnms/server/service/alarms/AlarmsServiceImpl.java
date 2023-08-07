package com.gsnms.server.service.alarms;

import com.gsnms.server.dto.AlarmRequestDTO;
import com.gsnms.server.dto.AlarmsResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.entity.AlarmEventEntity;
import com.gsnms.server.entity.AlarmsEntity;
import com.gsnms.server.entity.AllEventsEntity;
import com.gsnms.server.repository.AlarmEventRepository;
import com.gsnms.server.repository.AlarmsRepository;
import com.gsnms.server.repository.EventsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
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
        List<AllEventsEntity> allEventsEntityList = eventsRepository.findAll();
        return ResponseEntity.ok(new AlarmsResponseDTO(alarmsEntityList, allEventsEntityList));
    }

    @Override
    public ResponseEntity<List<AllEventsEntity>> getEventsList() {
        List<AllEventsEntity> allEventsEntityList = eventsRepository.findAll();
        return new ResponseEntity<>(allEventsEntityList, HttpStatus.OK);
    }

    @Override
    public ResponseEntity<Object> getAlamEvent(AlarmRequestDTO alarmRequestDTO) {
        List<AlarmEventEntity> alarmEventEntityList;
        if (alarmRequestDTO.getDeviceId() != null) {
            alarmEventEntityList = alarmEventRepository.findByDeviceId(alarmRequestDTO.getDeviceId());
        } else if (alarmRequestDTO.getName() != null) {
            alarmEventEntityList = alarmEventRepository.findByName(alarmRequestDTO.getName());
        } else {
            Pageable paging = PageRequest.of(alarmRequestDTO.getPageNo() - 1, alarmRequestDTO.getPageSize());
            Page<AlarmEventEntity> page = alarmEventRepository.findAll(paging);
            alarmEventEntityList = page.getContent();
        }
        return ResponseEntity.ok(alarmEventEntityList);
    }

    @Override
    public ResponseEntity<Object> deleteAlarm(AlarmRequestDTO alarmRequestDTO) {
        if (alarmRequestDTO.getName() != null) {
            Optional<AlarmEventEntity> alarmEventEntityOptional = alarmEventRepository.findByDeviceIdAndName(alarmRequestDTO.getDeviceId(), alarmRequestDTO.getName());
            alarmEventRepository.delete(alarmEventEntityOptional.get());
            return ResponseEntity.ok(new BaseResponseDTO("Alarm Deleted Successfully", 200));
        }
        List<AlarmEventEntity> alarmEventEntityList = alarmEventRepository.findByDeviceId(alarmRequestDTO.getDeviceId());
        alarmEventRepository.deleteAll(alarmEventEntityList);
        return ResponseEntity.ok(new BaseResponseDTO("Alarm Deleted Successfully", 200));
    }

    @Override
    public ResponseEntity<Object> deleteAllAlarms() {
        List<AlarmEventEntity> alarmEventEntityList = (List<AlarmEventEntity>) alarmEventRepository.findAll();
        alarmEventRepository.deleteAll(alarmEventEntityList);
        return ResponseEntity.ok(new BaseResponseDTO("Alarms Deleted Successfully", 200));
    }
}
