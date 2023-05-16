package com.gsnms.server.service.common;

public interface CommonService {

    void captureAlarm(String username, String loginAlarmDesc, String loginAlarmType, String deviceId);
}
