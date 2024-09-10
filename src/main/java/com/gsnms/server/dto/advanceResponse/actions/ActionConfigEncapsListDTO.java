package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class ActionConfigEncapsListDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Erspan Dmac")
    private String erspan_dmac;

    @JsonProperty(value = "Erspan Dip")
    private String erspan_dip;

    @JsonProperty(value = "Erspan Type")
    private String erspan_type;

    @JsonProperty(value = "Erspan Dscp")
    private Object erspan_dscp;

    @JsonProperty(value = "Erspan Session Id")
    private Object erspan_session_id;


    public ActionConfigEncapsListDTO(Map<String, Object> vlanObj) {
        if (vlanObj == null || vlanObj.isEmpty()) {
            System.out.println("vlanObj is empty or null.");
        } else {
            AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
            this.switchField = vlanObj.getOrDefault("switch", "");

            this.erspan_dmac = vlanObj.containsKey("erspan_dmac") ?
                    advanceCommonUtils.convertToString(vlanObj.get("erspan_dmac")) : "";

            this.erspan_dip = vlanObj.containsKey("erspan_dip") ?
                    advanceCommonUtils.convertToString(vlanObj.get("erspan_dip")) : "";

            this.erspan_type = vlanObj.containsKey("erspan_type") ?
                    advanceCommonUtils.convertToString(vlanObj.get("erspan_type")) : "";

            this.erspan_dscp = vlanObj.getOrDefault("erspan_dscp", "");

            this.erspan_session_id = vlanObj.getOrDefault("erspan_session_id", "");
        }
    }

}
