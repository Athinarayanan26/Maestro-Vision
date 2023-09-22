package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.AllEventsEntity;
import com.gsnms.server.service.alarms.AlarmsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class AlarmsController {

    @Autowired
    private AlarmsService alarmsService;

    @PostMapping("/logs")
    public ResponseEntity<AlarmsResponseDTO> getAlarmsList(@RequestBody PaginationDTO paginationDTO) {
        return alarmsService.getAlarmsList(paginationDTO);
    }

    @GetMapping("/events")
    public ResponseEntity<List<AllEventsEntity>> getEventsList() {
        return alarmsService.getEventsList();
    }


    @PostMapping("/alarm/events")
    public ResponseEntity<Object> getAlamEvent(@RequestBody AlarmRequestDTO alarmRequestDTO) throws IOException {
        return alarmsService.getAlamEvent(alarmRequestDTO);
    }

    @DeleteMapping("/alarm/events")
    public ResponseEntity<Object> deleteAlarmEvent(@RequestBody AlarmRequestDTO alarmRequestDTO) {
        return alarmsService.deleteAlarm(alarmRequestDTO);
    }

    @DeleteMapping("/alarms")
    public ResponseEntity<Object> deleteAllAlarms() {
        return alarmsService.deleteAllAlarms();
    }

    @PostMapping("/alert")
    public ResponseEntity<Object> saveAlertNotificationForDevice(@RequestBody UserAlertDTO userAlertDTO) {
        return alarmsService.saveAlertNotificationForDevice(userAlertDTO);
    }

    @PostMapping("/alert-list")
    public ResponseEntity<Object> getUserAlertNotification(@RequestBody PaginationDTO paginationDTO) {
        return alarmsService.getUserAlertNotification(paginationDTO);
    }

    @DeleteMapping("/alert")
    public ResponseEntity<Object> deleteUserAlertNotification(@RequestBody UserAlertDTO userAlertDTO) {
        return alarmsService.deleteUserAlertNotification(userAlertDTO);
    }
}
