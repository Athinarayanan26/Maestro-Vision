package com.gsnms.server.dto.advancePacketBroker.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SetInterfacePhyInfoListDTO {

    @JsonProperty(value = "Port Info")
    private Object port_info;

    @JsonProperty(value = "Port Type")
    private String port_type;

    public SetInterfacePhyInfoListDTO(Map<String, Object> dynamicValue) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.port_type = dynamicValue.containsKey("port_type") ? advanceCommonUtils.convertToString(dynamicValue.get("port_type")) : "panelport";

        Map<String, Object> listObj = (Map<String, Object>) dynamicValue.get("port_info");
        this.port_info = new SetInterfacePhyInfoPortListDTO(listObj);

    }
}
