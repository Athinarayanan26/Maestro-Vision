package com.gsnms.scheduler.service.alaram;


public interface AdvanceAlarmService {
    void captureAlarmEventForWarning(String deviceId, String name, String alaramdesc, String value);

    void captureAlarmForNormal(String deviceId, String name, String alaramdesc, String value);
}
