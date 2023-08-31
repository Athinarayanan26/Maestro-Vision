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

    public SonicInterfaceResponseDTO(JSONObject jsonObject) {
        this.name = jsonObject.has("name") ? jsonObject.getString("name") : null;
        this.alias = jsonObject.has("alias") ? jsonObject.getString("alias") : null;
        this.index = jsonObject.has("index") ? jsonObject.getString("index") : null;
        this.lanes = jsonObject.has("lanes") ? jsonObject.getString("lanes") : null;
        this.mtu = jsonObject.has("mtu") ? jsonObject.getString("mtu") : null;
        this.speed = jsonObject.has("speed") ? jsonObject.getString("speed") : null;
        this.autoneg = jsonObject.has("autoneg") ? jsonObject.getString("autoneg") : null;
        this.description = jsonObject.has("description") ? jsonObject.getString("description") : null;
        this.operationStatus = jsonObject.has("oper_status") ? jsonObject.getString("oper_status") : null;
        this.adminStatus = jsonObject.has("admin_status") ? jsonObject.getString("admin_status") : null;
        this.sourcePortLabel = jsonObject.has("source-port-label") ? jsonObject.getString("source-port-label") : null;
        this.breakoutMode = jsonObject.has("brkout_mode") ? jsonObject.getString("brkout_mode") : null;
        this.supportedSpeeds = jsonObject.has("supported_speeds") ? jsonObject.getString("supported_speeds") : null;
        this.counters = jsonObject.has("counters") ? new SonicCounterDTO(jsonObject.getJSONObject("counters")) : null;
    }
}
