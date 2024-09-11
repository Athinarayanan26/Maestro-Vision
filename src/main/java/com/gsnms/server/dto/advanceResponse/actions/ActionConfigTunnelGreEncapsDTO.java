package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class ActionConfigTunnelGreEncapsDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "gre_dmac")
    private String greDmac;

    @JsonProperty(value = "gre_dip")
    private String greDip;

    @JsonProperty(value = "gre_dscp")
    private Object greDscp;
    public ActionConfigTunnelGreEncapsDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.greDmac = obj.containsKey("greDmac") ? advanceCommonUtils.convertToString(obj.get("greDmac")) : "";
        this.greDip = obj.containsKey("greDip") ? advanceCommonUtils.convertToString(obj.get("greDip")) : "";
        this.greDscp = obj.getOrDefault("gre_dscp", "");
    }
}
