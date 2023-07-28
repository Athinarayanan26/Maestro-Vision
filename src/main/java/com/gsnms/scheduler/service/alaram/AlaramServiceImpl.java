package com.gsnms.scheduler.service.alaram;

import com.gsnms.scheduler.dto.AlaramDTO;
import com.gsnms.scheduler.dto.SonicThermalDTO;
import com.gsnms.scheduler.entity.AlaramEventEntity;
import org.springframework.stereotype.Service;


@Service
public class AlaramServiceImpl implements AlaramService {


    @Override
    public void captureAlaram(String deviceId, SonicThermalDTO sonicThermalDTO, String property) {
        AlaramEventEntity alaramEventEntity = new AlaramEventEntity();
        alaramEventEntity.setDeviceId(deviceId);
       // alaramEventEntity.setCaptureAlarams(property,AlaramDTO.getAlaramList(sonicThermalDTO));

    }
}
