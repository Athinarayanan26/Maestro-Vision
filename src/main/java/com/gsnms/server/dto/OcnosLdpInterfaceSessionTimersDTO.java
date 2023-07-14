package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpInterfaceSessionTimersDTO {

    private String keepaliveTimeout;

    private String keepaliveInterval;

    public static OcnosLdpInterfaceSessionTimersDTO getOcnosLdpInterfaceSessionTimersDTOObj(LdpInterfaceDTO ldpInterfaceDTO) {
        OcnosLdpInterfaceSessionTimersDTO ocnosLdpInterfaceSessionTimersDTO = new OcnosLdpInterfaceSessionTimersDTO();
        ocnosLdpInterfaceSessionTimersDTO.setKeepaliveTimeout(ldpInterfaceDTO.getKeepaliveTimeout() != null ? ldpInterfaceDTO.getKeepaliveTimeout() : null);
        ocnosLdpInterfaceSessionTimersDTO.setKeepaliveInterval(ldpInterfaceDTO.getKeepaliveInterval() != null ? ldpInterfaceDTO.getKeepaliveInterval() : null);
        return ocnosLdpInterfaceSessionTimersDTO;
    }
}
