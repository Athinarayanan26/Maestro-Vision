package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LdpTargetedPeerDTO {

    private String deviceId;

    private List<LdpTargetPeerRequestDTO> peerList;

    private String targetAddress;

}
