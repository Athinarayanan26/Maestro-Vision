package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceIpReassConfigDTO {
    private int ipReassCosourcingDrop;
    private int ipReassLayers;
    private int ipReassOutputEnable;

    public InterfaceIpReassConfigDTO(JSONObject jsonObject) {
        if (jsonObject != null) {
            this.ipReassCosourcingDrop = jsonObject.optInt("ip_reass_cosourcing_drop", 0);
            this.ipReassLayers = jsonObject.optInt("ip_reass_layers", 0);
            this.ipReassOutputEnable = jsonObject.optInt("ip_reass_output_enable", 0);
        }
    }
}
