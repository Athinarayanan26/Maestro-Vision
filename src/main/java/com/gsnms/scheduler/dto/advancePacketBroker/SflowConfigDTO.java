package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor


public class SflowConfigDTO {
    private int version;
    private int sflowEnable;
    private int sflowFlowDropEnable;
    private String srcIp;
    private String dstIp;
    private int srcPort;
    private int dstPort;
    private String smac;
    private String dmac;

    // Array to store extracted values
    private List<String> IntfList;
    private int IntfCount;

    public SflowConfigDTO() {
        List<String> IntfList = new ArrayList<>();
        IntfCount = 0;
    }

    public void get(JSONObject jsonObject) {
        this.version = jsonObject.optInt("version", 0);
        this.sflowEnable = jsonObject.optInt("sflow_enable", 0);
        this.sflowFlowDropEnable = jsonObject.optInt("sflow_flow_drop_enable", 0);
        this.srcIp = jsonObject.optString("src_ip", "");
        this.dstIp = jsonObject.optString("dst_ip", "");
        this.srcPort = jsonObject.optInt("src_port", 0);
        this.dstPort = jsonObject.optInt("dst_port", 0);
        this.smac = jsonObject.optString("smac", "");
        this.dmac = jsonObject.optString("dmac", "");

        parseIntflist(jsonObject);
    }

    private void parseIntflist(JSONObject jsonObject) {

        String substring = "/sflow/config/";


        // Iterate over the keys of the JSONObject
        for (String key : jsonObject.keySet()) {
            // Get the value associated with the key
            String value = jsonObject.getString(key);

            // Find the start index of the substring in the value
            int index = value.indexOf(substring);

            // Extract the part after the substring
            if (index != -1) {
                String extractedValue = value.substring(index + substring.length());
                IntfList.add(extractedValue);
            }
        }
    }

    public int getIntfCount() {
        return IntfList.size();
    }

    public List<String> getIntfList() {
        return IntfList;
    }
}