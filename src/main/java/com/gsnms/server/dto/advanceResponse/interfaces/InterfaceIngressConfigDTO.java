package com.gsnms.server.dto.advanceResponse.interfaces;

import com.arangodb.springframework.annotation.ArangoId;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.springframework.data.annotation.Id;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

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
    private Object decode_vxlan_port;  //these two not in the doc will check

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

    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "0";
    }

    public Object toPutMap() {
        Map<String, Object> map = new HashMap<>();

        System.out.println("mapping");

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
            map.put("Vlan Access List", this.vlan_access_list);
        }
        if (this.rule_group != null) {
            map.put("Rule Group", this.rule_group);
        }
        if (this.rule_to_action != null) {
            map.put("Rule To Action", this.rule_to_action);
        }
        if (this.accept_no_vlan != null) {
            map.put("Accept No Vlan", this.accept_no_vlan);
        }

        return map;
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {

        System.out.println("attributesssssss"+dynamicAttributesvalue);

        Map<String, Object> resultMap = new HashMap<>();
        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key & value" + key + "," + value);
            //    System.out.println("valueeeeeeedynamicAttributes"+dynamicAttributes);
            resultMap = new HashMap<>();
            if (key.equals("Acl Rule Group")) {
                System.out.println("acl_rule_group");
                resultMap.put("acl_rule_group", value);
            } else if (key.equals("Decode Vxlan Port")) {
                System.out.println("decode_vxlan_port");
                resultMap.put("decode_vxlan_port", value);
            } else if (key.equals("Default Action Id")) {
                System.out.println("default_action_id");
                resultMap.put("default_action_id", value);
            } else if (key.equals("Tuple Mode")) {
                System.out.println("tuple_mode");
                resultMap.put("tuple_mode", value);
            } else if (key.equals("Vlan Access List")) {
                System.out.println("vlan_access_list");
                resultMap.put("vlan_access_list", value);
            }else if (key.equals("Rule Group")) {
                System.out.println("rule_group");
                resultMap.put("rule_group", value);
            }else if (key.equals("Rule To Action")) {
                System.out.println("rule_to_action");
                resultMap.put("rule_to_action", value);
            }else if (key.equals("Accept No Vlan")) {
                System.out.println("accept_no_vlan");
                resultMap.put("accept_no_vlan", value);
            }
        }
        System.out.println("mapping resut"+resultMap);
        return resultMap;
    }

}
