package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import org.json.JSONObject;

import java.util.Map;

public class InterfaceStatusListDTO {

    @JsonProperty(value = "Admin Status")
    private String admin_status;

    @JsonProperty(value = "Duplex")
    private String duplex;

    @JsonProperty(value = "Link Status")
    private String link_status;

    @JsonProperty(value = "MTU")
    private String mtu;

    @JsonProperty(value = "Service Link Status")
    private String service_link_status;

    @JsonProperty(value = "Speed")
    private String speed;

    public InterfaceStatusListDTO(Map<String, Object> dynamicValue) {
        this.admin_status = getStringFromMap(dynamicValue, "admin_status");
        this.duplex = getStringFromMap(dynamicValue, "duplex");
        this.link_status = getStringFromMap(dynamicValue, "link_status");
        this.mtu = getStringFromMap(dynamicValue, "mtu");
        this.service_link_status = getStringFromMap(dynamicValue, "service_link_status");
        this.speed = getStringFromMap(dynamicValue, "speed");
    }
    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "0";
    }

  }
