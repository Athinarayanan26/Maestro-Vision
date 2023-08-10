package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LdpTargetPeerRequestDTO {

    private String targetAddress;

    private String helloInterval;

    private String holdTime;
}
