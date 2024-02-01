package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SnmpCommunityResponseDTO {

    private String community;

    private String type;

    private String deviceId;

    public SnmpCommunityResponseDTO(JSONObject jsonObject, String deviceId) {
        this.community = jsonObject.optString("community_string", null);
        this.type = jsonObject.optString("type", null);
        this.deviceId = deviceId;
    }
}