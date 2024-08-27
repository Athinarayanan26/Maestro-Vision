package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class AclConfigGroupRuleUrlDTO {
    @JsonProperty(value = "Url")
    private String url;

    @JsonProperty(value = "Host")
    private String host;
    public AclConfigGroupRuleUrlDTO(Map<String, Object> urlObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.url = urlObj.containsKey("url") ? advanceCommonUtils.convertToString(urlObj.get("url")) : "";
        this.host = urlObj.containsKey("host") ? advanceCommonUtils.convertToString(urlObj.get("host")) : "";

    }
}
