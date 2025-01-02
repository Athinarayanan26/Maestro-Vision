package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class SystemSyncDropDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Drop Packet")
    private String drop_pkt;

    public SystemSyncDropDTO(Map<String, Object> stringObjectMap) {
        // Fetch pre_tasks from the map or default to "0" if it's not found
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.drop_pkt = stringObjectMap.containsKey("drop_pkt") ? advanceCommonUtils.convertToString(stringObjectMap.get("drop_pkt")) : "disbale";
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("mapping inside the value");
        if (this.drop_pkt != null) map.put("drop_pkt", this.drop_pkt);
        return map;
    }
}
