package com.gsnms.server.dto.advanceResponse.interfaces;

import com.arangodb.springframework.annotation.ArangoId;
import com.fasterxml.jackson.annotation.JsonProperty;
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
public class InterfaceIngressConfigDTO {

    @JsonProperty(value = "Acl Rule Group")
    private String acl_rule_group;

    @JsonProperty(value = "Decode Vxlan Port")
    private Object decode_vxlan_port;

    @JsonProperty(value = "Default Action ID")
    private String default_action_id;

    @JsonProperty(value = "Tuple Mode")
    private String tuple_mode;

    public InterfaceIngressConfigDTO(Map<String, Object> jsonObject) {

        this.acl_rule_group = getStringFromMap(jsonObject, "acl_rule_group");
        this.decode_vxlan_port = jsonObject.getOrDefault("decode_vxlan_port", null);
        this.default_action_id = getStringFromMap(jsonObject, "default_action_id");
        this.tuple_mode = getStringFromMap(jsonObject, "tuple_mode");

    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "0";
    }
}
