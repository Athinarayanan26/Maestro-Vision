package com.gsnms.server.utils;

import com.gsnms.server.entity.EventLogsEntity;
import com.gsnms.server.enums.EventType;
import com.gsnms.server.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class EventLogger {

    @Autowired
    private EventRepository eventRepository;

    public void logEvent(String deviceId,
                         EventType eventType,
                         String requestPayload,
                         String url,
                         int status,
                         String user,
                         String description) {

        EventLogsEntity event = new EventLogsEntity();
        event.setDeviceId(deviceId);
        event.setEventType(eventType.name());
        event.setPayload(requestPayload);
        event.setDescription(description);
        event.setUrl(url);
        event.setStatus(status);
        event.setEventTime(LocalDateTime.now());
        event.setUser(user);

        eventRepository.save(event);
    }
}
