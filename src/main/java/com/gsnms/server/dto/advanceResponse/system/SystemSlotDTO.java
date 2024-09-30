//package com.gsnms.server.dto.advanceResponse.system;
//
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.gsnms.server.utils.AdvanceCommonUtils;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.Map;
//
//@Data
//@NoArgsConstructor
//public class SystemSlotDTO {
//
//    @JsonProperty(value = "Control Board Ip")
//    private String  ctl_board_ip;
//
//    @JsonProperty(value = "Slot Id")
//    private Object slot_id;
//
//    public SystemSlotDTO(Map<String, Object> stringObjectMap) {
//        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//        this.ctl_board_ip = stringObjectMap.containsKey("ctl_board_ip") ? advanceCommonUtils.convertToString(stringObjectMap.get("ctl_board_ip")) : "127.0.0.1";
//        this.slot_id = stringObjectMap.getOrDefault("slot_id", "0");
//    }
//}


package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
public class SystemSlotDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    @JsonProperty(value = "Control Board Ip")
    private String ctl_board_ip;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    @JsonProperty(value = "Slot Id")
    private Object slot_id;

    // Constructor to initialize from Map
    public SystemSlotDTO(Map<String, Object> stringObjectMap) {
        this.ctl_board_ip = stringObjectMap.getOrDefault("ctl_board_ip", "127.0.0.1").toString();
        this.slot_id = stringObjectMap.getOrDefault("slot_id", "0");
    }

    // Method to convert DTO to a Map with null handling
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        map.put("ctl_board_ip", this.ctl_board_ip != null ? this.ctl_board_ip : "127.0.0.1");
        map.put("slot_id", this.slot_id != null ? this.slot_id : "0");
        return map;
    }
}