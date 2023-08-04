package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfacePIUResponseDTO {

    private Object interfaceList;

    private Object piuList;

    private Object portChannelDTOList;
}
