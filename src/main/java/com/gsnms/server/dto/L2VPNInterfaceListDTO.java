package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class L2VPNInterfaceListDTO {

    private String interfaceName;

    private String serviceTemplateName;
}
