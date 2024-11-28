//package com.gsnms.server.dto.advanceResponse.elag;
//
//import com.fasterxml.jackson.annotation.JsonInclude;
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.fasterxml.jackson.databind.MapperFeature;
//import com.fasterxml.jackson.databind.ObjectMapper;
//import com.gsnms.server.utils.AdvanceCommonUtils;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.HashMap;
//import java.util.Map;
//
//@Data
//@AllArgsConstructor
//@NoArgsConstructor
//public class ElagConfigListDTO {
//
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private String deviceId;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private Boolean isUpdate;
//
//    @JsonProperty(value = "Admin Status")
//    private String admin_status;
//
//   @JsonProperty(value = "Interfaces")
//    private Object interfaces;
//
//    @JsonProperty(value = "Load Balance Weight")
//    private String load_balance_weight;
//
//    @JsonProperty(value = "Load Balance Mode")
//    private String load_balance_mode;
//
//    private Integer convertToInt(Object value) {
//        if (value instanceof String) {
//            try {
//                return Integer.parseInt((String) value);
//            } catch (NumberFormatException e) {
//                return 0; // null won't be included in the output
//            }
//        } else if (value instanceof Integer) {
//            return (Integer) value;
//        }
//        return 0;
//    }
//
//
//    public ElagConfigListDTO(Map<String, Object> stringObjectMap) {
//
//        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//
//        if (stringObjectMap.containsKey("admin_status")) {
//            Object adminStatusValue = stringObjectMap.get("admin_status");
//            this.admin_status = String.valueOf(Integer.valueOf(adminStatusValue.toString()));
//        } else if (stringObjectMap.containsKey("Admin Status")) {
//            Object adminStatusValue = stringObjectMap.get("Admin Status");
//            if (adminStatusValue instanceof Integer) {
//                //  this.admin_status = (String) adminStatusValue;
//            } else {
//                System.out.println("Unexpected data type for Admin Status: " + adminStatusValue.getClass());
//            }
//        }
//
//        if (stringObjectMap.containsKey("interfaces")) {
//            this.interfaces = stringObjectMap.get("interfaces");
//        } else if (stringObjectMap.containsKey("Interfaces")) {
//            this.interfaces = stringObjectMap.get("Interfaces");
//        }
//
//        if (stringObjectMap.containsKey("load_balance_weight")) {
//            this.load_balance_weight = advanceCommonUtils.convertToValue(stringObjectMap.get("load_balance_weight"));
//        } else if (stringObjectMap.containsKey("Load Balance Weight")) {
//            this.load_balance_weight = advanceCommonUtils.convertToValue(stringObjectMap.get("Load Balance Weight"));
//        }
//
//        // Handle load_balance_mode with null check
//        if (stringObjectMap.containsKey("load_balance_mode")) {
//            this.load_balance_mode = advanceCommonUtils.convertToValue(stringObjectMap.get("load_balance_mode"));
//        } else if (stringObjectMap.containsKey("Load Balance Mode")) {
//            this.load_balance_mode = advanceCommonUtils.convertToValue(stringObjectMap.get("Load Balance Mode"));
//        }
//    }
//
//    public Object toMap() {
//        Map<String, Object> map = new HashMap<>();
//        System.out.println("===map main==="+map);
//        System.out.println("===map==="+admin_status);
//        if (this.admin_status != null) {
//            System.out.println("admin_status=========="+admin_status);
//            map.put("admin_status", this.admin_status);
//        }
//
//        if (this.interfaces != null) {
//            map.put("interfaces", this.interfaces);
//        }
//
//        if (this.load_balance_weight != null) {
//            map.put("load_balance_weight", this.load_balance_weight);
//        }
//
//        if (this.load_balance_mode != null) {
//            map.put("load_balance_mode", this.load_balance_mode);
//        }
//
//        return map;
//
//    }
//
//
//    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {
//        Map<String, Object> map = new HashMap<>();
//        Map<String, String> attrMapping = new HashMap<>();
//
//        System.out.println("dynamicAttributes"+dynamicAttributes);
//        attrMapping.put("Admin Status", "admin_status");
//        attrMapping.put("Interfaces", "interfaces");
//        attrMapping.put("Load Balance Mode", "load_balance_mode");
//        attrMapping.put("Load Balance Weight", "load_balance_weight");
//
//        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
//            String attributeName = entry.getValue();  // The field name
//            switch (attributeName) {
//                case "admin_status":
//                        map.put(attributeName, this.admin_status);
//                    break;
//                case "interfaces":
//                        map.put(attributeName, this.interfaces);
//                    break;
//                case "load_balance_mode":
//                        map.put(attributeName, this.load_balance_mode);
//                    break;
//                case "load_balance_weight":
//                        map.put(attributeName, this.load_balance_weight);
//                    break;
//            }
//        }
//
//        Map<String, Object> combinedMap = new HashMap<>();
//        // Check if the dynamicAttributes map contains any of the attribute names
//        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
//            String attr_name = entry.getKey();
//            Object value = entry.getValue();
//
//            if (attrMapping.containsKey(attr_name)) {
//                String actualFieldName = attrMapping.get(attr_name);
//                combinedMap.put(actualFieldName, value);
//                map.put(actualFieldName, value);
//                return combinedMap;
//            }
//        }
//        return combinedMap;
//    }
//}




//package com.gsnms.server.dto.advanceResponse.elag;
//
//import com.fasterxml.jackson.annotation.JsonInclude;
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.gsnms.server.utils.AdvanceCommonUtils;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.HashMap;
//import java.util.Map;
//
//@Data
//@AllArgsConstructor
//@NoArgsConstructor
//public class ElagConfigListDTO {
//
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private String deviceId;
//
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private Boolean isUpdate;
//
//    @JsonProperty(value = "Admin Status")
//    private String admin_status;  // Stored as a String, but can be converted from Integer if needed
//
//    @JsonProperty(value = "Interfaces")
//    private Object interfaces;
//
//    @JsonProperty(value = "Load Balance Weight")
//    private String load_balance_weight;
//
//    @JsonProperty(value = "Load Balance Mode")
//    private String load_balance_mode;
//
//    // Helper method to convert Object to Integer safely
//    private Integer convertToInt(Object value) {
//        if (value instanceof String) {
//            try {
//                return Integer.parseInt((String) value);
//            } catch (NumberFormatException e) {
//                return 0; // Return 0 on invalid conversion
//            }
//        } else if (value instanceof Integer) {
//            return (Integer) value;
//        }
//        return 0;
//    }
//
//    // Constructor that initializes from a Map
//    public ElagConfigListDTO(Map<String, Object> stringObjectMap) {
//
//        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//
//        if (stringObjectMap.containsKey("admin_status")) {
//            Object adminStatusValue = stringObjectMap.get("admin_status");
//            this.admin_status = String.valueOf(adminStatusValue);  // Convert any type to String
//        } else if (stringObjectMap.containsKey("Admin Status")) {
//            Object adminStatusValue = stringObjectMap.get("Admin Status");
//            this.admin_status = String.valueOf(adminStatusValue);  // Convert any type to String
//        }
//
//        if (stringObjectMap.containsKey("interfaces")) {
//            this.interfaces = stringObjectMap.get("interfaces");
//        } else if (stringObjectMap.containsKey("Interfaces")) {
//            this.interfaces = stringObjectMap.get("Interfaces");
//        }
//
//        if (stringObjectMap.containsKey("load_balance_weight")) {
//            this.load_balance_weight = advanceCommonUtils.convertToValue(stringObjectMap.get("load_balance_weight"));
//        } else if (stringObjectMap.containsKey("Load Balance Weight")) {
//            this.load_balance_weight = advanceCommonUtils.convertToValue(stringObjectMap.get("Load Balance Weight"));
//        }
//
//        if (stringObjectMap.containsKey("load_balance_mode")) {
//            this.load_balance_mode = advanceCommonUtils.convertToValue(stringObjectMap.get("load_balance_mode"));
//        } else if (stringObjectMap.containsKey("Load Balance Mode")) {
//            this.load_balance_mode = advanceCommonUtils.convertToValue(stringObjectMap.get("Load Balance Mode"));
//        }
//    }
//
//    // Method to convert the DTO to a Map
//    public Map<String, Object> toMap() {
//        Map<String, Object> map = new HashMap<>();
//        if (this.admin_status != null && !this.admin_status.isEmpty()) {
//            System.out.println("Adding Admin Status to map: " + this.admin_status);
//            map.put("admin_status", this.admin_status);
//        }
//        if (this.interfaces != null) {
//            map.put("interfaces", this.interfaces);
//        }
//        if (this.load_balance_weight != null) {
//            map.put("load_balance_weight", this.load_balance_weight);
//        }
//        if (this.load_balance_mode != null) {
//            map.put("load_balance_mode", this.load_balance_mode);
//        }
//
//        return map;
//    }
//
//    // Method to handle dynamic attributes and set values
//    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {
//        Map<String, Object> map = new HashMap<>();
//        Map<String, String> attrMapping = new HashMap<>();
//
//        // Define attribute mappings
//        attrMapping.put("Admin Status", "admin_status");
//        attrMapping.put("Interfaces", "interfaces");
//        attrMapping.put("Load Balance Mode", "load_balance_mode");
//        attrMapping.put("Load Balance Weight", "load_balance_weight");
//
//        // Handle known attributes
//        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
//            String jsonFieldName = entry.getValue();
//            switch (jsonFieldName) {
//                case "admin_status":
//                    if (this.admin_status != null && !this.admin_status.isEmpty()) {
//                        System.out.println("Adding Admin Status: " + this.admin_status);
//                        map.put(jsonFieldName, convertToInt(this.admin_status));  // Convert admin_status to Integer
//                    }
//                    break;
//                case "interfaces":
//                    if (this.interfaces != null) {
//                        map.put(jsonFieldName, this.interfaces);
//                    }
//                    break;
//                case "load_balance_mode":
//                    if (this.load_balance_mode != null) {
//                        map.put(jsonFieldName, this.load_balance_mode);
//                    }
//                    break;
//                case "load_balance_weight":
//                    if (this.load_balance_weight != null) {
//                        map.put(jsonFieldName, this.load_balance_weight);
//                    }
//                    break;
//            }
//        }
//
//        // Handle dynamic attributes
//        Map<String, Object> combinedMap = new HashMap<>();
//        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
//            String attr_name = entry.getKey();
//            Object value = entry.getValue();
//            if (attrMapping.containsKey(attr_name)) {
//                String actualFieldName = attrMapping.get(attr_name);
//                combinedMap.put(actualFieldName, value);
//                map.put(actualFieldName, value);
//            }
//        }
//
//        return combinedMap;
//    }
//}







package com.gsnms.server.dto.advanceResponse.elag;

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
public class ElagConfigListDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Admin Status")
    private String admin_status;  // Stored as a String, but can be converted from Integer if needed

    @JsonProperty(value = "Interfaces")
    private Object interfaces;

    @JsonProperty(value = "Load Balance Weight")
    private String load_balance_weight;

    @JsonProperty(value = "Load Balance Mode")
    private String load_balance_mode;

    @JsonProperty(value = "Is Dynamic Or Elastic")
    private String is_dynamic_or_elastic;

    // Helper method to convert Object to Integer safely
    private Integer convertToInt(Object value) {
        if (value instanceof String) {
            try {
                return Integer.parseInt((String) value);
            } catch (NumberFormatException e) {
                return 0; // Return 0 on invalid conversion
            }
        } else if (value instanceof Integer) {
            return (Integer) value;
        }
        return 0;
    }

    // Constructor that initializes from a Map
    public ElagConfigListDTO(Map<String, Object> stringObjectMap) {

        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

        if (stringObjectMap.containsKey("admin_status")) {
            Object adminStatusValue = stringObjectMap.get("admin_status");
            this.admin_status = String.valueOf(adminStatusValue);  // Convert any type to String
        } else if (stringObjectMap.containsKey("Admin Status")) {
            Object adminStatusValue = stringObjectMap.get("Admin Status");
            this.admin_status = String.valueOf(adminStatusValue);  // Convert any type to String
        }

        if (stringObjectMap.containsKey("interfaces")) {
            this.interfaces = stringObjectMap.get("interfaces");
        } else if (stringObjectMap.containsKey("Interfaces")) {
            this.interfaces = stringObjectMap.get("Interfaces");
        }

        if (stringObjectMap.containsKey("load_balance_weight")) {
            this.load_balance_weight = advanceCommonUtils.convertToValue(stringObjectMap.get("load_balance_weight"));
        } else if (stringObjectMap.containsKey("Load Balance Weight")) {
            this.load_balance_weight = advanceCommonUtils.convertToValue(stringObjectMap.get("Load Balance Weight"));
        }

        if (stringObjectMap.containsKey("load_balance_mode")) {
            this.load_balance_mode = advanceCommonUtils.convertToValue(stringObjectMap.get("load_balance_mode"));
        } else if (stringObjectMap.containsKey("Load Balance Mode")) {
            this.load_balance_mode = advanceCommonUtils.convertToValue(stringObjectMap.get("Load Balance Mode"));
        }

        if (stringObjectMap.containsKey("is_dynamic_or_elastic")) {
            this.is_dynamic_or_elastic = advanceCommonUtils.convertToValue(stringObjectMap.get("is_dynamic_or_elastic"));

        } else if (stringObjectMap.containsKey("Is Dynamic Or Elastic")) {
            this.is_dynamic_or_elastic = advanceCommonUtils.convertToValue(stringObjectMap.get("Is Dynamic Or Elastic"));
        }


    }

    // Method to convert the DTO to a Map
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.admin_status != null && !this.admin_status.isEmpty()) {
            System.out.println("Adding Admin Status to map: " + this.admin_status);
            Integer adminStatusInt = Integer.parseInt(this.admin_status);
            map.put("admin_status", adminStatusInt);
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

        if (this.is_dynamic_or_elastic != null) {
            map.put("is_dynamic_or_elastic", this.is_dynamic_or_elastic);
        }

        return map;
    }

    // Method to handle dynamic attributes and set values
    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {
        Map<String, Object> map = new HashMap<>();
        Map<String, String> attrMapping = new HashMap<>();

        // Define attribute mappings
        attrMapping.put("Admin Status", "admin_status");
        attrMapping.put("Interfaces", "interfaces");
        attrMapping.put("Load Balance Mode", "load_balance_mode");
        attrMapping.put("Load Balance Weight", "load_balance_weight");
        attrMapping.put("Is Dynamic Or Elastic", "is_dynamic_or_elastic");

        // Handle known attributes
        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String jsonFieldName = entry.getValue();
            switch (jsonFieldName) {
                case "admin_status":
                    if (this.admin_status != null && !this.admin_status.isEmpty()) {
                        System.out.println("Adding Admin Status: " + this.admin_status);
                        map.put(jsonFieldName, convertToInt(this.admin_status));  // Convert admin_status to Integer
                    }
                    break;
                case "interfaces":
                    if (this.interfaces != null) {
                        map.put(jsonFieldName, this.interfaces);
                    }
                    break;
                case "load_balance_mode":
                    if (this.load_balance_mode != null) {
                        map.put(jsonFieldName, this.load_balance_mode);
                    }
                    break;
                case "load_balance_weight":
                    if (this.load_balance_weight != null) {
                        map.put(jsonFieldName, this.load_balance_weight);
                    }

                case "is_dynamic_or_elastic":
                    if (this.is_dynamic_or_elastic != null) {
                        map.put(jsonFieldName, this.is_dynamic_or_elastic);
                    }
                    break;
            }
        }

        // Handle dynamic attributes
        Map<String, Object> combinedMap = new HashMap<>();
        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String attr_name = entry.getKey();
            Object value = entry.getValue();
            if (attrMapping.containsKey(attr_name)) {
                String actualFieldName = attrMapping.get(attr_name);
                combinedMap.put(actualFieldName, value);
                map.put(actualFieldName, value);
            }
        }

        return combinedMap;
    }
}

