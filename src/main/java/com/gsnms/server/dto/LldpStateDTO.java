package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class LldpStateDTO {

    private String systemDescription;

    private String portIdType;

    private String systemName;

    private String portDescription;

    private String portId;

    private Long id;

    private String chassisIdType;

    private String chassisId;

    private Long age;

    private String managementAddress;

}
