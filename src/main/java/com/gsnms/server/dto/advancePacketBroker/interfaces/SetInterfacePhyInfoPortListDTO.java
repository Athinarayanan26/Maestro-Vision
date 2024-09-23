package com.gsnms.server.dto.advancePacketBroker.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class SetInterfacePhyInfoPortListDTO {

    @JsonProperty(value = "Link Status")
    private String link_status;

    @JsonProperty(value = "Duplex")
    private String duplex;

    @JsonProperty(value = "Speed")
    private Object speed;

    @JsonProperty(value = "MTU")
    private Object mtu;

    public SetInterfacePhyInfoPortListDTO(Map<String, Object> listObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.link_status = listObj.containsKey("link_status") ? advanceCommonUtils.convertToString(listObj.get("link_status")) : "up";
        this.duplex = listObj.containsKey("duplex") ? advanceCommonUtils.convertToString(listObj.get("duplex")) : "Full";
        this.mtu = listObj.getOrDefault("mtu", "");
        this.speed = listObj.getOrDefault("speed", "");
    }
}
