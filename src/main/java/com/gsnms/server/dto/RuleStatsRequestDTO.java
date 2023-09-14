package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RuleStatsRequestDTO {

    private String mapId;

    private Integer count;

    private List<Long> ruleList;

    private String deviceId;
}
