package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class SnmpInformListDTO {
    @JsonProperty("Address")
    private String address;

    @JsonProperty("Port")
    private Object port;

    @JsonProperty("Version")
    private String version;

    @JsonProperty("Community")
    private String community;

    @JsonProperty("User Name")
    private String user_name;

    @JsonProperty("Priv Auth Mode")
    private String priv_auth_mode;

    @JsonProperty("Priv Password")
    private String priv_password;

    private Map<String, Object> additionalProperties = new HashMap<>();

    public SnmpInformListDTO(Map<String, Object> informMap) {

        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.address = informMap.containsKey("address") ? advanceCommonUtils.convertToString(informMap.get("address")) : "";
        this.community = informMap.containsKey("community") ? advanceCommonUtils.convertToString(informMap.get("community")) : "";
        this.user_name = informMap.containsKey("user_name") ? advanceCommonUtils.convertToString(informMap.get("user_name")) : "";
        this.priv_auth_mode = informMap.containsKey("priv_auth_mode") ? advanceCommonUtils.convertToString(informMap.get("priv_auth_mode")) : "";
        this.priv_password = informMap.containsKey("priv_password") ? advanceCommonUtils.convertToString(informMap.get("priv_password")) : "";
        this.version = informMap.containsKey("version") ? advanceCommonUtils.convertToString(informMap.get("version")) : "";
        this.port = informMap.getOrDefault("port","");

        // Handle dynamic attributes
        for (Map.Entry<String, Object> entry : informMap.entrySet()) {
            if (!entry.getKey().equals("address") &&
                    !entry.getKey().equals("port") &&
                    !entry.getKey().equals("version") &&
                    !entry.getKey().equals("community") &&
                    !entry.getKey().equals("User_name") &&
                    !entry.getKey().equals("priv_auth_mode") &&
                    !entry.getKey().equals("priv_password")) {
                additionalProperties.put(entry.getKey(), entry.getValue());
            }
        }
    }

    public Object toMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.address != null) {
            map.put("address", this.address);
        }

        if (this.community != null) {
            map.put("community", this.community);
        }

        if (this.port != null) {
            map.put("port", this.port);
        }

        if (this.version != null) {
            map.put("version", this.version);
        }

        if (this.user_name != null) {
            map.put("user_name", this.user_name);
        }

        if (this.priv_auth_mode != null) {
            map.put("priv_auth_mode", this.priv_auth_mode);
        }

        if (this.priv_password != null) {
            map.put("priv_password", this.priv_password);
        }

        return map;

    }

}

