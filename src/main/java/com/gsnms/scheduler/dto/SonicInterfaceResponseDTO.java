package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SonicInterfaceResponseDTO {

    private String name;

    private String alias;

    private String index;

    private String lanes;

    private String mtu;

    private String speed;

    private String autoneg;

    private String description;

    @JsonProperty("oper_status")
    private String operationStatus;

    @JsonProperty("admin_status")
    private String adminStatus;

    @JsonProperty("source-port-label")
    private String sourcePortLabel;

    private String breakoutMode;

    private String supportedSpeeds;

    private SonicCounterDTO counters;

    private Boolean isLicensed;

    public SonicInterfaceResponseDTO(JSONObject jsonObject) {
        this.name = jsonObject.optString("name", null);
        this.alias = jsonObject.optString("alias", null);
        this.index = jsonObject.optString("index", null);
        this.lanes = jsonObject.optString("lanes",null);
        this.mtu = jsonObject.optString("mtu",null);
        this.speed = jsonObject.optString("speed",null);
        this.autoneg = jsonObject.optString("autoneg",null);
        this.description = jsonObject.optString("description",null);
        this.operationStatus = jsonObject.optString("oper_status",null);
        this.adminStatus = jsonObject.optString("admin_status",null);
        this.sourcePortLabel = jsonObject.optString("source-port-label",null);
        this.breakoutMode = jsonObject.optString("brkout_mode",null);
        this.supportedSpeeds = jsonObject.optString("supported_speeds",null);
        this.counters = jsonObject.has("counters") ? new SonicCounterDTO(jsonObject.getJSONObject("counters")) : null;
        this.isLicensed = jsonObject.has("type") ? (jsonObject.getString("type").equalsIgnoreCase("licensed") ? true : false) : null;
    }
}
