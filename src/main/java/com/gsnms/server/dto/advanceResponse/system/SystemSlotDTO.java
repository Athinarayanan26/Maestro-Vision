package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
public class SystemSlotDTO {

    @JsonProperty(value = "Control Board Ip")
    private String  ctl_board_ip;

    @JsonProperty(value = "Slot Id")
    private Object slot_id;

    public SystemSlotDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.ctl_board_ip = stringObjectMap.containsKey("ctl_board_ip") ? advanceCommonUtils.convertToString(stringObjectMap.get("ctl_board_ip")) : "127.0.0.1";
        this.slot_id = stringObjectMap.getOrDefault("slot_id", "0");
    }
}
