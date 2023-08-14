package com.gsnms.server.service.alarms;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.AlarmEventEntity;
import com.gsnms.server.entity.AlarmsEntity;
import com.gsnms.server.entity.AlertNotificationEntity;
import com.gsnms.server.entity.AllEventsEntity;
import com.gsnms.server.repository.AlarmEventRepository;
import com.gsnms.server.repository.AlarmsRepository;
import com.gsnms.server.repository.AlertNotificationRepository;
import com.gsnms.server.repository.EventsRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.stereotype.Service;

import java.time.Instant;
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

    @Autowired
    private AlertNotificationRepository alertNotificationRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(AlarmsServiceImpl.class);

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
        Long totalCount = alarmEventRepository.count();
        Long alarmEventEntities = alarmEventRepository.countByCurrentStatus("on");
        if (alarmRequestDTO.getKeyword() != null) {
            List<AlarmEventEntity> alarmEventEntityList = alarmEventRepository.findByDeviceIdContainingOrNameContaining(alarmRequestDTO.getKeyword(), alarmRequestDTO.getKeyword());
            long currentStatus = alarmEventEntityList.stream()
                    .filter(alarmEventEntity -> alarmEventEntity.getCurrentStatus().equalsIgnoreCase("on"))
                    .count();
            return ResponseEntity.ok(new AlarmEventResDTO(AlarmEventsDTO.getAlarmList(alarmEventEntityList), currentStatus, (long) alarmEventEntityList.size()));
        } else if (alarmRequestDTO.getDeviceId() != null) {
            List<AlarmEventEntity> alarmEventEntityList = alarmEventRepository.findByDeviceId(alarmRequestDTO.getDeviceId());
            long currentStatus = alarmEventEntityList.stream()
                    .filter(alarmEventEntity -> alarmEventEntity.getCurrentStatus().equalsIgnoreCase("on"))
                    .count();
            return ResponseEntity.ok(new AlarmEventResDTO(AlarmEventsDTO.getAlarmList(alarmEventEntityList), currentStatus, (long) alarmEventEntityList.size()));
        } else if (alarmRequestDTO.getIsLatest() != null && alarmRequestDTO.getIsLatest()) {
            PageRequest pageRequest = PageRequest.of(0, 5, Sort.by(Sort.Order.desc("firstEvent")));
            return ResponseEntity.ok(new AlarmEventResDTO(AlarmEventsDTO.getAlarmList(alarmEventRepository.findAll(pageRequest).getContent()), alarmEventEntities, totalCount));
        } else {
            Pageable paging = PageRequest.of(alarmRequestDTO.getPageNo() - 1, alarmRequestDTO.getPageSize());
            Page<AlarmEventEntity> alarmEventEntityList = alarmEventRepository.findAll(paging);
            return ResponseEntity.ok(new AlarmEventResDTO(AlarmEventsDTO.getAlarmList(alarmEventEntityList.getContent()), alarmEventEntities, totalCount));
        }
    }

    @Override
    public ResponseEntity<Object> deleteAlarm(AlarmRequestDTO alarmRequestDTO) {
        if (alarmRequestDTO.getName() != null) {
            List<AlarmEventEntity> alarmEventEntityOptional = alarmEventRepository.findByDeviceIdAndName(alarmRequestDTO.getDeviceId(), alarmRequestDTO.getName());
            alarmEventRepository.deleteAll(alarmEventEntityOptional);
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

    @Override
    public ResponseEntity<Object> saveAlertNotificationForTeams(AlertNotificationDTO alertNotificationDTO) {
        AlertNotificationEntity alertNotificationEntity = new AlertNotificationEntity();
        Optional<AlertNotificationEntity> alertNotificationEntityOptional = alertNotificationRepository.findById(alertNotificationDTO.getId());
        if (alertNotificationEntityOptional.isPresent()) {
            alertNotificationEntity = alertNotificationEntityOptional.get();
            alertNotificationEntity.setUpdatedDate(Instant.now());
        }
        alertNotificationEntity.setUrl(alertNotificationDTO.getUrl());
        alertNotificationEntity.setCreatedDate(Instant.now());
        alertNotificationRepository.save(alertNotificationEntity);
        return ResponseEntity.ok(new BaseResponseDTO("Alert Notification Successfully Created", 200));
    }

    @Override
    public ResponseEntity<Object> getAlertNotification() {
        List<AlertNotificationEntity> alertNotificationEntity = (List<AlertNotificationEntity>) alertNotificationRepository.findAll();
        return ResponseEntity.ok(alertNotificationEntity);
    }
}
