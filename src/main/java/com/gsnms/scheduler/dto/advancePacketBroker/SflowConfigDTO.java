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
    private SflowInterfaceDTO sflowInterface;

    private SflowObjectsDTO C1;


    public SflowConfigDTO(JSONObject jsonObject) {
        this.version = jsonObject.optInt("version", 0);
        this.sflowEnable = jsonObject.optInt("sflow_enable", 0);
        this.sflowFlowDropEnable = jsonObject.optInt("sflow_flow_drop_enable", 0);
        this.srcIp = jsonObject.optString("src_ip", "");
        this.dstIp = jsonObject.optString("dst_ip", "");
        this.srcPort = jsonObject.optInt("src_port", 0);
        this.dstPort = jsonObject.optInt("dst_port", 0);
        this.smac = jsonObject.optString("smac", "");
        this.dmac = jsonObject.optString("dmac", "");

        JSONObject interfaceObj = jsonObject.getJSONObject("interface_id");
        this.sflowInterface = SflowInterfaceDTO.getInterfaceList(interfaceObj);



        //c1 ..., rest template
        //extract the key and store it...
        //check interface_id
        //

    }


    public SflowConfigDTO(JSONObject sflowConfigObj, JSONObject sflowConfigCObjects, String deviceId) {
        this.version = sflowConfigObj.optInt("version", 0);
        this.sflowEnable = sflowConfigObj.optInt("sflow_enable", 0);
        this.sflowFlowDropEnable = sflowConfigObj.optInt("sflow_flow_drop_enable", 0);
        this.srcIp = sflowConfigObj.optString("src_ip", "");
        this.dstIp = sflowConfigObj.optString("dst_ip", "");
        this.srcPort = sflowConfigObj.optInt("src_port", 0);
        this.dstPort = sflowConfigObj.optInt("dst_port", 0);
        this.smac = sflowConfigObj.optString("smac", "");
        this.dmac = sflowConfigObj.optString("dmac", "");

        JSONObject cValueJObj = sflowConfigCObjects.getJSONObject("C1");
        this.C1 = SflowObjectsDTO.getCList(cValueJObj);


    }



}
