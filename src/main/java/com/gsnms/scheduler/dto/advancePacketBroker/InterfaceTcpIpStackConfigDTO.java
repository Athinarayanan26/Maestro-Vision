package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceTcpIpStackConfigDTO {
    private String macAddr;
    private List<String> serverIpList;
    private boolean tcpIpStackOn;

    public InterfaceTcpIpStackConfigDTO(JSONObject jsonObject) {
        if (jsonObject != null) {
            this.macAddr = jsonObject.optString("mac_addr", "");
            this.serverIpList = jsonArrayToStringList(jsonObject.optJSONArray("server_ip_list"));
            this.tcpIpStackOn = jsonObject.optBoolean("tcpip_stack_on", false);
        }
    }

    private List<String> jsonArrayToStringList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optString)
                .collect(Collectors.toList()) : null;
    }
}
