/*package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;
@Data
@AllArgsConstructor

//@JsonInclude(JsonInclude.Include.NON_NULL) // Exclude null fields from the output
public class SnmpUsmUserDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
    private Map<String, SnmpUsmUserListDTO> user;

    public SnmpUsmUserDTO() {
        // Default constructor needed for deserialization
    }

    public SnmpUsmUserDTO(Map<String, Object> informsMap) {
        for (Map.Entry<String, Object> entry : informsMap.entrySet()) {
            this.user.put(entry.getKey(), new SnmpUsmUserListDTO((Map<String, Object>) entry.getValue()));
        }
    }

    @JsonAnyGetter
    public Map<String, SnmpUsmUserListDTO> getCommunity() {
        return user;
    }

    @JsonAnySetter
    public void setUser(Map<String, SnmpUsmUserListDTO> community) {
        this.user = community;
    }

    public Map<String, Object> toPutMap() {

        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, SnmpUsmUserListDTO> entry : user.entrySet()) {
            String key = entry.getKey();
            SnmpUsmUserListDTO interfaceDTO = entry.getValue();
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }
}
*/


package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
public class SnmpUsmUserDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    private Map<String, SnmpUsmUserListDTO> user;

    // Default constructor needed for deserialization
    public SnmpUsmUserDTO() {
        this.user = new HashMap<>(); // Initialize 'user' map
    }

    // Constructor that takes informsMap as input and initializes the 'user' map
    public SnmpUsmUserDTO(Map<String, Object> informsMap) {
        this.user = new HashMap<>(); // Initialize 'user' to avoid NullPointerException
        if (informsMap != null) {
            for (Map.Entry<String, Object> entry : informsMap.entrySet()) {
                this.user.put(entry.getKey(), new SnmpUsmUserListDTO((Map<String, Object>) entry.getValue()));
            }
        }
    }

    @JsonAnyGetter
    public Map<String, SnmpUsmUserListDTO> getCommunity() {
        return user;
    }

    @JsonAnySetter
    public void setUser(Map<String, SnmpUsmUserListDTO> community) {
        this.user = community;
    }

    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, SnmpUsmUserListDTO> entry : user.entrySet()) {
            String key = entry.getKey();
            SnmpUsmUserListDTO interfaceDTO = entry.getValue();
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }
}




//package com.gsnms.server.dto.advanceResponse.snmp;
//
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.gsnms.server.utils.AdvanceCommonUtils;
//import java.util.Map;
//public class SnmpUsmUserDTO {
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
//    public SnmpUsmUserDTO(Map<String, Object> stringObjectMap) {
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
