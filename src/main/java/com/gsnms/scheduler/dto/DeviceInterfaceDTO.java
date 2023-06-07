package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.scheduler.entity.DevicesEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceInterfaceDTO {

    @JsonProperty("name")
    private String name;

    @JsonProperty("port-speed")
    private String portSpeed;

    @JsonProperty("operation-status")
    private String operationStatus;

    @JsonProperty("admin-status")
    private String adminStatus;

    @JsonProperty("lanes")
    private String lanes;

    @JsonProperty("alias")
    private String alias;

    @JsonProperty("in-octets")
    private Long inOctets;

    @JsonProperty("in-unicast-pkts")
    private Long inUnicastPkts;

    @JsonProperty("in-broadcast-pkts")
    private Long inBroadcastPkts;

    @JsonProperty("in-multicast-pkts")
    private Long inMulticastPkts;

    @JsonProperty("in-discards")
    private Long inDiscards;

    @JsonProperty("in-errors")
    private Long inErrors;

    @JsonProperty("in-unknown-protos")
    private Long inUnknownProtos;

    @JsonProperty("out-octets")
    private Long outOctets;

    @JsonProperty("out-unicast-pkts")
    private Long outUnicastPkts;

    @JsonProperty("out-broadcast-pkts")
    private Long outBroadcastPkts;

    @JsonProperty("out-multicast-pkts")
    private Long outMulticastPkts;

    @JsonProperty("out-discards")
    private Long outDiscards;

    @JsonProperty("out-errors")
    private Long outErrors;

    private String deviceId;

    public DeviceInterfaceDTO(JSONObject interfaceObj) {
        this.name = interfaceObj.get("name").toString();
        this.portSpeed = interfaceObj.has("ethernet") ? interfaceObj.getJSONObject("ethernet").getJSONObject("state").get("speed").toString() : null;
        this.operationStatus = interfaceObj.has("state") ? interfaceObj.getJSONObject("state").get("oper-status").toString() : null;
        this.adminStatus = interfaceObj.has("state") ? interfaceObj.getJSONObject("state").get("admin-status").toString() : null;
        this.lanes = interfaceObj.has("state") ? interfaceObj.getJSONObject("state").get("lanes").toString() : null;
        this.alias = interfaceObj.has("state") ? interfaceObj.getJSONObject("state").get("alias").toString() : null;
        this.inOctets = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("in-octets").toString()) : null;
        this.inUnicastPkts = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("in-unicast-pkts").toString()) : null;
        this.inBroadcastPkts = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("in-broadcast-pkts").toString()) : null;
        this.inMulticastPkts = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("in-multicast-pkts").toString()) : null;
        this.inDiscards = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("in-discards").toString()) : null;
        this.inErrors = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("in-errors").toString()) : null;
        this.inUnknownProtos = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("in-unknown-protos").toString()) : null;
        this.outOctets = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("out-octets").toString()) : null;
        this.outUnicastPkts = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("out-unicast-pkts").toString()) : null;
        this.outBroadcastPkts = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("out-broadcast-pkts").toString()) : null;
        this.outMulticastPkts = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("out-multicast-pkts").toString()) : null;
        this.outDiscards = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("out-discards").toString()) : null;
        this.outErrors = interfaceObj.has("state") ? Long.valueOf(interfaceObj.getJSONObject("state").getJSONObject("counters").get("out-errors").toString()) : null;
    }

    public DeviceInterfaceDTO(JSONObject interfaceObj1, String deviceId) {
        this.name = interfaceObj1.get("name").toString();
        this.portSpeed = interfaceObj1.getJSONObject("openconfig-if-ethernet:ethernet").getJSONObject("config").get("port-speed").toString();
        this.operationStatus = interfaceObj1.getJSONObject("state").get("oper-status").toString();
        this.adminStatus = interfaceObj1.getJSONObject("state").get("admin-status").toString();
        this.deviceId = deviceId;
    }

    public DeviceInterfaceDTO(JSONObject interfaceObj1, DevicesEntity device) {
        this.name = interfaceObj1.get("name").toString();
        this.portSpeed = interfaceObj1.getJSONObject("ethernet").getJSONObject("extended-ethernet").getJSONObject("state").get("default-speed").toString();
        this.operationStatus = interfaceObj1.getJSONObject("state").get("oper-status").toString();
        this.adminStatus = interfaceObj1.getJSONObject("state").get("admin-status").toString();
        this.deviceId = device.getDeviceId();
    }
}

