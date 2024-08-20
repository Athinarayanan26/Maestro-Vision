package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor


public class NetflowConfigDTO {
    @JsonProperty(value = "Version")
    private String Version;
    @JsonProperty(value = "Netflow Enable")
    private String NetflowEnable;
    @JsonProperty(value = "Netflow Packet Enable")
    private String NetflowPacketEnable;
    @JsonProperty(value = "Ingress Interface")
    private String IngressInterface;
    @JsonProperty(value = "Netflow Sample Mode")
    private String NetflowSampleMode;
    @JsonProperty(value = "Netflow Sample Rate Interval")
    private String NetflowSampleRateInterval;
    @JsonProperty(value = "Repot Data Cnt")
    private String RepotDataCnt;
    @JsonProperty(value = "Repot Data Minutes")
    private String RepotDataMinutes;
    @JsonProperty(value = "Source Ip")
    private Object SrcIp;
    @JsonProperty(value = "Destination Ip List")
    private Object DstIpList;
    @JsonProperty(value = "Source Port")
    private String SrcPort;
    @JsonProperty(value = "Destination Port")
    private String DstPort;
    @JsonProperty(value = "Source Mac")
    private Object Smac;
    @JsonProperty(value = "Mode")
    private String Mode;
    @JsonProperty(value = "Destination Mac List")
    private Object DmacList;
    @JsonProperty(value = "Netflow Data Timeout")
    private String NetflowDataTimeout;
    @JsonProperty(value = "Netflow Delay Timeout")
    private String NetflowDelayTimeout;
    @JsonProperty(value = "Netflow Template Timeout")
    private String NetflowTemplateTimeout;

    public NetflowConfigDTO(Map<String, Object> netflowMap) {
        this.Version = netflowMap.containsKey("version") ? String.valueOf(netflowMap.get("version")) : "0";
        this.NetflowEnable = netflowMap.containsKey("netflowEnable") ? String.valueOf(netflowMap.get("netflowEnable")) : "0";
        this.NetflowPacketEnable = netflowMap.containsKey("netflowPacketEnable") ? String.valueOf(netflowMap.get("netflowPacketEnable")) : "0";
        this.IngressInterface = netflowMap.containsKey("ingressInterface") ? String.valueOf(netflowMap.get("ingressInterface")) : "0";
        this.NetflowSampleMode = netflowMap.containsKey("netflowSampleMode") ? String.valueOf(netflowMap.get("netflowSampleMode")) : "0";
        this.NetflowSampleRateInterval = netflowMap.containsKey("netflowSampleRateInterval") ? String.valueOf(netflowMap.get("netflowSampleRateInterval")) : "0";
        this.RepotDataCnt = netflowMap.containsKey("repotDataCnt") ? String.valueOf(netflowMap.get("repotDataCnt")) : "0";
        this.RepotDataMinutes = netflowMap.containsKey("repotDataMinutes") ? String.valueOf(netflowMap.get("repotDataMinutes")) : "0";
        this.SrcIp = netflowMap.containsKey("srcIp") ? String.valueOf(netflowMap.get("srcIp")) : "0";
        this.DstIpList = netflowMap.containsKey("dstIpList") ? String.valueOf(netflowMap.get("dstIpList")) : "0";
        this.SrcPort = netflowMap.containsKey("srcPort") ? String.valueOf(netflowMap.get("srcPort")) : "0";
        this.DstPort = netflowMap.containsKey("dstPort") ? String.valueOf(netflowMap.get("dstPort")) : "0";
        this.Smac = netflowMap.containsKey("smac") ? String.valueOf(netflowMap.get("smac")) : "0";
        this.Mode = netflowMap.containsKey("mode") ? String.valueOf(netflowMap.get("mode")) : "0";
        this.DmacList = netflowMap.containsKey("dmacList") ? String.valueOf(netflowMap.get("dmacList")) : "0";
        this.NetflowDataTimeout = netflowMap.containsKey("netflowDataTimeout") ? String.valueOf(netflowMap.get("netflowDataTimeout")) : "0";
        this.NetflowDelayTimeout = netflowMap.containsKey("netflowDelayTimeout") ? String.valueOf(netflowMap.get("netflowDelayTimeout")) : "0";
        this.NetflowTemplateTimeout = netflowMap.containsKey("netflowTemplateTimeout") ? String.valueOf(netflowMap.get("netflowTemplateTimeout")) : "0";

    }


}
