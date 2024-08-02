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


public class SflowConfigDTO {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private int version;
    private int sflowEnable;
    private int sflowFlowDropEnable;
    private String srcIp;
    private String dstIp;
    private int srcPort;
    private int dstPort;
    private String smac;
    private String dmac;
    private List<String> interfaceId;

    public SflowConfigDTO(JSONObject sflowConfigObj) {
    }

    public SflowConfigDTO SflowConfigDTO (JSONObject jsonObject) {
        SflowConfigDTO sflowconfig = new SflowConfigDTO();
        sflowconfig.version = jsonObject.optInt("version", 0);
        sflowconfig.sflowEnable = jsonObject.optInt("sflow_enable", 0);
        sflowconfig.sflowFlowDropEnable = jsonObject.optInt("sflow_flow_drop_enable", 0);
        sflowconfig.srcIp = jsonObject.optString("src_ip", "");
        sflowconfig.dstIp = jsonObject.optString("dst_ip", "");
        sflowconfig.srcPort = jsonObject.optInt("src_port", 0);
        sflowconfig.dstPort = jsonObject.optInt("dst_port", 0);
        sflowconfig.smac = jsonObject.optString("smac", "");
        sflowconfig.dmac = jsonObject.optString("dmac", "");
        sflowconfig.interfaceId = jsonArrayToStringList(jsonObject.optJSONArray("interface_id"));
        return sflowconfig;

    }

    private List<String> jsonArrayToStringList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optString)
                .collect(Collectors.toList()) : null;
    }
}
