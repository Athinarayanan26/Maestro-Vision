package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemInfoResponseDTO {

    private Object thermalSensorList;

    private Object fanList;

    private Object sysInfo;

    private Object piuList;

    private Object psuList;

    private Object transceiverList;
}
