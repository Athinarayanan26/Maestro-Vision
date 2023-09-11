package com.gsnms.server.service.alarms;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.*;
import com.gsnms.server.repository.*;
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
import java.util.ArrayList;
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

    @Autowired
    private UserAlertRepository userAlertRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(AlarmsServiceImpl.class);

    @Override
    public ResponseEntity<AlarmsResponseDTO> getAlarmsList(PaginationDTO paginationDTO) {
        List<AlarmsEntity> alarmsEntityList = new ArrayList<>();
        List<AllEventsEntity> allEventsEntityList = new ArrayList<>();
        if (paginationDTO.getPageNo() != null && paginationDTO.getPageSize() != null) {
            Sort sortBy = null;
            String sortField = paginationDTO.getSortBy() != null ? paginationDTO.getSortBy() : "sourceIp";
            if (paginationDTO.getSortOrder() != null) {
                if (paginationDTO.getSortOrder().equals("ASC")) {
                    sortBy = paginationDTO.getSortBy().equals(sortField) ? Sort.by(paginationDTO.getSortBy()).ascending() : Sort.by(paginationDTO.getSortBy()).ascending();
                } else if (paginationDTO.getSortOrder().equals("DESC")) {
                    sortBy = paginationDTO.getSortBy().equals(sortField) ? Sort.by(paginationDTO.getSortBy()).descending() : Sort.by(paginationDTO.getSortBy()).descending();
                }
            } else
                sortBy = Sort.by(sortField).ascending();
            Pageable paging = PageRequest.of(paginationDTO.getPageNo() - 1, paginationDTO.getPageSize(), sortBy);

            if (paginationDTO.getSearchBy() != null) {
                alarmsEntityList = alarmsRepository.findBySourceIpAndSourceContainingOrMessageContaining(paginationDTO.getDeviceId(), paginationDTO.getSearchBy(), paginationDTO.getSearchBy(), paging);
                allEventsEntityList = eventsRepository.findBySourceIpAndSourceContainingOrMessageContaining(paginationDTO.getDeviceId(), paginationDTO.getSearchBy(), paginationDTO.getSearchBy(), paging);
            } else {
                alarmsEntityList = alarmsRepository.findBySourceIp(paginationDTO.getDeviceId(), paging);
                allEventsEntityList = eventsRepository.findBySourceIp(paginationDTO.getDeviceId(), paging);
            }
        } else {
            alarmsEntityList = alarmsRepository.findBySourceIp(paginationDTO.getDeviceId());
            allEventsEntityList = eventsRepository.findBySourceIp(paginationDTO.getDeviceId());
        }
        return ResponseEntity.ok(new AlarmsResponseDTO(alarmsEntityList, allEventsEntityList, alarmsEntityList.size() + allEventsEntityList.size()));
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
            List<AlarmEventEntity> alarmEventEntityList = alarmEventRepository.findByDeviceIdContainingOrNameContainingIgnoreCase(alarmRequestDTO.getKeyword(), alarmRequestDTO.getKeyword());
            long currentStatus = alarmEventEntityList.stream()
                    .filter(alarmEventEntity -> alarmEventEntity.getCurrentStatus().equalsIgnoreCase("on"))
                    .count();
            return ResponseEntity.ok(new AlarmEventResDTO(AlarmEventsDTO.getAlarmList(alarmEventEntityList), currentStatus, (long) alarmEventEntityList.size()));
        } else if (alarmRequestDTO.getIsLatest() != null && alarmRequestDTO.getIsLatest()) {
            PageRequest pageRequest = PageRequest.of(0, 5, Sort.by(Sort.Order.desc("firstEvent")));
            return ResponseEntity.ok(new AlarmEventResDTO(AlarmEventsDTO.getAlarmList(alarmEventRepository.findAll(pageRequest).getContent()), alarmEventEntities, totalCount));
        } else if (alarmRequestDTO.getDeviceId() != null) {
            List<AlarmEventEntity> alarmEventEntityList = alarmEventRepository.findByDeviceId(alarmRequestDTO.getDeviceId());
            long currentStatus = alarmEventEntityList.stream()
                    .filter(alarmEventEntity -> alarmEventEntity.getCurrentStatus().equalsIgnoreCase("on"))
                    .count();
            return ResponseEntity.ok(new AlarmEventResDTO(AlarmEventsDTO.getAlarmList(alarmEventEntityList), currentStatus, (long) alarmEventEntityList.size()));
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
        if (alertNotificationDTO.getTeamsUrl() != null) {
            alertNotificationEntity.setTeamsUrl(alertNotificationDTO.getTeamsUrl());
        }
        if (alertNotificationDTO.getSlackUrl() != null) {
            alertNotificationEntity.setSlackUrl(alertNotificationDTO.getSlackUrl());
        }
        alertNotificationEntity.setCreatedDate(Instant.now());
        alertNotificationRepository.save(alertNotificationEntity);
        return ResponseEntity.ok(new BaseResponseDTO("Alert Notification Successfully Created", 200));
    }

    @Override
    public ResponseEntity<Object> getAlertNotification() {
        List<AlertNotificationEntity> alertNotificationEntity = (List<AlertNotificationEntity>) alertNotificationRepository.findAll();
        return ResponseEntity.ok(alertNotificationEntity);
    }

    @Override
    public ResponseEntity<Object> saveAlertNotification(UserAlertDTO userAlertDTO) {
        UserAlertEntity userAlertEntity = new UserAlertEntity();
        Optional<UserAlertEntity> userAlertEntityOptional = userAlertRepository.findByDeviceIdAndSeverity(userAlertDTO.getDeviceId(), userAlertDTO.getSeverity());
        if (userAlertEntityOptional.isPresent()) {
            userAlertEntity = userAlertEntityOptional.get();
            userAlertEntity.setUpdatedDate(Instant.now());
        }
        userAlertEntity.setDeviceId(userAlertDTO.getDeviceId());
        userAlertEntity.setValue(userAlertDTO.getValue());
        userAlertEntity.setSeverity(userAlertDTO.getSeverity());
        userAlertEntity.setCreatedDate(Instant.now());
        userAlertRepository.save(userAlertEntity);
        return ResponseEntity.ok(new BaseResponseDTO("Alert Values Successfully Created", 200));
    }

    @Override
    public ResponseEntity<Object> getUserAlertNotification(UserAlertDTO userAlertDTO) {
        List<UserAlertEntity> userAlertEntityList = userAlertRepository.findByDeviceId(userAlertDTO.getDeviceId());
        return ResponseEntity.ok(UserAlertDTO.getUserAlert(userAlertEntityList));
    }

    @Override
    public ResponseEntity<Object> deleteUserAlertNotification(UserAlertDTO userAlertDTO) {
        if (userAlertDTO.getSeverity() != null) {
            Optional<UserAlertEntity> userAlertEntityOptional = userAlertRepository.findByDeviceIdAndSeverity(userAlertDTO.getDeviceId(), userAlertDTO.getSeverity());
            userAlertEntityOptional.ifPresent(userAlertEntity -> userAlertRepository.delete(userAlertEntity));
            return ResponseEntity.ok(new BaseResponseDTO("Deleted Successfully", 200));
        }
        List<UserAlertEntity> userAlertEntityList = userAlertRepository.findByDeviceId(userAlertDTO.getDeviceId());
        userAlertRepository.deleteAll(userAlertEntityList);
        return ResponseEntity.ok(new BaseResponseDTO("Deleted Successfully", 200));
    }
}
