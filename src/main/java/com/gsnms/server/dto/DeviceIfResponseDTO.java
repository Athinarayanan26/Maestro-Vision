package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceIfResponseDTO {

    private Boolean adminStatus;

    private String mtu;

    private String interfaceType;

    private Boolean autoNegotiate;

    private String speed;

    private String alias;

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

    public DeviceIfResponseDTO(JSONObject interfaceResultObj) {
        this.osVersion = "goldstone";
        this.adminStatus = interfaceResultObj.getJSONObject("state").get("admin-status").toString().equalsIgnoreCase("up") ? true : false;
        if (interfaceResultObj.has("ethernet")) {
            this.mtu = interfaceResultObj.getJSONObject("ethernet").getJSONObject("state").get("mtu").toString();
            this.interfaceType = interfaceResultObj.getJSONObject("ethernet").getJSONObject("state").has("interface-type") ? interfaceResultObj.getJSONObject("ethernet").getJSONObject("state").get("interface-type").toString() : null;
            this.autoNegotiate = interfaceResultObj.getJSONObject("ethernet").getJSONObject("auto-negotiate").getJSONObject("state").get("enabled").toString().equalsIgnoreCase("false") ? false : true;
            this.speed = interfaceResultObj.getJSONObject("ethernet").getJSONObject("state").get("speed").toString();
            this.fec = interfaceResultObj.getJSONObject("ethernet").getJSONObject("state").has("fec")  ? interfaceResultObj.getJSONObject("ethernet").getJSONObject("state").get("fec").toString() : null;
        }
        this.alias = interfaceResultObj.getJSONObject("state").has("alias") ? interfaceResultObj.getJSONObject("state").get("alias").toString() : "";
        this.isPIU = this.alias.toLowerCase().startsWith("piu") ? true : false;
        if (interfaceResultObj.has("network-interface")) {
            this.berPeriod = interfaceResultObj.getJSONObject("network-interface").get("ber-period").toString();
            this.ch1Frequency = interfaceResultObj.getJSONObject("network-interface").get("ch1-freq").toString();
            this.netifyLoopbackType = interfaceResultObj.getJSONObject("network-interface").get("loopback-type").toString();
            this.modulationFormat = interfaceResultObj.getJSONObject("network-interface").get("modulation-format").toString();
            this.outputPower = interfaceResultObj.getJSONObject("network-interface").get("output-power").toString();
            this.prbsType = interfaceResultObj.getJSONObject("network-interface").get("prbs-type").toString();
            this.pulseShaping = interfaceResultObj.getJSONObject("network-interface").get("pulse-shaping-tx").toString();
            this.txDisable = interfaceResultObj.getJSONObject("network-interface").get("tx-dis").toString().equalsIgnoreCase("false") ? false : true;
            this.txLaserFrequency = interfaceResultObj.getJSONObject("network-interface").get("tx-laser-freq").toString();
        }
        if (interfaceResultObj.has("host-interface")) {
            this.signalRate = interfaceResultObj.getJSONObject("host-interface").getJSONObject("state").get("signal-rate").toString();
            this.fecType = interfaceResultObj.getJSONObject("host-interface").getJSONObject("state").get("fec-type").toString();
            this.loopback = interfaceResultObj.getJSONObject("host-interface").getJSONObject("state").get("loopback-type").toString();
        }
    }

    public DeviceIfResponseDTO(String osVersion, JSONObject jsonObject) {
        this.osVersion = osVersion;
        this.adminStatus = jsonObject.getJSONObject("state").get("admin-status").toString().equalsIgnoreCase("up") ? true : false;
        this.description = "";
        this.mtu = "";
        this.speed = "";
        this.ipAddress = jsonObject.has("ipv4") ? jsonObject.getJSONObject("ipv4").getJSONObject("state").get("dhcp-ip-adddress").toString() : null;
        this.fec = "";
        this.ipv6Address = jsonObject.getJSONObject("ethernet").has("addresses")  ? jsonObject.getJSONObject("ethernet").getJSONObject("addresses").get("ipv6-address").toString() : null;
    }
}
