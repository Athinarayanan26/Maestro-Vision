package com.gsnms.server.dto.advanceResponse.ingress;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class IngressTcpEncapConfigDTO {
    @JsonProperty(value = "Listen Port")
    private Object listen_port;
    @JsonProperty(value = "Passthrough Intf")
    private String passthrough_intf;
    @JsonProperty(value = "Passthrough Server Id")
    private Object passthrough_server_id;
    @JsonProperty(value = "Server On")
    private Object server_on;

    public IngressTcpEncapConfigDTO(Map<String, Object> dynamicValue) {

        if (dynamicValue != null) {

            this.passthrough_intf = getStringFromMap(dynamicValue, "passthrough_intf","false");
            this.server_on = getStringFromMap(dynamicValue, "server_on","null");
            this.listen_port = dynamicValue.getOrDefault("listen_port", 0);
            this.passthrough_server_id = dynamicValue.getOrDefault("passthrough_server_id", 0);

        }
    }
    private String getStringFromMap(Map<String, Object> map, String key, String val) {
        Object value = map.get(key);
        return value != null ? value.toString() : val;
    }

    public Object toPutMap() {
        Map<String, Object> map = new HashMap<>();

        if (this.listen_port != null) {
            map.put("listen_port", this.listen_port);
        }

        map.put("passthrough_intf", this.passthrough_intf);

        if (this.passthrough_server_id != null) {
             map.put("passthrough_server_id", this.passthrough_server_id);
        }

        if (this.server_on != null) {
            map.put("server_on", this.server_on);
        }
        return map;

    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesValue) {

        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesValue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Update the resultMap based on keys
            if (key.equals("Listen Port")) {
                resultMap.put("listen_port", value);
            } else if (key.equals("Passthrough Intf")) {
                resultMap.put("passthrough_intf", value);
            } else if (key.equals("Passthrough Server Id")) {
                resultMap.put("passthrough_server_id", value);
            } else if (key.equals("Server On")) {
                resultMap.put("server_on", value);
            }
        }
        return resultMap;
    }
}
