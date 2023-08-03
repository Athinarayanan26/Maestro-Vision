package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ISISInstanceDTO {

    private String deviceId;

    private String vrfName;

    private String instance;

}
