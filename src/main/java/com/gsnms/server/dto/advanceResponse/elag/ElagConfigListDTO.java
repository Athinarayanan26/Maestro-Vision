package com.gsnms.server.dto.advanceResponse.elag;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ElagConfigListDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Admin Status")
    private Integer admin_status;

    @JsonProperty(value = "Interfaces")
    private Object interfaces;

    @JsonProperty(value = "Load Balance Weight")
    private String load_balance_weight;

    @JsonProperty(value = "Load Balance Mode")
    private String load_balance_mode;

    // Constructor to set default values
    public ElagConfigListDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

        this.admin_status = stringObjectMap.containsKey("admin_status")
                ? convertToInt(stringObjectMap.get("admin_status"))
                : null;

        this.interfaces = stringObjectMap.get("interfaces");

        this.load_balance_weight = stringObjectMap.containsKey("load_balance_weight")
                ? advanceCommonUtils.convertToString(stringObjectMap.get("load_balance_weight"))
                : "None";

        this.load_balance_mode = stringObjectMap.containsKey("load_balance_mode")
                ? advanceCommonUtils.convertToString(stringObjectMap.get("load_balance_mode"))
                : null;

//        this.admin_status =  stringObjectMap.containsKey("admin_status") ?advanceCommonUtils.convertToString(stringObjectMap.get("admin_status")) : "";
//
//        this.interfaces = stringObjectMap.getOrDefault("interfaces", "None");
//        this.load_balance_weight = stringObjectMap.containsKey("load_balance_weight") ?advanceCommonUtils.convertToString(stringObjectMap.get("load_balance_weight")) : "None";
//        this.load_balance_mode = stringObjectMap.containsKey("load_balance_mode") ?advanceCommonUtils.convertToString(stringObjectMap.get("load_balance_mode")) : "";
    }

    private Integer convertToInt(Object value) {
        if (value instanceof String) {
            try {
                return Integer.parseInt((String) value);
            } catch (NumberFormatException e) {
                System.err.println("Error converting to Integer: " + value);
                return null;
            }
        } else if (value instanceof Integer) {
            return (Integer) value;
        }
        return null;
    }

}
