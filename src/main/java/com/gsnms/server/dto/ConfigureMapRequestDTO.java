package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ConfigureMapRequestDTO {

    private String deviceId;

    private String mapId;

    private String from;

    private String to;

    @JsonProperty("push-vlan")
    private String pushVlan;

    private String description;

    private Boolean isUpdate;

}
