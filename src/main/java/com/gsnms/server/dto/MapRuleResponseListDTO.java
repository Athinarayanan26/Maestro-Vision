package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class MapRuleResponseListDTO {
    private String deviceId;
    private String hostname;
    private String mapId;

    private String from;

    private String to;

    private String pushVlan;

    private String description;

    private Boolean isCLI;

    private List<RuleResponseDTO> ruleList;
}
