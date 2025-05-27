package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.EventLogsEntity;
import com.gsnms.server.repository.EventRepository;
import com.gsnms.server.service.alarms.AlarmsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.awt.print.Pageable;
import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class AlarmsController {

    @Autowired
    private AlarmsService alarmsService;

    @Autowired
    private EventRepository eventLogsRepository;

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


    // GET all logs with pagination
    @GetMapping("/event/logs")
    public ResponseEntity<?> getAllEventLogs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {

        try {
            // Calculate offset
            int offset = page * size;

            // Get paginated results
            List<EventLogsEntity> logs = eventLogsRepository.findAllPaginated(offset, size);

            // Get total count
            long totalElements = eventLogsRepository.countAllLogs();

            // Calculate total pages
            int totalPages = (int) Math.ceil((double) totalElements / size);

            // Create response
            Map<String, Object> response = new HashMap<>();
            response.put("logs", logs);
            response.put("totalPages", totalPages);
            response.put("totalElements", totalElements);
            response.put("currentPage", page);
            response.put("pageSize", size);
            response.put("hasNext", page < totalPages - 1);
            response.put("hasPrevious", page > 0);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Error: Failed to fetch logs"));
        }
    }

    // DELETE all logs
    @DeleteMapping("/event/logs")
    public ResponseEntity<?> deleteAllEventLogs() {
        try {
            eventLogsRepository.deleteAllLogs();
            return ResponseEntity.ok(new MessageResponse("All event logs deleted successfully"));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Error: Failed to delete logs"));
        }
    }
}
