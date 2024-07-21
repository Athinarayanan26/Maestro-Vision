package com.gsnms.scheduler.service.alaram;

import com.gsnms.scheduler.entity.AlarmEventEntity;
import com.gsnms.scheduler.entity.UserAlertEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvanceAlarmEventEntity;
import com.gsnms.scheduler.repository.AdvanceAlarmEventRepository;
import com.gsnms.scheduler.repository.UserAlertRepository;
import lombok.SneakyThrows;
import org.apache.http.HttpEntity;
import org.apache.http.client.methods.CloseableHttpResponse;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.ContentType;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClients;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;

import java.io.IOException;
import java.time.Instant;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

public class AdvanceAlarmServiceImpl implements AdvanceAlarmService{

    @Autowired
    private UserAlertRepository userAlertRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(AdvanceAlarmServiceImpl.class);


    @Autowired
    private AdvanceAlarmEventRepository advanceAlarmRepository;
    @Override
    @Async
    @SneakyThrows
    public void captureAlarmEventForWarning(String deviceId, String name, String alaramdesc, String value) {
        Optional<AdvanceAlarmEventEntity> advanceAlarmEventEntityOptional = advanceAlarmRepository.findByDeviceIdAndName(deviceId, name);
        AdvanceAlarmEventEntity alarmEventEntity;
        String message;
        if (advanceAlarmEventEntityOptional.isEmpty()) {
            alarmEventEntity = new AdvanceAlarmEventEntity();
            alarmEventEntity.setDeviceId(deviceId);
            alarmEventEntity.setName(name);
            alarmEventEntity.setFirstEvent(Instant.now());
            alarmEventEntity.setLastEvent(Instant.now());
            alarmEventEntity.setCurrentStatus("on");
            alarmEventEntity.setSeverity("Warning");
            alarmEventEntity.setAlaramDesc(alaramdesc);
            alarmEventEntity.setValue(value);
            message = "<b>Device IP: </b>"+deviceId+"<b> Component: </b>"+name+"<b> Status:</b> on <b>Severity:</b> Warning <b>FirstEvent:</b> "+Instant.now()+" <b>LastEvent: </b>"+Instant.now()+"<b> Description: </b>"+alaramdesc+"<b> value:</b> "+value;
            AlertNotificationForTeamsAndSlack(deviceId, message);
        } else {
            alarmEventEntity = advanceAlarmEventEntityOptional.get();
            alarmEventEntity.setName(name);
            alarmEventEntity.setValue(value);
            alarmEventEntity.setLastEvent(Instant.now());
            Optional<AdvanceAlarmEventEntity> alarmEvent = advanceAlarmRepository.findByDeviceIdAndNameAndCurrentStatus(deviceId, name, "off");
            if (!alarmEvent.isEmpty()) {
                alarmEventEntity = alarmEvent.get();
                alarmEventEntity.setFirstEvent(Instant.now());
                alarmEventEntity.setLastEvent(Instant.now());
                alarmEventEntity.setCurrentStatus("on");
                alarmEventEntity.setSeverity("Warning");
                alarmEventEntity.setAlaramDesc(alaramdesc);
                alarmEventEntity.setValue(value);
                message = "<b>Device IP: </b>"+deviceId+"<b> Component: </b>"+name+"<b> Status:</b> on <b>Severity:</b> Warning <b>FirstEvent</b>: "+Instant.now()+"<b> LastEvent: </b>"+Instant.now()+"<b> Description: </b>"+alaramdesc+"<b> value:</b> "+value;;
                AlertNotificationForTeamsAndSlack(deviceId, message);
            }
        }
        advanceAlarmRepository.save(alarmEventEntity);

    }

    @Override
    @Async
    @SneakyThrows
    public void captureAlarmForNormal(String deviceId, String name, String alaramdesc, String value) {
        Optional<AdvanceAlarmEventEntity> alarmEventEntityOptional = advanceAlarmRepository.findByDeviceIdAndName(deviceId, name);
        AdvanceAlarmEventEntity alarmEventEntity;
        if (!alarmEventEntityOptional.isEmpty()) {
            alarmEventEntity = alarmEventEntityOptional.get();
            alarmEventEntity.setName(name);
            alarmEventEntity.setLastEvent(Instant.now());
            alarmEventEntity.setCurrentStatus("off");
            alarmEventEntity.setSeverity("Normal");
            alarmEventEntity.setAlaramDesc(alaramdesc);
            alarmEventEntity.setValue(value);
            String message = "<b>Device IP: </b>"+deviceId+" Component: "+name+" Status: off Severity: Normal"+" FirstEvent: "+alarmEventEntity.getFirstEvent()+" LastEvent: "+Instant.now()+" Description: "+alaramdesc+"<b> value:</b> "+value;;
            AlertNotificationForTeamsAndSlack(deviceId, message);
            advanceAlarmRepository.save(alarmEventEntity);
        }
    }

    private void AlertNotificationForTeamsAndSlack(String deviceId, String result) throws IOException {
        List<String> mediaList = Arrays.asList("teams", "slack");
        List<UserAlertEntity> alertNotificationEntityList = userAlertRepository.findByDeviceIdAndTypeIn(deviceId, mediaList);
        if(!alertNotificationEntityList.isEmpty()) {
            for (UserAlertEntity alertNotificationEntity : alertNotificationEntityList) {
                String webhookUrl = alertNotificationEntity.getValue();

                CloseableHttpClient httpClient = HttpClients.createDefault();
                HttpPost httpPost = new HttpPost(webhookUrl);

                StringEntity stringEntity = new StringEntity("{\"text\": \"" + result + "\"}",
                        ContentType.APPLICATION_JSON);
                httpPost.setEntity(stringEntity);

                try (CloseableHttpResponse response = httpClient.execute(httpPost)) {
                    HttpEntity entity = response.getEntity();
                    LOGGER.info(entity.getContent().toString());
                }
            }
        }
    }
}
