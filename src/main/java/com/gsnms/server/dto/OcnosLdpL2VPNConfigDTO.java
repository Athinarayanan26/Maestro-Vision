package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpL2VPNConfigDTO {

    private String vplsIdentifier;

    private String meshVcCount;
}
