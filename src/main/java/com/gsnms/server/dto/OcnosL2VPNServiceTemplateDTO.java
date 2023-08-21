package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosL2VPNServiceTemplateDTO {

    private String deviceId;

    private String name;

    private Boolean isAll;

    private Boolean isUntagged;

    private Boolean isOuterVlan;

    private Boolean isOuterInnerVlan;

    private String outerVlanRange;

    private String outerVlanId;

    private String innerVlanId;

    private Boolean isDelete;

    public OcnosL2VPNServiceTemplateDTO(Boolean isAll, String deviceId, String name) {
        this.deviceId = deviceId;
        this.name = name;
        if (isAll) {
            this.isAll = true;
        } else {
            this.isUntagged = true;
        }
    }
}
