package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigListDTO;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class IngressStatusListDTO {
    @JsonProperty(value = "Admin Status")
    private Object admin_status;

    @JsonProperty(value = "Service Link Status")
    private String service_link_status;

    @JsonProperty(value = "Speed")
    private Object speed;

    @JsonProperty(value = "Link Status")
    private String link_status;

    @JsonProperty(value = "MTU")
    private Object mtu;

    @JsonProperty(value = "Duplex")
    private String duplex;

    public IngressStatusListDTO(Map<String, Object> dynamicValue) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.admin_status = dynamicValue.getOrDefault("admin_status", "0");
        this.service_link_status = dynamicValue.containsKey("service_link_status") ?advanceCommonUtils.convertToString(dynamicValue.get("service_link_status")) : "";
        this.speed = dynamicValue.getOrDefault("speed", "");
        this.mtu = dynamicValue.getOrDefault("mtu", "");
        this.link_status = dynamicValue.containsKey("link_status") ?advanceCommonUtils.convertToString(dynamicValue.get("link_status")) : "";
        this.duplex = dynamicValue.containsKey("duplex") ?advanceCommonUtils.convertToString(dynamicValue.get("duplex")) : "";
    }
}
