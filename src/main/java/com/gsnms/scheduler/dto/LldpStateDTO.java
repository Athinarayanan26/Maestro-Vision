package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LldpStateDTO {

    private String systemDescription;

    private String portIdType;

    private String systemName;

    private String portDescription;

    private String portId;

    private Long id;

    private String chassisIdType;

    private String chassisId;

    private String age;

    private String managementAddress;

    public LldpStateDTO(JSONObject lldpObject) {
        if (lldpObject.has("state")) {
            JSONObject stateObj = lldpObject.getJSONObject("state");
            this.systemDescription = stateObj.has("system-description") ? stateObj.getString("system-description") : "";
            this.portIdType = stateObj.has("port-id-type") ? stateObj.getString("port-id-type") : "";
            this.systemName = stateObj.has("system-name") ? stateObj.getString("system-name") : "";
            this.portDescription = stateObj.has("port-description") ? stateObj.getString("port-description") : "";
            this.portId = stateObj.has("port-id") ? stateObj.getString("port-id") : "";
            this.id = stateObj.has("id") ? Long.valueOf(stateObj.getString("id")) : 0;
            this.chassisIdType = stateObj.has("chassis-id-type") ? stateObj.getString("chassis-id-type") : "";
            this.chassisId = stateObj.has("chassis-id") ? stateObj.getString("chassis-id") : "";
            this.age = stateObj.has("age") ? stateObj.getString("age") : "";
            this.managementAddress = stateObj.has("management-address") ? stateObj.getString("management-address") : "";
        }
        }
}