package com.gsnms.server.service.alarms;

import com.gsnms.server.entity.AlarmsEntity;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface AlarmsService {

    ResponseEntity<List<AlarmsEntity>> getAlarmsList();
}
