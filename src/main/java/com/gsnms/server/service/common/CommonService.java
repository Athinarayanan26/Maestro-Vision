package com.gsnms.server.service.common;

public interface CommonService {

    void captureAlarm(String username, String loginAlarmDesc, String loginAlarmType, String deviceId, String result, String status , String details);

    void captureAlarm(String username, String loginAlarmDesc, String loginAlarmType, String deviceId, String result, String status, String state , String details);

}
