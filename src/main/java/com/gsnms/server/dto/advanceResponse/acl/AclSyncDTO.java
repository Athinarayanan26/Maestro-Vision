package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class AclSyncDTO {
    @JsonProperty(value = "sync_status")
    private String syncStatus;

    @JsonProperty(value = "sync_times")
    private Object syncTimes;
    public AclSyncDTO(Map<String, Object> stringObjectMap) {
        this.syncTimes = stringObjectMap.getOrDefault("syncTimes", "0");
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.syncStatus =  stringObjectMap.containsKey("syncStatus") ?advanceCommonUtils.convertToString(stringObjectMap.get("admin_status")) : "";

    }

}
