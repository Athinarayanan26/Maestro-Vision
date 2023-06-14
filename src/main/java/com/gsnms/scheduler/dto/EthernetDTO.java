package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class  EthernetDTO {

    private String mtu;

    private String interfaceType;

    private Boolean autoNegotiate;

    private String speed;

    private String fec;

    public EthernetDTO(JSONObject interfacesObject) {
        this.mtu = interfacesObject.getJSONObject("ethernet").getJSONObject("state").get("mtu").toString();
        this.interfaceType = interfacesObject.getJSONObject("ethernet").getJSONObject("state").has("interface-type") ? interfacesObject.getJSONObject("ethernet").getJSONObject("state").get("interface-type").toString() : null;
        this.autoNegotiate = interfacesObject.getJSONObject("ethernet").getJSONObject("auto-negotiate").getJSONObject("state").get("enabled").toString().equalsIgnoreCase("false") ? false : true;
        this.speed = interfacesObject.getJSONObject("ethernet").getJSONObject("state").get("speed").toString();
        this.fec = interfacesObject.getJSONObject("ethernet").getJSONObject("state").has("fec")  ? interfacesObject.getJSONObject("ethernet").getJSONObject("state").get("fec").toString() : null;
    }
}
