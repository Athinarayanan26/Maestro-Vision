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

    private  String deviceId;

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
    

    private String mtu;

    private String interfaceType;

    private Boolean autoNegotiate;

    private String speed;

    private String fec;

    private Boolean isPIU;

    private String osVersion;

    private String description;

    private String ipAddress;

    private String ipv6Address;

    private String berPeriod;

    private String ch1Frequency;

    private String netifyLoopbackType;

    private String modulationFormat;

    private String outputPower;

    private String prbsType;

    private String pulseShaping;

    private Boolean txDisable;

    private String txLaserFrequency;

    private String signalRate;

    private String loopback;

    private String fecType;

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
        this.ipAddress =interfaceObj.has("ipv4") ? interfaceObj.getJSONObject("ipv4").getJSONObject("state").get("dhcp-ip-adddress").toString() : null;
        this.ipv6Address = interfaceObj.getJSONObject("ethernet").has("addresses")  ? interfaceObj.getJSONObject("ethernet").getJSONObject("addresses").get("ipv6-address").toString() : null;

        if (interfaceObj.has("ethernet")) {
            this.mtu = interfaceObj.getJSONObject("ethernet").getJSONObject("state").get("mtu").toString();
            this.interfaceType = interfaceObj.getJSONObject("ethernet").getJSONObject("state").has("interface-type") ? interfaceObj.getJSONObject("ethernet").getJSONObject("state").get("interface-type").toString() : null;
            this.autoNegotiate = interfaceObj.getJSONObject("ethernet").getJSONObject("auto-negotiate").getJSONObject("state").get("enabled").toString().equalsIgnoreCase("false") ? false : true;
            this.speed = interfaceObj.getJSONObject("ethernet").getJSONObject("state").get("speed").toString();
            this.fec = interfaceObj.getJSONObject("ethernet").getJSONObject("state").has("fec")  ? interfaceObj.getJSONObject("ethernet").getJSONObject("state").get("fec").toString() : null;
        }
        this.alias = interfaceObj.getJSONObject("state").has("alias") ? interfaceObj.getJSONObject("state").get("alias").toString() : "";
        this.isPIU = this.alias.toLowerCase().startsWith("piu") ? true : false;
        if (interfaceObj.has("network-interface")) {
            this.berPeriod = interfaceObj.getJSONObject("network-interface").get("ber-period").toString();
            this.ch1Frequency = interfaceObj.getJSONObject("network-interface").get("ch1-freq").toString();
            this.netifyLoopbackType = interfaceObj.getJSONObject("network-interface").get("loopback-type").toString();
            this.modulationFormat = interfaceObj.getJSONObject("network-interface").get("modulation-format").toString();
            this.outputPower = interfaceObj.getJSONObject("network-interface").get("output-power").toString();
            this.prbsType = interfaceObj.getJSONObject("network-interface").get("prbs-type").toString();
            this.pulseShaping = interfaceObj.getJSONObject("network-interface").get("pulse-shaping-tx").toString();
            this.txDisable = interfaceObj.getJSONObject("network-interface").get("tx-dis").toString().equalsIgnoreCase("false") ? false : true;
            this.txLaserFrequency = interfaceObj.getJSONObject("network-interface").get("tx-laser-freq").toString();
        }
        if (interfaceObj.has("host-interface")) {
            this.signalRate = interfaceObj.getJSONObject("host-interface").getJSONObject("state").get("signal-rate").toString();
            this.fecType = interfaceObj.getJSONObject("host-interface").getJSONObject("state").get("fec-type").toString();
            this.loopback = interfaceObj.getJSONObject("host-interface").getJSONObject("state").get("loopback-type").toString();
        }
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

