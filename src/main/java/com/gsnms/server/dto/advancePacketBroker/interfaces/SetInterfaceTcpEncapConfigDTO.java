package com.gsnms.server.dto.advancePacketBroker.interfaces;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SetInterfaceTcpEncapConfigDTO {
    @JsonProperty(value = "Listen Port")
    private Integer listen_port;
    @JsonProperty(value = "Passthrough Intf")
    private String passthrough_intf;
    @JsonProperty(value = "Passthrough Server Id")
    private Integer passthrough_server_id;
    @JsonProperty(value = "Server On")
    private Boolean server_on;

    public SetInterfaceTcpEncapConfigDTO(Map<String, Object> dynamicValue) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
            this.listen_port = dynamicValue.containsKey("listen_port")
                    ? advanceCommonUtils.convertToInt(dynamicValue.get("listen_port"))
                    : 0;
            this.passthrough_intf = getStringFromMap(dynamicValue, "passthrough_intf");
            this.passthrough_server_id = dynamicValue.containsKey("passthrough_server_id")
                    ? advanceCommonUtils.convertToInt(dynamicValue.get("passthrough_server_id"))
                    : 0;
            this.server_on = advanceCommonUtils.getBooleanFromMap(dynamicValue, "server_on");
    }
    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }
}
