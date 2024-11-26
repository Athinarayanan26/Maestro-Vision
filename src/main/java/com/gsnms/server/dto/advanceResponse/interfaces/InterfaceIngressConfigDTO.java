package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceIngressConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Acl Rule Group")
    private String acl_rule_group;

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

    // Constructor for mapping JSON object to DTO
    public InterfaceIngressConfigDTO(Map<String, Object> jsonObject) {
        this.acl_rule_group = getStringFromMap(jsonObject, "acl_rule_group");
        this.decode_vxlan_port = jsonObject.getOrDefault("decode_vxlan_port", null);
        this.default_action_id = jsonObject.getOrDefault("default_action_id", "0");
        this.tuple_mode = jsonObject.getOrDefault("tuple_mode", "false");
        this.vlan_access_list = jsonObject.getOrDefault("vlan_access_list", "0");
        this.rule_group = jsonObject.getOrDefault("rule_group", "1");
        this.rule_to_action = jsonObject.getOrDefault("rule_to_action", "0");
        this.accept_no_vlan = jsonObject.getOrDefault("accept_no_vlan", "true");
    }

    // Helper to safely extract strings from the map
    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "0";
    }

    // Convert DTO to PUT map
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.acl_rule_group != null) map.put("acl_rule_group", this.acl_rule_group);
        if (this.decode_vxlan_port != null) map.put("decode_vxlan_port", this.decode_vxlan_port);
        if (this.default_action_id != null) map.put("default_action_id", this.default_action_id);
        if (this.tuple_mode != null) map.put("tuple_mode", this.tuple_mode);
        if (this.vlan_access_list != null) map.put("vlan_access_list", this.vlan_access_list);
        if (this.rule_group != null) map.put("rule_group", this.rule_group);
        if (this.rule_to_action != null) map.put("rule_to_action", this.rule_to_action);
        if (this.accept_no_vlan != null) map.put("accept_no_vlan", this.accept_no_vlan);
        return map;
    }

    // Convert dynamic attributes to a map
    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        System.out.println("Attributes to map: " + dynamicAttributesvalue);
        Map<String, Object> resultMap = new HashMap<>();
        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("Processing key: " + key + ", value: " + value);

            switch (key) {
                case "Acl Rule Group":
                    resultMap.put("acl_rule_group", value);
                    break;
                case "Decode Vxlan Port":
                    resultMap.put("decode_vxlan_port", value);
                    break;
                case "Default Action ID":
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
                default:
                    System.out.println("Unhandled key: " + key);
                    break;
            }
        }
        System.out.println("Resulting map: " + resultMap);
        return resultMap;
    }
}
