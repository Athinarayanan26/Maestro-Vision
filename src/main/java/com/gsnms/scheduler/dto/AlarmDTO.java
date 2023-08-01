package com.gsnms.scheduler.dto;

import com.gsnms.scheduler.utils.Constants;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlarmDTO {

    private Instant firstEvent;

    private Instant lastEvent;

    private String severity;

    private String currentStatus;

    private String value;

    private String alaramDesc;


    public static AlarmDTO getList(String status, String severity, String value, String alaramdesc) {
        AlarmDTO alaramDTO = new AlarmDTO();
        alaramDTO.setFirstEvent(Instant.now());
        alaramDTO.setLastEvent(Instant.now());
        alaramDTO.setCurrentStatus(status);
        alaramDTO.setSeverity(severity);
        alaramDTO.setAlaramDesc(alaramdesc);
        alaramDTO.setValue(value);
        return alaramDTO;
    }

    public static AlarmDTO getList(String severity, String value, String alaramdesc) {
        AlarmDTO alaramDTO = new AlarmDTO();
        alaramDTO.setLastEvent(Instant.now());
        alaramDTO.setCurrentStatus(alaramDTO.getSeverity().equalsIgnoreCase("Normal") ? "off" : "on");
        alaramDTO.setSeverity(severity);
        alaramDTO.setAlaramDesc(alaramdesc);
        alaramDTO.setValue(value);
        return alaramDTO;
    }
}
