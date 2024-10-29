//package com.gsnms.server.dto.advanceResponse.tcpEncap;
//
//import com.fasterxml.jackson.annotation.JsonInclude;
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.gsnms.server.utils.AdvanceCommonUtils;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.Map;
//
//@Data
//@AllArgsConstructor
//@NoArgsConstructor
//public class TcpEncapConfigIntfListDTO {
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private String deviceId;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private Boolean isUpdate;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private String interfaceId;
//
//    @JsonProperty(value = "Passthrough Server ID")
//    private Object passthrough_server_id;
//
//    @JsonProperty(value = "Passthrough Intf")
//    private Object passthrough_intf;
//
//    @JsonProperty(value = "Server On")
//    private Object server_on;
//
//    @JsonProperty(value = "Listen Port")
//    private Object listen_port;
//    public TcpEncapConfigIntfListDTO(Map<String, Object> mapIntfObj) {
//        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//        this.passthrough_server_id = mapIntfObj.getOrDefault("passthrough_server_id", "0");
//        this.passthrough_intf = mapIntfObj.containsKey("passthrough_intf") ?advanceCommonUtils.convertToString(mapIntfObj.get("passthrough_intf")) : "null";
//        this.server_on = mapIntfObj.getOrDefault("server_on", "false");
//        this.listen_port = mapIntfObj.getOrDefault("listen_port", "0");
//
//    }
//}


package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpEncapConfigIntfListDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String interfaceId;

    @JsonProperty(value = "Passthrough Server ID")
    private Object passthrough_server_id;

    @JsonProperty(value = "Passthrough Intf")
    private Object passthrough_intf;

    @JsonProperty(value = "Server On")
    private Object server_on;

    @JsonProperty(value = "Listen Port")

    private Object listen_port;

    public TcpEncapConfigIntfListDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.passthrough_server_id = stringObjectMap.getOrDefault("passthrough_server_id", "0");
        this.passthrough_intf = stringObjectMap.containsKey("passthrough_intf") ?advanceCommonUtils.convertToString(stringObjectMap.get("passthrough_intf")) : "null";
        this.server_on = stringObjectMap.getOrDefault("server_on", "false");
        this.listen_port = stringObjectMap.getOrDefault("listen_port", "0");
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.passthrough_server_id != null) {
            map.put("passthrough_server_id", this.passthrough_server_id);
        }
        if (this.passthrough_intf != null) {
            map.put("passthrough_intf", this.passthrough_intf);
        }
        if (this.server_on != null) {
            map.put("server_on", this.server_on);
        }
        if (this.listen_port != null) {
            map.put("listen_port", this.listen_port);
        }
        return map;
    }

    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {
        Map<String, Object> map = new HashMap<>();
        Map<String, String> attrMapping = new HashMap<>();

        attrMapping.put("Passthrough Server ID", "passthrough_server_id");
        attrMapping.put("Passthrough Intf", "passthrough_intf");
        attrMapping.put("Server On", "server_on");
        attrMapping.put("Listen Port", "listen_port");

        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String jsonFieldName = entry.getValue();
            switch (jsonFieldName) {
                case "passthrough_server_id":
                    if (this.passthrough_server_id != null) {
                        map.put(jsonFieldName, this.passthrough_server_id);
                    }
                    break;
                case "passthrough_intf":
                    if (this.passthrough_intf != null) {
                        map.put(jsonFieldName, this.passthrough_intf);
                    }
                    break;
                case "server_on":
                    if (this.server_on != null) {
                        map.put(jsonFieldName, this.server_on);
                    }
                    break;
                case "listen_port":
                    if (this.listen_port != null) {
                        map.put(jsonFieldName, this.listen_port);
                    }
                    break;
            }
        }

        // Handle dynamic attributes
        Map<String, Object> combinedMap = new HashMap<>();
        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String attr_name = entry.getKey();
            Object value = entry.getValue();
            if (attrMapping.containsKey(attr_name)) {
                String actualFieldName = attrMapping.get(attr_name);
                combinedMap.put(actualFieldName, value);
                map.put(actualFieldName, value);
            }
        }
        return combinedMap;
    }
}
