package com.gsnms.server.dto;

import com.gsnms.server.entity.UserAlertEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserAlertDTO {

    private String deviceId;

    private String value;

    private String severity;

    private String createdDate;


    public static UserAlertDTO getUserAlert(UserAlertEntity userAlertEntity){
        UserAlertDTO userAlertDTO = new UserAlertDTO();
        userAlertDTO.setDeviceId(userAlertDTO.getDeviceId());
        userAlertDTO.setValue(userAlertDTO.getValue());
        userAlertDTO.setSeverity(userAlertDTO.getSeverity());
        userAlertDTO.setCreatedDate(userAlertDTO.getCreatedDate());
        return userAlertDTO;
    }
}
