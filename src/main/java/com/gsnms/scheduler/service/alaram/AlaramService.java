package com.gsnms.scheduler.service.alaram;

import com.gsnms.scheduler.dto.SonicThermalDTO;

import java.util.List;

public interface AlaramService {

    void captureAlaram(String deviceId, SonicThermalDTO sonicThermalDTO);
}
