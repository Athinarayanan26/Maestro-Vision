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

    @JsonProperty(value = "Auth Mode")
    private String auth_mode;

    @JsonProperty(value = "Password")
    private String password;

    public SnmpInformListDTO(Map<String, Object> informMap) {

        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.address = informMap.containsKey("address") ? advanceCommonUtils.convertToString(informMap.get("address")) : "";
        this.community = informMap.containsKey("community") ? advanceCommonUtils.convertToString(informMap.get("community")) : "";
        this.user_name = informMap.containsKey("user_name") ? advanceCommonUtils.convertToString(informMap.get("user_name")) : "";
        //this.priv_auth_mode = informMap.containsKey("priv_auth_mode") ? advanceCommonUtils.convertToString(informMap.get("priv_auth_mode")) : "";
        if (priv_auth_mode instanceof String) {
            String mode = (String) priv_auth_mode;
            if (isValidPrivMode(mode)) {
                this.priv_auth_mode = mode;
            } else {
                this.priv_auth_mode = ""; // or any other default value
            }
        } else {
            this.priv_auth_mode = ""; // Default value if not a string or invalid
        }
        this.priv_password = informMap.containsKey("priv_password") ? advanceCommonUtils.convertToString(informMap.get("priv_password")) : "";
        this.priv_password = informMap.containsKey("priv_password") ? advanceCommonUtils.convertToString(informMap.get("priv_password")) : "";
        //this.version = informMap.containsKey("version") ? advanceCommonUtils.convertToString(informMap.get("version")) : "";
        this.version = informMap.containsKey("version") ? advanceCommonUtils.convertToString(informMap.get("version")) : "";
        if (version instanceof String) {
            String mode = (String) version;
            if (isValidVersion(mode)) {
                this.version = mode;
            } else {
                this.version = ""; // or any other default value
            }
        } else {
            this.version = ""; // Default value if not a string or invalid
        }
        this.port = informMap.getOrDefault("port","");
        this.auth_mode = informMap.containsKey("auth_mode") ? advanceCommonUtils.convertToString(informMap.get("auth_mode")) : "";

        if (auth_mode instanceof String) {
            String mode = (String) auth_mode;
            if (isValidMode(mode)) {
                this.auth_mode = mode;
            } else {
                this.auth_mode = ""; // or any other default value
            }
        } else {
            this.auth_mode = ""; // Default value if not a string or invalid
        }

        this.password = informMap.containsKey("password") ? advanceCommonUtils.convertToString(informMap.get("password")) : "";

        // Handle dynamic attributes
        for (Map.Entry<String, Object> entry : informMap.entrySet()) {
            if (!entry.getKey().equals("address") &&
                    !entry.getKey().equals("port") &&
                    !entry.getKey().equals("version") &&
                    !entry.getKey().equals("community") &&
                    !entry.getKey().equals("User_name") &&
                    !entry.getKey().equals("priv_auth_mode") &&
                    !entry.getKey().equals("password") &&
                    !entry.getKey().equals("auth_mode") &&
                    !entry.getKey().equals("priv_password"));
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

        if (this.auth_mode != null) {
            map.put("auth_mode", this.auth_mode);
        }

        if (this.password != null) {
            map.put("password", this.password);
        }
        return map;

    }

    private boolean isValidPrivMode(String mode) {
        return "DES".equals(mode) || "AES".equals(mode);
    }

    private boolean isValidMode(String mode) {
        return "MD5".equals(mode) || "SHA".equals(mode);
    }

    private boolean isValidVersion(String version) {
        return "v1".equals(version) || "v3".equals(version) || "v2c".equals(version);
    }
}

