package com.gsnms.server.service.alarms;

import com.gsnms.server.dto.AlarmsResponseDTO;
import com.gsnms.server.entity.AlarmsEntity;
import com.gsnms.server.entity.EventsEntity;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface AlarmsService {

    ResponseEntity<AlarmsResponseDTO> getAlarmsList();

    ResponseEntity<List<EventsEntity>> getEventsList();


}
