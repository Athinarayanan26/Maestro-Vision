package com.gsnms.server.controller;

import com.gsnms.server.dto.AlarmRequestDTO;
import com.gsnms.server.dto.AlarmsResponseDTO;
import com.gsnms.server.entity.AlarmEventEntity;
import com.gsnms.server.entity.EventsEntity;
import com.gsnms.server.service.alarms.AlarmsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class AlarmsController {

    @Autowired
    private AlarmsService alarmsService;

    @GetMapping("/alarms")
    public ResponseEntity<AlarmsResponseDTO> getAlarmsList() {
        return alarmsService.getAlarmsList();
    }

    @GetMapping("/events")
    public ResponseEntity<List<EventsEntity>> getEventsList() {
        return alarmsService.getEventsList();
    }


    @PostMapping("/alarm/events")
    public ResponseEntity<Object> getAlamEvent(@RequestBody AlarmRequestDTO alarmRequestDTO) {
        return alarmsService.getAlamEvent(alarmRequestDTO);
    }

    @DeleteMapping("/alarm/events")
    public ResponseEntity<Object> deleteAlarmEvent(@RequestBody AlarmRequestDTO alarmRequestDTO){
        return alarmsService.deleteAlarm(alarmRequestDTO);
    }

    @DeleteMapping("/alarms")
    public ResponseEntity<Object> deleteAllAlarms() {
        return alarmsService.deleteAllAlarms();
    }

}
