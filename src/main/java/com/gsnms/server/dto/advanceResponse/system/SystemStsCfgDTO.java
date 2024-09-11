package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.HashMap;
import java.util.Map;

public class SystemStsCfgDTO {
    @JsonProperty(value = "last status")
    private SystemStsListDTO laststatus;
    @JsonProperty(value = "status")
    private String status;

    public SystemStsCfgDTO(Map<String, Object> dynamicValue) {
        Map<String, Object> last_status = (Map<String, Object>) dynamicValue.get("egress_config");
        this.laststatus = new SystemStsListDTO(last_status);
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.status = dynamicValue.containsKey("status") ?advanceCommonUtils.convertToString(dynamicValue.get("status")) : "";
    }
}
