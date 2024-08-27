package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class SnmpCommunityDTO {

    @JsonProperty(value = "Community Mode")
    private String community_mode;

    @JsonProperty(value = "Community Name")
    private String community_name;

    @JsonProperty(value = "IP Source")
    private String ip_source;

    @JsonProperty(value = "View Name")
    private String view_name;

    public SnmpCommunityDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.community_mode = stringObjectMap.containsKey("community_mode") ?advanceCommonUtils.convertToString(stringObjectMap.get("community_mode")) : "";

        if (community_mode instanceof String) {
            String direction = (String) community_mode;
            if (isValidCommunity(direction)) {
                this.community_mode = direction;
            } else {
                this.community_mode = ""; // or any other default value
            }
        } else {
            this.community_mode = ""; // Default value if not a string or invalid
        }

        this.community_name = stringObjectMap.containsKey("community_name") ?advanceCommonUtils.convertToString(stringObjectMap.get("community_name")) : "";

        this.ip_source = stringObjectMap.containsKey("ip_source") ?advanceCommonUtils.convertToString(stringObjectMap.get("ip_source")) : "";

        if (ip_source instanceof String) {
            String direction = (String) ip_source;
            if (isValidIp(direction)) {
                this.ip_source = direction;
            } else {
                this.ip_source = ""; // or any other default value
            }
        } else {
            this.ip_source = ""; // Default value if not a string or invalid
        }

        this.view_name = stringObjectMap.containsKey("view_name") ?advanceCommonUtils.convertToString(stringObjectMap.get("view_name")) : "";

        if (view_name instanceof String) {
            String direction = (String) view_name;
            if (isValidView(direction)) {
                this.view_name = direction;
            } else {
                this.view_name = ""; // or any other default value
            }
        } else {
            this.view_name = ""; // Default value if not a string or invalid
        }

    }

    private boolean isValidView(String direction) {
        return "specified_all".equals(direction) || "specified_sys".equals(direction) || "specified_stat".equals(direction);
    }

    private boolean isValidIp(String direction) {
        return "default".equals(direction) || "Ipv4".equals(direction) || "address".equals(direction) ;
    }

    private boolean isValidCommunity(String direction) {
        return "rwcommunity".equals(direction) || "rocommunity".equals(direction) ;

    }

}
