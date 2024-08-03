//package com.gsnms.scheduler.dto.advancePacketBroker;
//
//import com.arangodb.springframework.annotation.ArangoId;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//import org.json.JSONArray;
//import org.json.JSONObject;
//import org.springframework.data.annotation.Id;
//
//import java.util.List;
//import java.util.stream.Collectors;
//import java.util.stream.IntStream;
//
//@Data
//@AllArgsConstructor
//@NoArgsConstructor
//
//
//public class NetflowConfigDTO {
//
//    private int version;
//    private int netflowEnable;
//    private int netflowPacketEnable;
//    private String ingressInterface;
//    private String netflowSampleMode;
//    private int netflowSampleRateInterval;
//    private int repotDataCnt;
//    private int repotDataMinutes;
//    private List<String> srcIp;
//    private List<String> dstIpList;
//    private int srcPort;
//    private int dstPort;
//    private List<String> smac;
//    private int mode;
//    private List<String> dmacList;
//    private int netflowDataTimeout;
//    private int netflowDelayTimeout;
//    private int netflowTemplateTimeout;
//
//    public NetflowConfigDTO(JSONObject netflowConfigObj) {
//        this.version = netflowConfigObj.optInt("version", 0);
//        this.netflowEnable = netflowConfigObj.optInt("netflow_enable", 0);
//        this.netflowPacketEnable = netflowConfigObj.optInt("netflow_packet_enable", 0);
//        this.ingressInterface = netflowConfigObj.optString("ingress_interface","");
//        this.netflowSampleMode = netflowConfigObj.optString("netflow_sample_mode", "None");
//        this.netflowSampleRateInterval = netflowConfigObj.optInt("netflow_sample_rate_interval", 0);
//        this.repotDataCnt = netflowConfigObj.optInt("repot_data_cnt", 16384);
//        this.repotDataMinutes = netflowConfigObj.optInt("repot_data_minutes", 1);
//        this.srcIp = jsonArrayToStringList(netflowConfigObj.optJSONArray("src_ip"));
//        this.dstIpList = jsonArrayToStringList(netflowConfigObj.optJSONArray("dst_ip_list"));
//        this.srcPort = netflowConfigObj.optInt("src_port", 0);
//        this.dstPort = netflowConfigObj.optInt("dst_port", 0);
//        this.smac = jsonArrayToStringList(netflowConfigObj.optJSONArray("smac"));
//        this.mode = netflowConfigObj.optInt("mode", 0);
//        this.dmacList = jsonArrayToStringList(netflowConfigObj.optJSONArray("dmac_list"));
//        this.netflowDataTimeout = netflowConfigObj.optInt("netflow_data_timeout", 0);
//        this.netflowDelayTimeout = netflowConfigObj.optInt("netflow_delay_timeout", 0);
//        this.netflowTemplateTimeout = netflowConfigObj.optInt("netflow_template_timeout", 0);
//
//    }
//
//
//    private List<String> jsonArrayToStringList(JSONArray jsonArray) {
//        return jsonArray != null ? IntStream.range(0, jsonArray.length())
//                .mapToObj(jsonArray::optString)
//                .collect(Collectors.toList()) : null;
//    }
//}


package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.json.JSONArray;
import org.springframework.data.annotation.Id;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor


public class NetflowConfigDTO {
    private int version;
    private int netflowEnable;
    private int netflowPacketEnable;
    private String ingressInterface;
    private String netflowSampleMode;
    private int netflowSampleRateInterval;
    private int repotDataCnt;
    private int repotDataMinutes;
    private List<String> srcIp;
    private List<String> dstIpList;
    private int srcPort;
    private int dstPort;
    private List<String> smac;
    private int mode;
    private List<String> dmacList;
    private int netflowDataTimeout;
    private int netflowDelayTimeout;
    private int netflowTemplateTimeout;

    public NetflowConfigDTO (JSONObject netflowConfigObj) {
        this.version = netflowConfigObj.optInt("version", 0);
        this.netflowEnable = netflowConfigObj.optInt("netflow_enable", 0);
        this.netflowPacketEnable = netflowConfigObj.optInt("netflow_packet_enable", 0);
        this.ingressInterface = netflowConfigObj.optString("ingress_interface", "None");
        this.netflowSampleMode = netflowConfigObj.optString("netflow_sample_mode", "None");
        this.netflowSampleRateInterval = netflowConfigObj.optInt("netflow_sample_rate_interval", 0);
        this.repotDataCnt = netflowConfigObj.optInt("repot_data_cnt", 16384);
        this.repotDataMinutes = netflowConfigObj.optInt("repot_data_minutes", 1);
        this.srcIp = jsonArrayToStringList(netflowConfigObj.optJSONArray("src_ip"));
        this.dstIpList = jsonArrayToStringList(netflowConfigObj.optJSONArray("dst_ip_list"));
        this.srcPort = netflowConfigObj.optInt("src_port", 0);
        this.dstPort = netflowConfigObj.optInt("dst_port", 0);
        this.smac = jsonArrayToStringList(netflowConfigObj.optJSONArray("smac"));
        this.mode = netflowConfigObj.optInt("mode", 0);
        this.dmacList = jsonArrayToStringList(netflowConfigObj.optJSONArray("dmac_list"));
        this.netflowDataTimeout = netflowConfigObj.optInt("netflow_data_timeout", 0);
        this.netflowDelayTimeout = netflowConfigObj.optInt("netflow_delay_timeout", 0);
        this.netflowTemplateTimeout = netflowConfigObj.optInt("netflow_template_timeout", 0);
    }

    private List<String> jsonArrayToStringList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optString)
                .collect(Collectors.toList()) : null;
    }
}
