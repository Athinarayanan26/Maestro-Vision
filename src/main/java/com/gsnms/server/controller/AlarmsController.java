package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.AlertNotificationEntity;
import com.gsnms.server.entity.AllEventsEntity;
import com.gsnms.server.service.alarms.AlarmsService;
import net.juniper.netconf.Device;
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

    @PostMapping("/alarms")
    public ResponseEntity<AlarmsResponseDTO> getAlarmsList(@RequestBody PaginationDTO paginationDTO) {
        return alarmsService.getAlarmsList(paginationDTO.getDeviceId());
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
    public ResponseEntity<Object> saveAlertNotificationForTeams(@RequestBody AlertNotificationDTO alertNotificationDTO) {
        return alarmsService.saveAlertNotificationForTeams(alertNotificationDTO);
    }

    @GetMapping("/alert")
    public ResponseEntity<Object> getAlertNotification() {
        return alarmsService.getAlertNotification();
    }

    @PostMapping("/alert/notify")
    public ResponseEntity<Object> saveAlertNotification(@RequestBody UserAlertDTO userAlertDTO) {
        return alarmsService.saveAlertNotification(userAlertDTO);
    }

    @GetMapping("/alert/notify")
    public ResponseEntity<Object> getUserAlertNotification(@RequestBody UserAlertDTO userAlertDTO) {
        return alarmsService.getUserAlertNotification(userAlertDTO);
    }

    @DeleteMapping("/alert/notify")
    public ResponseEntity<Object> deleteUserAlertNotification(@RequestBody UserAlertDTO userAlertDTO) {
        return alarmsService.deleteUserAlertNotification(userAlertDTO);
    }
}
