package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.json.JSONArray;
import org.springframework.data.annotation.Id;

import java.util.List;

import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceIngressConfigDTO {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private int aclRuleGroup;
    private List<Integer> decodeVxlanPort;
    private int defaultActionId;
    private int tupleMode;

    public InterfaceIngressConfigDTO(JSONObject jsonObject) {
        if (jsonObject != null) {
            this.aclRuleGroup = jsonObject.optInt("acl_rule_group", 0);
            this.decodeVxlanPort = jsonArrayToIntegerList(jsonObject.optJSONArray("decode_vxlan_port"));
            this.defaultActionId = jsonObject.optInt("default_action_id", 0);
            this.tupleMode = jsonObject.optInt("tuple_mode", 0);
        }
    }

    private List<Integer> jsonArrayToIntegerList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optInt)
                .collect(Collectors.toList()) : null;
    }
}
