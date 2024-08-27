package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.license.LicenseProductDTO;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class AclConfigDTO {

    @JsonProperty(value = "Group")
    private String group;

    @JsonProperty(value = "Type")
    private Object type;

    @JsonProperty(value = "Group Id")
    private Object group_id;

    public AclConfigDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.group = stringObjectMap.containsKey("group") ?advanceCommonUtils.convertToString(stringObjectMap.get("group")) : "all";
        this.type = stringObjectMap.getOrDefault("type", "None");

        Map<String, Object> listObj = (Map<String, Object>) stringObjectMap.get("group_id");
        this.group_id = new AclConfigGroupDTO(listObj);
    }

    }
