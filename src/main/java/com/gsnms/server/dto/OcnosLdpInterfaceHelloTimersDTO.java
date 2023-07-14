package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpInterfaceHelloTimersDTO {

    private String helloInterval;

    private String helloHoldtime;

    public static OcnosLdpInterfaceHelloTimersDTO getOcnosLdpInterfaceHelloTimersDTOObj(LdpInterfaceDTO ldpInterfaceDTO) {
        OcnosLdpInterfaceHelloTimersDTO ocnosLdpInterfaceHelloTimersDTO = new OcnosLdpInterfaceHelloTimersDTO();
        ocnosLdpInterfaceHelloTimersDTO.setHelloInterval(ldpInterfaceDTO.getHelloInterval() != null ? ldpInterfaceDTO.getHelloInterval() : null);
        ocnosLdpInterfaceHelloTimersDTO.setHelloHoldtime(ldpInterfaceDTO.getHelloHoldtime() != null ? ldpInterfaceDTO.getHelloHoldtime() : null);
        return ocnosLdpInterfaceHelloTimersDTO;
    }
}
