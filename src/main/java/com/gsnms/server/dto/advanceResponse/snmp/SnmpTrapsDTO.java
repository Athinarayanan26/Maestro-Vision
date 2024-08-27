package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class SnmpTrapsDTO {
    @JsonProperty(value = "Address")
    private String address;

    @JsonProperty(value = "Port")
    private Object port;

    @JsonProperty(value = "Version")
    private String version;

    @JsonProperty(value = "Community")
    private String community;

    @JsonProperty(value = "Engine ID")
    private String engined;

    @JsonProperty(value = "User Name")
    private String user_name;

    @JsonProperty(value = "Auth Mode")
    private String auth_mode;

    @JsonProperty(value = "Password")
    private String password;

    @JsonProperty(value = "Priv Auth Mode")
    private String priv_auth_mode;

    @JsonProperty(value = "Priv Password")
    private String priv_password;

    public SnmpTrapsDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.address = stringObjectMap.containsKey("address") ?advanceCommonUtils.convertToString(stringObjectMap.get("address")) : "";

//        this.port = stringObjectMap.getOrDefault("port", "0");

        Object value = stringObjectMap.getOrDefault("port", "");
        if (value instanceof Number) {
            int syncTime = ((Number) value).intValue();
            if (syncTime >= 0 && syncTime <= 65535) { //realm value is 0 to 2^16-1
                this.port = syncTime;
            } else {
                this.port = 0; // Default value if out of range
            }
        } else {
            this.port = 0; // Default value if not a number
        }

        this.version = stringObjectMap.containsKey("version") ?advanceCommonUtils.convertToString(stringObjectMap.get("version")) : "";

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
        
        this.community = stringObjectMap.containsKey("community") ?advanceCommonUtils.convertToString(stringObjectMap.get("community")) : "";
        this.engined = stringObjectMap.containsKey("engined") ?advanceCommonUtils.convertToString(stringObjectMap.get("engined")) : "";
        this.user_name = stringObjectMap.containsKey("user_name") ?advanceCommonUtils.convertToString(stringObjectMap.get("user_name")) : "";
        this.auth_mode = stringObjectMap.containsKey("auth_mode") ?advanceCommonUtils.convertToString(stringObjectMap.get("auth_mode")) : "";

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

        this.password = stringObjectMap.containsKey("password") ?advanceCommonUtils.convertToString(stringObjectMap.get("password")) : "";
        this.priv_auth_mode = stringObjectMap.containsKey("priv_auth_mode") ?advanceCommonUtils.convertToString(stringObjectMap.get("priv_auth_mode")) : "";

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

        this.priv_password = stringObjectMap.containsKey("priv_password") ?advanceCommonUtils.convertToString(stringObjectMap.get("priv_password")) : "";
    }

    private boolean isValidPrivMode(String mode) {
        return "DES".equals(mode) || "AES".equals(mode) ;

    }

    private boolean isValidMode(String mode) {
        return "MD5".equals(mode) || "SHA".equals(mode) ;
    }

    private boolean isValidVersion(String version) {
        return "v1".equals(version) || "V1".equals(version) || "v2c".equals(version) ;

    }
}
