package com.gsnms.scheduler.dto.advancePacketBroker;

import com.gsnms.scheduler.service.connection.DeviceGetCallConnection;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor


public class SflowConfigDTO {
//    @Autowired
//    private DeviceGetCallConnection deviceGetCall;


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

    private List<String> cObj;

//    private SflowObjectsDTO sflowObj;

    public SflowConfigDTO(JSONObject jsonObject) {

    }

    public SflowConfigDTO(JSONObject jsonObject, String deviceId) {
        DeviceGetCallConnection deviceGetCall = new DeviceGetCallConnection();
        this.version = jsonObject.optInt("version", 0);
        this.sflowEnable = jsonObject.optInt("sflow_enable", 0);
        this.sflowFlowDropEnable = jsonObject.optInt("sflow_flow_drop_enable", 0);
        this.srcIp = jsonObject.optString("src_ip", "");
        this.dstIp = jsonObject.optString("dst_ip", "");
        this.srcPort = jsonObject.optInt("src_port", 0);
        this.dstPort = jsonObject.optInt("dst_port", 0);
        this.smac = jsonObject.optString("smac", "");
        this.dmac = jsonObject.optString("dmac", "");

//        JSONObject sflowIntfaceObj = jsonObject.getJSONObject("interface_id");
//        this.sflowInterface = SflowInterfaceDTO.getInterfaceList(sflowIntfaceObj);

      //  List<String> cObj = this.deviceGetCall.getSflowCObj(deviceId);
        this.cObj = deviceGetCall.getSflowCObj(deviceId);
        System.out.println("------------------printing C1------------------" + cObj);

    }


    private List<String> jsonArrayToStringList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optString)
                .collect(Collectors.toList()) : null;
    }
}
