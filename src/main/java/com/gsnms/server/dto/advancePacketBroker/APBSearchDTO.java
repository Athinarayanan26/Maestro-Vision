package com.gsnms.server.dto.advancePacketBroker;

import com.gsnms.server.dto.advanceResponse.acl.AclConfigDTO;
import com.gsnms.server.dto.advanceResponse.actions.ActionsConfigDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigDTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class APBSearchDTO {
    private String deviceId;
    private AclConfigDTO aclConfig;
    private ActionsConfigDTO actionsConfig;
    private IngressConfigDTO ingressConfig;
}
