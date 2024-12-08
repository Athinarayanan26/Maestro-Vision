//package com.gsnms.server.dto.advanceResponse.ingress;
//
//import com.fasterxml.jackson.annotation.JsonProperty;
//import org.json.JSONArray;
//
//import java.lang.reflect.Array;
//import java.util.ArrayList;
//import java.util.HashMap;
//import java.util.List;
//import java.util.Map;
//
//public class IngressIngressConfigDTO {
////    @JsonInclude(JsonInclude.Include.NON_NULL)
////    private String deviceId;
////    @JsonInclude(JsonInclude.Include.NON_NULL)
////    private Boolean isUpdate;
//
//    @JsonProperty(value = "Acl Rule Group")
//    private Array acl_rule_group;
//
//    @JsonProperty(value = "Decode Vxlan Port")
//    private Object decode_vxlan_port;  //these two not in the doc will check
//
//    @JsonProperty(value = "Default Action ID")
//    private Object default_action_id;
//
//    @JsonProperty(value = "Tuple Mode")
//    private Object tuple_mode;
//
//    @JsonProperty(value = "Vlan Access List")
//    private Object vlan_access_list;
//
//    @JsonProperty(value = "Rule Group")
//    private Object rule_group;
//
//    @JsonProperty(value = "Rule To Action")
//    private Object rule_to_action;
//
//    @JsonProperty(value = "Accept No Vlan")
//    private Object accept_no_vlan;
//
//
//    public IngressIngressConfigDTO() {}
//
//    public IngressIngressConfigDTO(Map<String, Object> jsonObject) {
//
//        //this.acl_rule_group = getStringFromMap(jsonObject, "acl_rule_group");
//        this.acl_rule_group = getArrayFromMap(jsonObject, "acl_rule_group");
//
//        this.decode_vxlan_port = jsonObject.getOrDefault("decode_vxlan_port", null);
//
//        this.default_action_id =jsonObject.getOrDefault("default_action_id", "0");
//        this.tuple_mode = jsonObject.getOrDefault("tuple_mode","false");
//        this.vlan_access_list =jsonObject.getOrDefault("vlan_access_list", "0");
//        this.rule_group = jsonObject.getOrDefault("rule_group","1");
//        this.rule_to_action =jsonObject.getOrDefault("rule_to_action", "0");
//        this.accept_no_vlan = jsonObject.getOrDefault("accept_no_vlan","true");
//
//    }
//
//    private String getStringFromMap(Map<String, Object> map, String key) {
//        return map.containsKey(key) ? String.valueOf(map.get(key)) : "0";
//    }
//
//    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
//
//        System.out.println("attributesssssss"+dynamicAttributesvalue);
//
//        Map<String, Object> resultMap = new HashMap<>();
//        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
//            String key = entry.getKey();
//            Object value = entry.getValue();
//            System.out.println("key & value" + key + "," + value);
//            //    System.out.println("valueeeeeeedynamicAttributes"+dynamicAttributes);
//            resultMap = new HashMap<>();
//            if (key.equals("Acl Rule Group")) {
//                System.out.println("acl_rule_group");
//                resultMap.put("acl_rule_group", value);
//            } else if (key.equals("Decode Vxlan Port")) {
//                System.out.println("decode_vxlan_port");
//                resultMap.put("decode_vxlan_port", value);
//            } else if (key.equals("Default Action Id")) {
//                System.out.println("default_action_id");
//                resultMap.put("default_action_id", value);
//            } else if (key.equals("Tuple Mode")) {
//                System.out.println("tuple_mode");
//                resultMap.put("tuple_mode", value);
//            } else if (key.equals("Vlan Access List")) {
//                System.out.println("vlan_access_list");
//                resultMap.put("vlan_access_list", value);
//            }else if (key.equals("Rule Group")) {
//                System.out.println("rule_group");
//                resultMap.put("rule_group", value);
//            }else if (key.equals("Rule To Action")) {
//                System.out.println("rule_to_action");
//                resultMap.put("rule_to_action", value);
//            }else if (key.equals("Accept No Vlan")) {
//                System.out.println("accept_no_vlan");
//                resultMap.put("accept_no_vlan", value);
//            }
//        }
//        System.out.println("mapping resut"+resultMap);
//        return resultMap;
//    }
//
//
//    public Object toPutMap() {
//        Map<String, Object> map = new HashMap<>();
//
//        System.out.println("mapping");
//
//        if (this.acl_rule_group != null) {
//            map.put("acl_rule_group", this.acl_rule_group);
//        }
//        if (this.decode_vxlan_port != null) {
//            map.put("decode_vxlan_port", this.decode_vxlan_port);
//        }
//        if (this.default_action_id != null) {
//            map.put("default_action_id", this.default_action_id);
//        }
//        if (this.tuple_mode != null) {
//            map.put("tuple_mode", this.tuple_mode);
//        }
//        if (this.vlan_access_list != null) {
//            map.put("Vlan Access List", this.vlan_access_list);
//        }
//        if (this.rule_group != null) {
//            map.put("Rule Group", this.rule_group);
//        }
//        if (this.rule_to_action != null) {
//            map.put("Rule To Action", this.rule_to_action);
//        }
//        if (this.accept_no_vlan != null) {
//            map.put("Accept No Vlan", this.accept_no_vlan);
//        }
//
//        return map;
//    }
//}


package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;
import org.json.JSONArray;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class IngressIngressConfigDTO {

    @JsonProperty(value = "Acl Rule Group")
    private List<Integer> acl_rule_group;

    @JsonProperty(value = "Decode Vxlan Port")
    private Object decode_vxlan_port;

    @JsonProperty(value = "Default Action ID")
    private Object default_action_id;

    @JsonProperty(value = "Tuple Mode")
    private Object tuple_mode;

    @JsonProperty(value = "Vlan Access List")
    private Object vlan_access_list;

    @JsonProperty(value = "Rule Group")
    private Object rule_group;

    @JsonProperty(value = "Rule To Action")
    private Object rule_to_action;

    @JsonProperty(value = "Accept No Vlan")
    private Object accept_no_vlan;

    public IngressIngressConfigDTO() {}

    public IngressIngressConfigDTO(Map<String, Object> jsonObject) {
        this.acl_rule_group = getArrayFromMap(jsonObject, "acl_rule_group");
        this.decode_vxlan_port = jsonObject.getOrDefault("decode_vxlan_port", null);
        this.default_action_id = jsonObject.getOrDefault("default_action_id", "0");
        this.tuple_mode = jsonObject.getOrDefault("tuple_mode", "false");
        this.vlan_access_list = jsonObject.getOrDefault("vlan_access_list", "0");
        this.rule_group = jsonObject.getOrDefault("rule_group", "1");
        this.rule_to_action = jsonObject.getOrDefault("rule_to_action", "0");
        this.accept_no_vlan = jsonObject.getOrDefault("accept_no_vlan", "true");
    }

    private List<Integer> getArrayFromMap(Map<String, Object> map, String key) {
        List<Integer> list = new ArrayList<>();
        if (map.containsKey(key) && map.get(key) instanceof List) {
            List<?> rawList = (List<?>) map.get(key);
            for (Object obj : rawList) {
                if (obj instanceof Number) {
                    list.add(((Number) obj).intValue());
                }
            }
        }
        return list;
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        Map<String, Object> resultMap = new HashMap<>();
        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            switch (key) {
                case "Acl Rule Group":
                    resultMap.put("acl_rule_group", value);
                    break;
                case "Decode Vxlan Port":
                    resultMap.put("decode_vxlan_port", value);
                    break;
                case "Default Action Id":
                    resultMap.put("default_action_id", value);
                    break;
                case "Tuple Mode":
                    resultMap.put("tuple_mode", value);
                    break;
                case "Vlan Access List":
                    resultMap.put("vlan_access_list", value);
                    break;
                case "Rule Group":
                    resultMap.put("rule_group", value);
                    break;
                case "Rule To Action":
                    resultMap.put("rule_to_action", value);
                    break;
                case "Accept No Vlan":
                    resultMap.put("accept_no_vlan", value);
                    break;
            }
        }
        return resultMap;
    }

    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.acl_rule_group != null) {
            map.put("acl_rule_group", this.acl_rule_group);
        }
        if (this.decode_vxlan_port != null) {
            map.put("decode_vxlan_port", this.decode_vxlan_port);
        }
        if (this.default_action_id != null) {
            map.put("default_action_id", this.default_action_id);
        }
        if (this.tuple_mode != null) {
            map.put("tuple_mode", this.tuple_mode);
        }
        if (this.vlan_access_list != null) {
            map.put("vlan_access_list", this.vlan_access_list);
        }
        if (this.rule_group != null) {
            map.put("rule_group", this.rule_group);
        }
        if (this.rule_to_action != null) {
            map.put("rule_to_action", this.rule_to_action);
        }
        if (this.accept_no_vlan != null) {
            map.put("accept_no_vlan", this.accept_no_vlan);
        }
        return map;
    }
}

