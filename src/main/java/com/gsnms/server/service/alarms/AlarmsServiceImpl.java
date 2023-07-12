package com.gsnms.server.service.alarms;

import com.gsnms.server.entity.AlarmsEntity;
import com.gsnms.server.repository.AlarmsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlarmsServiceImpl implements AlarmsService {

    @Autowired
    private AlarmsRepository alarmsRepository;

    @Override
    public ResponseEntity<List<AlarmsEntity>> getAlarmsList() {
        List<AlarmsEntity> alarmsEntityList = alarmsRepository.findAll();
        return new ResponseEntity<>(alarmsEntityList, HttpStatus.OK);
    }
}
