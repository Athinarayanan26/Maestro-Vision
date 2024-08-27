package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class AclConfigGroupRulePacketDTO {

    @JsonProperty(value = "Packet Type")
    private String packet_type;
    public AclConfigGroupRulePacketDTO(Map<String, Object> packetObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.packet_type = packetObj.containsKey("packet_type") ? advanceCommonUtils.convertToString(packetObj.get("packet_type")) : "";

    }
}
