package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemInfoResponseDTO {

    private String softwareVersion;

    private String upTime;

    private List<Object> thermalSensorList;

    private List<Object> fanList;

    private Object sysInfo;

    private List<Object> piuList;

    private List<Object> psuList;

    private List<Object> transceiverList;
}
