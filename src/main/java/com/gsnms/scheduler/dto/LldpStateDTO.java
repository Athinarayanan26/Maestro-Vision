package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LldpStateDTO {


    @JsonProperty("ystem-description")
    private String ystemDescription;

    @JsonProperty("port-id-type")
    private String portIdType;

    @JsonProperty("system-name")
    private String systemName;

    @JsonProperty("port-description")
    private String portDescription;

    @JsonProperty("port-id")
    private String portId;

    @JsonProperty("id")
    private Long id;

    @JsonProperty("chassis-id-type")
    private String chassisIdType;

    @JsonProperty("chassis-id")
    private String chassisId;

    @JsonProperty("age")
    private Long age;

    @JsonProperty("management-address")
    private String managementAddress;


    public LldpStateDTO(JSONObject lldpObject) {
        this.ystemDescription = lldpObject.getJSONObject("state").getString("ystem-description");
        this.portIdType = lldpObject.getJSONObject("state").getString("port-id-type");
        this.systemName = lldpObject.getJSONObject("state").getString("system-name");
        this.portDescription = lldpObject.getJSONObject("state").getString("port-description");
        this.portId = lldpObject.getJSONObject("state").getString("port-id");
        this.id = Long.valueOf(lldpObject.getJSONObject("state").getString("id"));
        this.chassisIdType = lldpObject.getJSONObject("state").getString("chassis-id-type");
        this.chassisId = lldpObject.getJSONObject("state").getString("chassis-id");
        this.age = Long.valueOf(lldpObject.getJSONObject("state").getString("age"));
        this.managementAddress = lldpObject.getJSONObject("state").getString("management-address");

    }
}