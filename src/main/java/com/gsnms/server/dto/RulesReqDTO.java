package com.gsnms.server.dto;

import lombok.Data;

@Data
public class RulesReqDTO {

    private String deviceId;

    private String mapId;

    private String ruleId;

    private Integer pageNo;

    private Integer pageSize;
}
