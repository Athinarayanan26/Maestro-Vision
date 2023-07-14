package com.gsnms.server.service.alarms;

import com.gsnms.server.dto.AlarmsResponseDTO;
import com.gsnms.server.entity.AlarmsEntity;
import com.gsnms.server.entity.EventsEntity;
import com.gsnms.server.repository.AlarmsRepository;
import com.gsnms.server.repository.EventsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlarmsServiceImpl implements AlarmsService {

    @Autowired
    private AlarmsRepository alarmsRepository;

    @Autowired
    private EventsRepository eventsRepository;

    @Override
    public ResponseEntity<AlarmsResponseDTO> getAlarmsList() {
        List<AlarmsEntity> alarmsEntityList = alarmsRepository.findAll();
        List<EventsEntity> eventsEntityList = eventsRepository.findAll();
        return ResponseEntity.ok(new AlarmsResponseDTO(alarmsEntityList, eventsEntityList));
    }

    @Override
    public ResponseEntity<List<EventsEntity>> getEventsList() {
        List<EventsEntity> eventsEntityList = eventsRepository.findAll();
        return new ResponseEntity<>(eventsEntityList, HttpStatus.OK);
    }
}
