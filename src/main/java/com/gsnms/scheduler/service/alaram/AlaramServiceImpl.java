package com.gsnms.scheduler.service.alaram;

import com.gsnms.scheduler.dto.AlaramDTO;
import com.gsnms.scheduler.dto.SonicThermalDTO;
import com.gsnms.scheduler.entity.AlaramEventEntity;
import com.gsnms.scheduler.repository.AlaramEventRepository;
import com.gsnms.scheduler.utils.Constants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Optional;


@Service
public class AlaramServiceImpl implements AlaramService {

    @Autowired
    private AlaramEventRepository alaramEventRepository;


    @Override
    public void captureAlaram(String deviceId,SonicThermalDTO sonicThermalDTO ) {
        Optional<AlaramEventEntity> alarmEventEntityOptional = alaramEventRepository.findByDeviceId(deviceId);
        AlaramEventEntity alarmEventEntity = null;
        if(alarmEventEntityOptional.isEmpty() && sonicThermalDTO.getWarningStatus().equalsIgnoreCase("true")){
            alarmEventEntity = new AlaramEventEntity();
            alarmEventEntity.setDeviceId(deviceId);
            alarmEventEntity.setName(sonicThermalDTO.getName());
            alarmEventEntity.setCaptureAlarams(AlaramDTO.getList(sonicThermalDTO,"on","Warning"));
        } else{
            alarmEventEntity  = alarmEventEntityOptional.get();
            if(sonicThermalDTO.getWarningStatus().equalsIgnoreCase("false")) {
                AlaramDTO alaramDTO = new AlaramDTO();
                alaramDTO.setCurrentStatus("off");
                alaramDTO.setSeverity("Normal");
                alaramDTO.setAlaramDesc(Constants.THERMAL_DESC_NORMAL);
                alaramDTO.setValue(sonicThermalDTO.getTemperature());
                alaramDTO.setLastEvent(Instant.now());
                alarmEventEntity.setCaptureAlarams(alaramDTO);
            }else {
                alarmEventEntity.setCaptureAlarams(AlaramDTO.getList(sonicThermalDTO,"on", "Warning"));
            }
        }
        alaramEventRepository.save(alarmEventEntity);
    }
}
