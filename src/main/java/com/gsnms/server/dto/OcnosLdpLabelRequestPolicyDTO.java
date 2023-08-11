package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpLabelRequestPolicyDTO {

    private String requestRetryTimeout;

    private Boolean requestRetry;

    private String labelRequestPolicyIpv4;

    private String labelRequestPolicyIpv6;

    public static OcnosLdpLabelRequestPolicyDTO getLabelRequestPolicyDTOObj(LdpInstanceDTO ldpInstanceDTO) {
        OcnosLdpLabelRequestPolicyDTO ocnosLdpLabelRequestPolicyDTO = new OcnosLdpLabelRequestPolicyDTO();
        ocnosLdpLabelRequestPolicyDTO.setRequestRetryTimeout(ldpInstanceDTO.getRequestRetryTimeout());
        ocnosLdpLabelRequestPolicyDTO.setRequestRetry(ldpInstanceDTO.getRequestRetry());
        ocnosLdpLabelRequestPolicyDTO.setLabelRequestPolicyIpv4(ldpInstanceDTO.getLabelRequestPolicyIpv4());
        ocnosLdpLabelRequestPolicyDTO.setLabelRequestPolicyIpv6(ldpInstanceDTO.getLabelRequestPolicyIpv6());
        return ocnosLdpLabelRequestPolicyDTO;
    }
}
