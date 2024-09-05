package com.gsnms.server.dto.advanceResponse.dns;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class DnsSyncDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
    @JsonProperty(value = "Sync Status")
    private String sync_status;

    @JsonProperty(value = "Sync Time")
    private Object sync_time;

    public DnsSyncDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//        this.sync_time = stringObjectMap.getOrDefault("sync_time", "");

        Object syncTimeValue = stringObjectMap.getOrDefault("sync_time", "");
        if (syncTimeValue instanceof Number) {
            int syncTime = ((Number) syncTimeValue).intValue();
            if (syncTime >= 0 && syncTime <= 65535) { //realm value is 0 to 2^16-1
                this.sync_time = syncTime;
            } else {
                this.sync_time = 0; // Default value if out of range
            }
        } else {
            this.sync_time = 0; // Default value if not a number
        }

        this.sync_status = stringObjectMap.containsKey("sync_status") ? advanceCommonUtils.convertToString(stringObjectMap.get("sync_status")) : "";
        if (sync_status instanceof String) {
            String mode = (String) sync_status;
            if (isValidSync(mode)) {
                this.sync_status = mode;
            } else {
                this.sync_status = ""; // or any other default value
            }
        } else {
            this.sync_status = ""; // Default value if not a string or invalid
        }


    }

    private boolean isValidSync(String mode) {
        return "still sync".equals(mode) || "wait sync".equals(mode) || "prepare sync".equals(mode) || "sync ok".equals(mode) || "sync failed".equals(mode);

    }
}
