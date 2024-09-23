package com.gsnms.server.dto.advanceResponse.syslog;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class RemoteSyslogConfigDTO {

    @JsonProperty("Facility")
    private String facility;

    @JsonProperty("Ip")
    private String ip;

    @JsonProperty("Level")
    private String level;

    @JsonProperty("Port")
    private String port;

    @JsonProperty("Proto")
    private String proto;

    public RemoteSyslogConfigDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.facility = stringObjectMap.containsKey("facility") ? advanceCommonUtils.convertToString(stringObjectMap.get("facility")) : "";
        this.level = stringObjectMap.containsKey("level") ? advanceCommonUtils.convertToString(stringObjectMap.get("level")) : "";
        this.ip = stringObjectMap.containsKey("ip") ? advanceCommonUtils.convertToString(stringObjectMap.get("ip")) : "";
        this.port = stringObjectMap.containsKey("port") ? advanceCommonUtils.convertToString(stringObjectMap.get("port")) : "";
        this.proto = stringObjectMap.containsKey("proto") ? advanceCommonUtils.convertToString(stringObjectMap.get("proto")) : "";

        // Validate protocol
        if (proto instanceof String) {
            String direction = (String) proto;
            if (isValidProtocol(direction)) {
                this.proto = direction;
            } else {
                this.proto = ""; // Default value if protocol is invalid
            }
        } else {
            this.proto = ""; // Default value if not a string
        }
    }

    private boolean isValidProtocol(String proto) {
        return "tcp".equals(proto) || "udp".equals(proto);
    }
}
