package com.gsnms.server.dto;

import lombok.Data;

@Data
public class RulesReqDTO {

    private String deviceId;

    private String mapId;

    private Integer pageNo;

    private String ruleId;

    private Integer pageSize;

    private String sortBy;

    private String sortOrder;
}
