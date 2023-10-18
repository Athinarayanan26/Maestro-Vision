package com.gsnms.server.service.alarms;

import com.google.common.collect.Lists;
import com.gsnms.server.dto.*;
import com.gsnms.server.entity.*;
import com.gsnms.server.exception.BadRequestException;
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
    private UserAlertRepository userAlertRepository;

    @Autowired
    private DeviceRepository deviceRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(AlarmsServiceImpl.class);

    @Override
    public ResponseEntity<AlarmsResponseDTO> getAlarmsList(PaginationDTO paginationDTO) {
        Page<AlarmsEntity> alarmsEntityList = null;
        Page<AllEventsEntity> allEventsEntityList = null;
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
        } 
        return ResponseEntity.ok(new AlarmsResponseDTO(Lists.reverse(alarmsEntityList.getContent()), Lists.reverse(allEventsEntityList.getContent()), allEventsEntityList.getTotalElements()));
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
    public ResponseEntity<Object> saveAlertNotificationForDevice(UserAlertDTO userAlertDTO) {
        checkDeviceAvailability(userAlertDTO.getDeviceId());

        try {
            UserAlertEntity userAlertEntity = new UserAlertEntity();
            Optional<UserAlertEntity> userAlertEntityOptional = Optional.empty();
            if (userAlertDTO.getId() != null) {
                userAlertEntityOptional = userAlertRepository.findById(userAlertDTO.getId());
                if (userAlertEntityOptional.isPresent()) {
                    userAlertEntity = userAlertEntityOptional.get();
                    userAlertEntity.setUpdatedDate(Instant.now());
                }
            } else
                userAlertEntity.setCreatedDate(Instant.now());
            if (userAlertDTO.getDeviceId() != null) {
                userAlertEntity.setDeviceId(userAlertDTO.getDeviceId());
            }
            if (userAlertDTO.getType() != null) {
                userAlertEntity.setType(userAlertDTO.getType());
            }
            if (userAlertDTO.getValue() != null) {
                userAlertEntity.setValue(userAlertDTO.getValue());
            }
            userAlertRepository.save(userAlertEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Alert Notification Successfully Created", 200));
        } catch (Exception e) {
            LOGGER.error("Error while saving alert notification for teams", e);
            return ResponseEntity.ok(new BaseResponseDTO("Error while saving alert notification for teams", 500));
        }
    }

    private void checkDeviceAvailability(String deviceId) {
        Optional<DevicesEntity> deviceEntityOptional = deviceRepository.findByDeviceId(deviceId);
        if (!deviceEntityOptional.isPresent()) {
            throw new BadRequestException("Device not found");
        }
    }

    @Override
    public ResponseEntity<Object> getUserAlertNotification(PaginationDTO paginationDTO) {
        checkDeviceAvailability(paginationDTO.getDeviceId());

        try {
            Sort sortBy = null;
            String sortField = paginationDTO.getSortBy() != null ? paginationDTO.getSortBy() : "createdDate";
            if (paginationDTO.getSortOrder() != null) {
                if (paginationDTO.getSortOrder().equals("ASC")) {
                    sortBy = paginationDTO.getSortBy().equals(sortField) ? Sort.by(paginationDTO.getSortBy()).ascending() : Sort.by(paginationDTO.getSortBy()).ascending();
                } else if (paginationDTO.getSortOrder().equals("DESC")) {
                    sortBy = paginationDTO.getSortBy().equals(sortField) ? Sort.by(paginationDTO.getSortBy()).descending() : Sort.by(paginationDTO.getSortBy()).descending();
                }
            } else
                sortBy = Sort.by(sortField).ascending();
            Pageable paging = PageRequest.of(paginationDTO.getPageNo() - 1, paginationDTO.getPageSize(), sortBy);
            Page<UserAlertEntity> userAlertEntityList = userAlertRepository.findByDeviceId(paginationDTO.getDeviceId(), paging);
            List<UserAlertDTO> userAlertDTOList = UserAlertDTO.getUserAlert(userAlertEntityList.getContent());
            return ResponseEntity.ok(new UserAlertResponseDTO(userAlertDTOList, userAlertEntityList.getTotalElements()));
        } catch (Exception e) {
            LOGGER.error("Error while getting alert notification for teams", e);
            return ResponseEntity.ok(new BaseResponseDTO("Error while getting alert notification for teams", 500));
        }
    }

    @Override
    public ResponseEntity<Object> deleteUserAlertNotification(UserAlertDTO userAlertDTO) {
        try {
            if (userAlertDTO.getId() != null) {
                Optional<UserAlertEntity> userAlertEntityOptional = userAlertRepository.findById(userAlertDTO.getId());
                userAlertEntityOptional.ifPresent(userAlertEntity -> userAlertRepository.delete(userAlertEntity));
            } else if (userAlertDTO.getDeviceId() != null) {
                List<UserAlertEntity> userAlertEntityList = userAlertRepository.findByDeviceId(userAlertDTO.getDeviceId());
                userAlertRepository.deleteAll(userAlertEntityList);
            }
        } catch (Exception e) {
            LOGGER.error("Error while deleting alert notification for teams", e);
            return ResponseEntity.ok(new BaseResponseDTO("Error while deleting alert notification for teams", 500));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Deleted Successfully", 200));
    }
}
