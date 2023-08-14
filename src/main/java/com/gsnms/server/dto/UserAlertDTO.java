package com.gsnms.server.dto;

import com.gsnms.server.entity.UserAlertEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserAlertDTO {

    private String deviceId;

    private String value;

    private String severity;

    private String createdDate;


    public static List<UserAlertDTO> getUserAlert(List<UserAlertEntity> userAlertEntityList){
        List<UserAlertDTO> userAlertDTOList = new ArrayList<>();
        userAlertEntityList.forEach(userAlertEntity-> {
            UserAlertDTO userAlertDTO = new UserAlertDTO();
            userAlertDTO.setDeviceId(userAlertEntity.getDeviceId());
            userAlertDTO.setValue(userAlertEntity.getValue());
            userAlertDTO.setSeverity(userAlertEntity.getSeverity());
            userAlertDTO.setCreatedDate(userAlertEntity.getCreatedDate().toString());
            userAlertDTOList.add(userAlertDTO);
        });
        return userAlertDTOList;
    }
}
