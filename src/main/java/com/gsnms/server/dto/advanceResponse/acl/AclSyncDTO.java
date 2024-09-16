package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class AclSyncDTO {
    @JsonProperty(value = "Sync Status")
    private String sync_status;

    @JsonProperty(value = "Sync Times")
    private Object sync_times;
    public AclSyncDTO(Map<String, Object> stringObjectMap) {
        this.sync_times = stringObjectMap.getOrDefault("sync_times", "0");
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.sync_status =  stringObjectMap.containsKey("sync_status") ?advanceCommonUtils.convertToString(stringObjectMap.get("admin_status")) : "";

    }

}
