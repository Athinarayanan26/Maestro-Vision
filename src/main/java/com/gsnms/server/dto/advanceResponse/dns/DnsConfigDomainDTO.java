package com.gsnms.server.dto.advanceResponse.dns;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class DnsConfigDomainDTO {
    @JsonProperty(value = "Domain Name")
    private String domain_name;

    public DnsConfigDomainDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.domain_name = stringObjectMap.containsKey("domain_name") ? advanceCommonUtils.convertToString(stringObjectMap.get("domain_name")) : "";

    }
}
