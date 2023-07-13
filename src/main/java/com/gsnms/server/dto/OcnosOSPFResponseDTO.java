package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosOSPFResponseDTO {

    private List<OspfInstanceRequestDTO> ospfInstanceList;

    private List<OspfInterfaceRequestDTO> ospfInterfaceList;
}
