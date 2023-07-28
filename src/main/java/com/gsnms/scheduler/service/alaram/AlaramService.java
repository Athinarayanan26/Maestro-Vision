package com.gsnms.scheduler.service.alaram;

import com.gsnms.scheduler.dto.SonicThermalDTO;

public interface AlaramService {

    void captureAlaram(String deviceId, SonicThermalDTO sonicThermalDTO, String property);
}
