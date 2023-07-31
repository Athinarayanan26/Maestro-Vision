package com.gsnms.scheduler.dto;

import com.gsnms.scheduler.utils.Constants;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlaramDTO {

    private Instant firstEvent;

    private Instant lastEvent;

    private String severity;

    private String currentStatus;

    private String value;

    private String alaramDesc;


    public static AlaramDTO getList(SonicThermalDTO sonicThermalDTO,String status,String severity) {
        AlaramDTO alaramDTO = new AlaramDTO();
        alaramDTO.setFirstEvent(Instant.now());
        alaramDTO.setCurrentStatus(status);
        alaramDTO.setSeverity(severity);
        alaramDTO.setAlaramDesc(Constants.THERMAL_DESC);
        alaramDTO.setValue(sonicThermalDTO.getTemperature());
        return alaramDTO;
    }
}
