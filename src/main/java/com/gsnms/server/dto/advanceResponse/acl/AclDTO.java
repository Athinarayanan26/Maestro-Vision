package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class AclDTO {

    @JsonProperty("DeviceId")
    private String deviceId;

    @JsonProperty("Ingress")
    private String from;

    @JsonProperty("Egress")
    private String to;

    @JsonProperty("Rule")
    private Object rule;

}
