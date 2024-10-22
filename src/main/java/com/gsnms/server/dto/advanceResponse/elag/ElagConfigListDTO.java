package com.gsnms.server.dto.advanceResponse.elag;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.MapperFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ElagConfigListDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

 //   @JsonProperty(value = "Admin Status")
    private Integer admin_status;

   // @JsonProperty(value = "Interfaces")
    private Object interfaces;

 //   @JsonProperty(value = "Load Balance Weight")
    private String load_balance_weight;

  //  @JsonProperty(value = "Load Balance Mode")
    private String load_balance_mode;

    /*
    // Constructor to set default values
    public ElagConfigListDTO(Map<String, Object> stringObjectMap) {

        System.out.println("====elagconfiguration=====");

        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

//        this.admin_status = stringObjectMap.containsKey("admin_status")
//                ? convertToInt(stringObjectMap.get("admin_status"))
//                : null;
//
//        this.interfaces = stringObjectMap.get("interfaces");
//
//        this.load_balance_weight = stringObjectMap.containsKey("load_balance_weight")
//                ? advanceCommonUtils.convertToString(stringObjectMap.get("load_balance_weight"))
//                : "None";
//
//        this.load_balance_mode = stringObjectMap.containsKey("load_balance_mode")
//                ? advanceCommonUtils.convertToString(stringObjectMap.get("load_balance_mode"))
//                : null;

//        this.admin_status =  stringObjectMap.containsKey("admin_status") ?advanceCommonUtils.convertToString(stringObjectMap.get("admin_status")) : "";
//
//        this.interfaces = stringObjectMap.getOrDefault("interfaces", "None");
//        this.load_balance_weight = stringObjectMap.containsKey("load_balance_weight") ?advanceCommonUtils.convertToString(stringObjectMap.get("load_balance_weight")) : "None";
//        this.load_balance_mode = stringObjectMap.containsKey("load_balance_mode") ?advanceCommonUtils.convertToString(stringObjectMap.get("load_balance_mode")) : "";

        if (stringObjectMap.containsKey("admin_status")) {
            this.admin_status = convertToInt(stringObjectMap.get("admin_status"));
        } else if (stringObjectMap.containsKey("Admin Status")) {
            this.admin_status = convertToInt(stringObjectMap.get("Admin Status"));
        } else {
            System.out.println("nulllll");
            this.admin_status = null; // or any default value
        }

        if (stringObjectMap.containsKey("interfaces")) {
            this.interfaces = stringObjectMap.get("interfaces");
        } else if (stringObjectMap.containsKey("Interfaces")) {
            this.interfaces =stringObjectMap.get("Interfaces");
        }
        else {
            this.interfaces = null; // or any default value
        }

        if (stringObjectMap.containsKey("load_balance_weight")) {
            this.load_balance_weight = stringObjectMap.containsKey("load_balance_weight") ? advanceCommonUtils.convertToString(stringObjectMap.get("load_balance_weight")): "None";

        } else if (stringObjectMap.containsKey("Load Balance Weight")) {
            this.load_balance_weight = stringObjectMap.containsKey("Load Balance Weight") ? advanceCommonUtils.convertToString(stringObjectMap.get("Load Balance Weight")): "None";
        }
        else {
            System.out.println("nulllll");
            this.load_balance_weight = null; // or any default value
        }

        if (stringObjectMap.containsKey("load_balance_mode")) {
            this.load_balance_mode = stringObjectMap.containsKey("load_balance_mode") ? advanceCommonUtils.convertToString(stringObjectMap.get("load_balance_mode")): "None";
        } else if (stringObjectMap.containsKey("Load Balance Mode")) {
            this.load_balance_mode =  stringObjectMap.containsKey("Load Balance Mode") ? advanceCommonUtils.convertToString(stringObjectMap.get("Load Balance Mode")): "None";

        }
//        else {
//            System.out.println("nulllll");
//            this.load_balance_mode = null; // or any default value
//        }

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
    }*/

    private Integer convertToInt(Object value) {
        if (value instanceof String) {
            try {
                System.out.println("===value===");
                return Integer.parseInt((String) value);
            } catch (NumberFormatException e) {
                System.out.println("===nullaeee===");
                return 0; // null won't be included in the output
            }
        } else if (value instanceof Integer) {
            return (Integer) value;
        }
        System.out.println("===0000===");
        return 0; // null won't be included in the output
    }


    public ElagConfigListDTO(Map<String, Object> stringObjectMap) {

        System.out.println("====elagconfiguration=====");

        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

        // Handle admin_status with null check
        if (stringObjectMap.containsKey("admin_status")) {
            this.admin_status = convertToInt(stringObjectMap.get("admin_status"));
        } else if (stringObjectMap.containsKey("Admin Status")) {
            this.admin_status = convertToInt(stringObjectMap.get("Admin Status"));
        }

        // Handle interfaces with null check
        if (stringObjectMap.containsKey("interfaces")) {
            this.interfaces = stringObjectMap.get("interfaces");
        } else if (stringObjectMap.containsKey("Interfaces")) {
            this.interfaces = stringObjectMap.get("Interfaces");
        }

        // Handle load_balance_weight with null check
        if (stringObjectMap.containsKey("load_balance_weight")) {
            this.load_balance_weight = advanceCommonUtils.convertToValue(stringObjectMap.get("load_balance_weight"));
        } else if (stringObjectMap.containsKey("Load Balance Weight")) {
            this.load_balance_weight = advanceCommonUtils.convertToValue(stringObjectMap.get("Load Balance Weight"));
        }

        // Handle load_balance_mode with null check
        if (stringObjectMap.containsKey("load_balance_mode")) {
            this.load_balance_mode = advanceCommonUtils.convertToValue(stringObjectMap.get("load_balance_mode"));
        } else if (stringObjectMap.containsKey("Load Balance Mode")) {
            this.load_balance_mode = advanceCommonUtils.convertToValue(stringObjectMap.get("Load Balance Mode"));
        }
    }

    public Object toMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.admin_status != null) {
            map.put("admin_status", this.admin_status);
        }

        if (this.interfaces != null) {
            map.put("interfaces", this.interfaces);
        }

        if (this.load_balance_weight != null) {
            map.put("load_balance_weight", this.load_balance_weight);
        }

        if (this.load_balance_mode != null) {
            map.put("load_balance_mode", this.load_balance_mode);
        }

        return map;

    }


    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {

        System.out.println("====dynamicAttributes=============" + dynamicAttributes);
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");
        Map<String, String> attrMapping = new HashMap<>();


        attrMapping.put("Admin Status", "admin_status");
        attrMapping.put("Interfaces", "interfaces");
        attrMapping.put("Load Balance Mode", "load_balance_mode");
        attrMapping.put("Load Balance Weight", "load_balance_weight");

        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String attributeName = entry.getValue();  // The field name
            switch (attributeName) {
                case "admin_status":
              //      if(this.admin_status != null) {
                        map.put(attributeName, this.admin_status);
              //      }
                    break;
                case "interfaces":
             //       if(this.interfaces != null) {
                        map.put(attributeName, this.interfaces);
            //        }
                    break;
                case "load_balance_mode":
             //       if(this.load_balance_mode != null) {
                        map.put(attributeName, this.load_balance_mode);
             //       }
                    break;
                case "load_balance_weight":
            //        if(this.load_balance_weight != null) {
                        map.put(attributeName, this.load_balance_weight);
             //       }
                    break;
            }
        }

        Map<String, Object> combinedMap = new HashMap<>();
        // Check if the dynamicAttributes map contains any of the attribute names
        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String attr_name = entry.getKey();
            Object value = entry.getValue();

            if (attrMapping.containsKey(attr_name)) {
                String actualFieldName = attrMapping.get(attr_name);
                System.out.println("=====actualFieldName====" + actualFieldName + "," + value);
                combinedMap.put(actualFieldName, value);
                map.put(actualFieldName, value);

                System.out.println("Set dynamic attributes combinedMap: " + combinedMap);
                return combinedMap;
            }
        }

        System.out.println("====mapaeeeeeeeeeee=====" + map);
        System.out.println("Set dynamic attributes: " + dynamicAttributes);
        return combinedMap;
    }
}
