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
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SnmpUsmUserListDTO {

    @JsonProperty("User Name")
    private Object user_name;

    @JsonProperty("User Mode")
    private Object user_mode;

    @JsonProperty("Auth Mode")
    private Object auth_mode;

    @JsonProperty("Password")
    private Object password;

    @JsonProperty("Priv Auth Mode")
    private Object priv_auth_mode;

    @JsonProperty("Priv Password")
    private Object priv_password;

    private Map<String, Object> additionalProperties = new HashMap<>();

    public SnmpUsmUserListDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

        this.user_name = stringObjectMap.containsKey("user_name") ?
                advanceCommonUtils.convertToString(stringObjectMap.get("user_name")) : "";

        this.user_mode = stringObjectMap.containsKey("user_mode") ?
                advanceCommonUtils.convertToString(stringObjectMap.get("user_mode")) : "";
        if (user_mode instanceof String && !isValidPrivUserMode((String) user_mode)) {
            this.user_mode = ""; // Default value if invalid
        }

        this.auth_mode = stringObjectMap.containsKey("auth_mode") ?
                advanceCommonUtils.convertToString(stringObjectMap.get("auth_mode")) : "";
        if (auth_mode instanceof String && !isValidMode((String) auth_mode)) {
            this.auth_mode = ""; // Default value if invalid
        }

        this.password = stringObjectMap.containsKey("password") ?
                advanceCommonUtils.convertToString(stringObjectMap.get("password")) : "";

        this.priv_auth_mode = stringObjectMap.containsKey("priv_auth_mode") ?
                advanceCommonUtils.convertToString(stringObjectMap.get("priv_auth_mode")) : "";
        if (priv_auth_mode instanceof String && !isValidPrivMode((String) priv_auth_mode)) {
            this.priv_auth_mode = ""; // Default value if invalid
        }

        this.priv_password = stringObjectMap.containsKey("priv_password") ?
                advanceCommonUtils.convertToString(stringObjectMap.get("priv_password")) : "";

        // Handle dynamic attributes
        for (Map.Entry<String, Object> entry : stringObjectMap.entrySet()) {
            if (!entry.getKey().equals("user_name") &&
                    !entry.getKey().equals("user_mode") &&
                    !entry.getKey().equals("auth_mode") &&
                    !entry.getKey().equals("password") &&
                    !entry.getKey().equals("priv_auth_mode") &&
                    !entry.getKey().equals("priv_password")) {
                additionalProperties.put(entry.getKey(), entry.getValue());
            }
        }
    }

    private boolean isValidPrivUserMode(String mode) {
        return "rwuser".equals(mode) || "rouser".equals(mode);
    }

    private boolean isValidMode(String mode) {
        return "MD5".equals(mode) || "SHA".equals(mode);
    }

    private boolean isValidPrivMode(String mode) {
        return "DES".equals(mode) || "AES".equals(mode);
    }

    @JsonAnyGetter
    public Map<String, Object> getAdditionalProperties() {
        return additionalProperties;
    }

    @JsonAnySetter
    public void setAdditionalProperty(String name, Object value) {
        this.additionalProperties.put(name, value);
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.user_name != null) map.put("user_name", this.user_name);
        if (this.user_mode != null) map.put("user_mode", this.user_mode);
        if (this.auth_mode != null) map.put("auth_mode", this.auth_mode);
        if (this.password != null) map.put("password", this.password);
        if (this.priv_auth_mode != null) map.put("priv_auth_mode", this.priv_auth_mode);
        if (this.priv_password != null) map.put("priv_password", this.priv_password);
        map.putAll(additionalProperties);
        return map;
    }
}





//package com.gsnms.server.dto.advanceResponse.snmp;
//
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.gsnms.server.utils.AdvanceCommonUtils;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.Map;
//
//@Data
//@AllArgsConstructor
//@NoArgsConstructor
//
//public class SnmpUsmUserListDTO {
//    @JsonProperty(value = "User Name")
//    private Object user_name;
//
//    @JsonProperty(value = "User Mode")
//    private Object user_mode;
//
//    @JsonProperty(value = "Auth Mode")
//    private Object auth_mode;
//
//    @JsonProperty(value = "Password")
//    private Object password;
//
//    @JsonProperty(value = "Priv Auth Mode")
//    private Object priv_auth_mode;
//
//    @JsonProperty(value = "Priv Password")
//    private Object priv_password;
//
//    public SnmpUsmUserListDTO(Map<String, Object> stringObjectMap) {
//        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//        this.user_name = stringObjectMap.containsKey("user_name") ?
//                advanceCommonUtils.convertToString(stringObjectMap.get("user_name")) : "";
//
//        this.user_mode = stringObjectMap.containsKey("user_mode") ?
//                advanceCommonUtils.convertToString(stringObjectMap.get("user_mode")) : "";
//
//        if (user_mode instanceof String) {
//            String mode = (String) user_mode;
//            if (isValidPrivUserMode(mode)) {
//                this.user_mode = mode;
//            } else {
//                this.user_mode = ""; // or any other default value
//            }
//        } else {
//            this.user_mode = ""; // Default value if not a string or invalid
//        }
//
//        this.auth_mode = stringObjectMap.containsKey("auth_mode") ?
//                advanceCommonUtils.convertToString(stringObjectMap.get("auth_mode")) : "";
//
//        if (auth_mode instanceof String) {
//            String mode = (String) auth_mode;
//            if (isValidMode(mode)) {
//                this.auth_mode = mode;
//            } else {
//                this.auth_mode = ""; // or any other default value
//            }
//        } else {
//            this.auth_mode = ""; // Default value if not a string or invalid
//        }
//
//
//        this.password = stringObjectMap.containsKey("password") ?
//                advanceCommonUtils.convertToString(stringObjectMap.get("password")) : "";
//
//        this.priv_auth_mode = stringObjectMap.containsKey("priv_auth_mode") ?
//                advanceCommonUtils.convertToString(stringObjectMap.get("priv_auth_mode")) : "";
//
//        if (priv_auth_mode instanceof String) {
//            String mode = (String) priv_auth_mode;
//            if (isValidPrivMode(mode)) {
//                this.priv_auth_mode = mode;
//            } else {
//                this.priv_auth_mode = ""; // or any other default value
//            }
//        } else {
//            this.priv_auth_mode = ""; // Default value if not a string or invalid
//        }
//
//        this.priv_password = stringObjectMap.containsKey("priv_password") ?
//                advanceCommonUtils.convertToString(stringObjectMap.get("priv_password")) : "";
//    }
//
//    private boolean isValidPrivUserMode(String mode) {
//        return "rwuser".equals(mode) || "rouser".equals(mode) ;
//    }
//
//    private boolean isValidMode(String mode) {
//        return "MD5".equals(mode) || "SHA".equals(mode) ;
//    }
//
//    private boolean isValidPrivMode(String mode) {
//        return "DES".equals(mode) || "AES".equals(mode) ;
//
//    }
//}
