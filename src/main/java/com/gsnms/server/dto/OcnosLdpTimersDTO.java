package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpTimersDTO {

    private String keepaliveTimeout;

    private String keepaliveInterval;

    private String helloInterval;

    private String helloHoldtime;

    public static OcnosLdpTimersDTO getLdpTimersDTOObj(LdpInstanceDTO ldpInstanceDTO) {
        OcnosLdpTimersDTO ocnosLdpTimersDTO = new OcnosLdpTimersDTO();
        ocnosLdpTimersDTO.setKeepaliveTimeout(ldpInstanceDTO.getKeepaliveTimeout());
        ocnosLdpTimersDTO.setKeepaliveInterval(ldpInstanceDTO.getKeepaliveInterval());
        ocnosLdpTimersDTO.setHelloInterval(ldpInstanceDTO.getHelloInterval());
        ocnosLdpTimersDTO.setHelloHoldtime(ldpInstanceDTO.getHelloHoldtime());
        return ocnosLdpTimersDTO;
    }
}
