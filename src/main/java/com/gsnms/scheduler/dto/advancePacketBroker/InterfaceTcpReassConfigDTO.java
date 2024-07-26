package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceTcpReassConfigDTO {
    private int innerEnable;
    private int outerEnable;

    public InterfaceTcpReassConfigDTO(JSONObject jsonObject) {
        if (jsonObject != null) {
            this.innerEnable = jsonObject.optInt("inner_enable", 0);
            this.outerEnable = jsonObject.optInt("outer_enable", 0);
        }
    }
}
