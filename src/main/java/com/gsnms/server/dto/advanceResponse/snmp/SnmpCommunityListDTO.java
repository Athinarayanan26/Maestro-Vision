package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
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
//@JsonInclude(JsonInclude.Include.NON_NULL) // Exclude null fields from the output
public class SnmpCommunityListDTO {
    @JsonProperty("Community Mode")
    private String community_mode;

    @JsonProperty("Community Name")
    private Object community_name;

    @JsonProperty("IP Source")
    private String ip_source;

    @JsonProperty("View Name")
    private String view_name;

    private Map<String, Object> additionalProperties = new HashMap<>();

    public SnmpCommunityListDTO(Map<String, Object> communityMap) {

        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.community_mode = communityMap.containsKey("community_mode") ?advanceCommonUtils.convertToString(communityMap.get("community_mode")) : "";

        if (community_mode instanceof String) {
            String direction = (String) community_mode;
            if (isValidCommunity(direction)) {
                this.community_mode = direction;
            } else {
                this.community_mode = "";
            }
        } else {
            this.community_mode = "";
        }

        this.community_name = communityMap.containsKey("community_name") ?advanceCommonUtils.convertToString(communityMap.get("community_name")) : "";

        this.ip_source = communityMap.containsKey("ip_source") ?advanceCommonUtils.convertToString(communityMap.get("ip_source")) : "";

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

        this.view_name = communityMap.containsKey("view_name") ?advanceCommonUtils.convertToString(communityMap.get("view_name")) : "";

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

        // Handle dynamic attributes
        for (Map.Entry<String, Object> entry : communityMap.entrySet()) {
            if (!entry.getKey().equals("community_mode") &&
                    !entry.getKey().equals("community_name") &&
                    !entry.getKey().equals("ip_source") &&
                    !entry.getKey().equals("view_name")) {
                additionalProperties.put(entry.getKey(), entry.getValue());
            }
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

    public Object toMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.community_mode != null) {
            map.put("community_mode", this.community_mode);
        }

        if (this.community_name != null) {
            map.put("community_name", this.community_name);
        }

        if (this.ip_source != null) {
            map.put("ip_source", this.ip_source);
        }

        if (this.view_name != null) {
            map.put("view_name", this.view_name);
        }

        return map;

    }

}

