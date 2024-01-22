package com.gsnms.scheduler.dto;

import com.gsnms.scheduler.entity.SnmpTrapEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SnmpTrapDTO {

    private String deviceId;

    private String version;

    private String destIpAddress;

    private String destPort;

    private String vrf;

    private String community;

    public SnmpTrapDTO(JSONObject jsonObject) {
        this.destIpAddress = jsonObject.optString("DestIp", null);
        this.destPort = jsonObject.optString("DestPort", null);
        this.vrf = jsonObject.optString("vrf", null);
        this.community = jsonObject.optString("Community", null);
    }
}
