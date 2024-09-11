package com.gsnms.server.dto.advanceResponse.actions;

import java.util.Map;
import com.fasterxml.jackson.annotation.JsonProperty;

public class ActionConfigTenantListDTO {

    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "tenant_vni")
    private Object tenantVni;

    @JsonProperty(value = "tenant_id")
    private Object tenantId;

    public ActionConfigTenantListDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", "");
        this.tenantVni = obj.getOrDefault("tenant_vni", "");
        this.tenantId = obj.getOrDefault("tenant_id", "");

    }
}
