package com.gsnms.server.service.alarms;

import com.gsnms.server.dto.*;
import org.springframework.http.ResponseEntity;

import java.io.IOException;

public interface AlarmsService {

    ResponseEntity<Object> getAlamEvent(AlarmRequestDTO alarmRequestDTO) throws IOException;

    ResponseEntity<Object> deleteAlarm(AlarmRequestDTO alarmRequestDTO);

    ResponseEntity<Object> deleteAllAlarms();

    ResponseEntity<Object> saveAlertNotificationForDevice(UserAlertDTO alertNotificationDTO);

    ResponseEntity<Object> getUserAlertNotification(PaginationDTO userAlertDTO);

    ResponseEntity<Object> deleteUserAlertNotification(UserAlertDTO userAlertDTO);
}
