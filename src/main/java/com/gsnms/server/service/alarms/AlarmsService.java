package com.gsnms.server.service.alarms;

import com.gsnms.server.dto.AlarmRequestDTO;
import com.gsnms.server.dto.AlarmsResponseDTO;
import com.gsnms.server.dto.AlertNotificationDTO;
import com.gsnms.server.dto.UserAlertDTO;
import com.gsnms.server.entity.AllEventsEntity;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;

public interface AlarmsService {

    ResponseEntity<AlarmsResponseDTO> getAlarmsList(String deviceId);

    ResponseEntity<List<AllEventsEntity>> getEventsList();

    ResponseEntity<Object> getAlamEvent(AlarmRequestDTO alarmRequestDTO) throws IOException;

    ResponseEntity<Object> deleteAlarm(AlarmRequestDTO alarmRequestDTO);

    ResponseEntity<Object> deleteAllAlarms();

    ResponseEntity<Object> saveAlertNotificationForTeams(AlertNotificationDTO alertNotificationDTO);

    ResponseEntity<Object> getAlertNotification();

    ResponseEntity<Object> saveAlertNotification(UserAlertDTO userAlertDTO);

    ResponseEntity<Object> getUserAlertNotification(UserAlertDTO userAlertDTO);

    ResponseEntity<Object> deleteUserAlertNotification(UserAlertDTO userAlertDTO);
}
