package com.gsnms.server.dto.advanceResponse.interfaces;

import com.arangodb.springframework.annotation.ArangoId;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.springframework.data.annotation.Id;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class InterfaceIngressConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Acl Rule Group")
    private Integer acl_rule_group;

    @JsonProperty(value = "Decode Vxlan Port")
    private Object decode_vxlan_port;  //these two not in the doc will check

    @JsonProperty(value = "Default Action ID")
    private Integer default_action_id;

    @JsonProperty(value = "Tuple Mode")
    private Integer tuple_mode;

    @JsonProperty(value = "Vlan Access List")
    private Object vlan_access_list;

    @JsonProperty(value = "Rule Group")
    private Object rule_group;

    @JsonProperty(value = "Rule To Action")
    private Object rule_to_action;

    @JsonProperty(value = "Accept No Vlan")
    private Object accept_no_vlan;


    public InterfaceIngressConfigDTO(Map<String, Object> jsonObject) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

        this.acl_rule_group = jsonObject.containsKey("acl_rule_group")
                ? advanceCommonUtils.convertToInt(jsonObject.get("acl_rule_group"))
                : null;
        this.decode_vxlan_port = jsonObject.getOrDefault("decode_vxlan_port", null);

        this.default_action_id =jsonObject.containsKey("default_action_id")
                ? advanceCommonUtils.convertToInt(jsonObject.get("default_action_id"))
                : null;
        this.tuple_mode = jsonObject.containsKey("tuple_mode")
                ? advanceCommonUtils.convertToInt(jsonObject.get("tuple_mode"))
                : null;
        this.vlan_access_list =jsonObject.getOrDefault("vlan_access_list", "0");
        this.rule_group = jsonObject.getOrDefault("rule_group","1");
        this.rule_to_action =jsonObject.getOrDefault("rule_to_action", "0");
        this.accept_no_vlan = jsonObject.getOrDefault("accept_no_vlan","true");

    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "0";
    }
}
