package com.gsnms.server.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LldpStateEntity {
    private String systemDescription;
    private String portIdType;
    private String systemName;
    private String portDescription;
    private String portId;
    private String chassisIdType;
    private String chassisId;
    private String age;
    private String managementAddress;
    private String version;
    private String systemModel;
}




