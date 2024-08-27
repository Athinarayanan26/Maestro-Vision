package com.gsnms.server.dto.advanceResponse.syslog;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class SyslogConfigDTO {

    @JsonProperty(value = "Facility")
    private String facility;

    @JsonProperty(value = "Level")
    private String level;

    @JsonProperty(value = "IP")
    private String ip;

    @JsonProperty(value = "Port")
    private String port;

    @JsonProperty(value = "Protocols")
    private String proto;

    @JsonProperty(value = "Rsyslog Config")
    private String rsyslog_config;

    @JsonProperty(value = "Search Type")
    private String search_type;

    public SyslogConfigDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.facility = stringObjectMap.containsKey("facility") ? advanceCommonUtils.convertToString(stringObjectMap.get("facility")) : "";
        this.level = stringObjectMap.containsKey("level") ? advanceCommonUtils.convertToString(stringObjectMap.get("level")) : "";
        this.ip = stringObjectMap.containsKey("ip") ? advanceCommonUtils.convertToString(stringObjectMap.get("ip")) : "";
        this.port = stringObjectMap.containsKey("port") ? advanceCommonUtils.convertToString(stringObjectMap.get("port")) : "";
        this.proto = stringObjectMap.containsKey("proto") ? advanceCommonUtils.convertToString(stringObjectMap.get("proto")) : "";

        if (proto instanceof String) {
            String direction = (String) proto;
            if (isValidProtocol(direction)) {
                this.proto = direction;
            } else {
                this.proto = ""; // or any other default value
            }
        } else {
            this.proto = ""; // Default value if not a string or invalid
        }
        
        this.rsyslog_config = stringObjectMap.containsKey("rsyslog_config") ? advanceCommonUtils.convertToString(stringObjectMap.get("rsyslog_config")) : "";
        this.search_type = stringObjectMap.containsKey("search_type") ? advanceCommonUtils.convertToString(stringObjectMap.get("search_type")) : "";
    
      }

    private boolean isValidProtocol(String direction) {
        return "tcp".equals(direction) || "udp".equals(direction) ;
    }


}
