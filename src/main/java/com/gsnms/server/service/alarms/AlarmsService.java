package com.gsnms.server.service.alarms;

import com.gsnms.server.dto.AlarmRequestDTO;
import com.gsnms.server.dto.AlarmsResponseDTO;
import com.gsnms.server.entity.AllEventsEntity;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface AlarmsService {

    ResponseEntity<AlarmsResponseDTO> getAlarmsList();

    ResponseEntity<List<AllEventsEntity>> getEventsList();

    ResponseEntity<Object> getAlamEvent(AlarmRequestDTO alarmRequestDTO);

    ResponseEntity<Object> deleteAlarm(AlarmRequestDTO alarmRequestDTO);

    ResponseEntity<Object> deleteAllAlarms();
}
