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

    public DeviceIfResponseDTO(JSONObject interfaceResultObj) {
        this.adminStatus = interfaceResultObj.getJSONObject("state").get("admin-status").toString().equalsIgnoreCase("up") ? true : false;
        this.mtu = interfaceResultObj.getJSONObject("ethernet").getJSONObject("state").get("mtu").toString();
        this.interfaceType = interfaceResultObj.getJSONObject("ethernet").getJSONObject("state").get("interface-type").toString();
        this.autoNegotiate = interfaceResultObj.getJSONObject("ethernet").getJSONObject("auto-negotiate").getJSONObject("state").get("enabled").toString().equalsIgnoreCase("false") ? false : true;
        this.speed = interfaceResultObj.getJSONObject("ethernet").getJSONObject("state").get("speed").toString();
        this.alias = interfaceResultObj.getJSONObject("state").get("alias").toString();
        this.fec = interfaceResultObj.getJSONObject("ethernet").getJSONObject("state").has("fec")  ? interfaceResultObj.getJSONObject("ethernet").getJSONObject("state").get("fec").toString() : null;
        this.isPIU = this.alias.toLowerCase().startsWith("piu") ? true : false;
        this.osVersion = "goldstone";
    }

    public DeviceIfResponseDTO(String osVersion, JSONObject jsonObject) {
        this.osVersion = osVersion;
        this.adminStatus = jsonObject.getJSONObject("state").get("admin-status").toString().equalsIgnoreCase("up") ? true : false;
        this.description = "";
        this.mtu = "";
        this.speed = "";
        this.ipAddress = jsonObject.getJSONObject("ipv4").getJSONObject("state").get("dhcp-ip-adddress").toString();
        this.fec = "";
        this.ipv6Address = jsonObject.getJSONObject("ethernet").has("addresses")  ? jsonObject.getJSONObject("ethernet").getJSONObject("addresses").get("ipv6-address").toString() : null;
    }
}
