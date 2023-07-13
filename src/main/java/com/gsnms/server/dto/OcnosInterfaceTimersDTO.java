package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosInterfaceTimersDTO {

    private String ldpIgpSyncEnable;

    private String holddownTimer;

    private String deadInterval;

    private String helloInterval;

    private String transmitDelay;

    private String retransmissionInterval;

    private String resyncTimeout;

    public static OcnosInterfaceTimersDTO getOcnosInterfaceTimerDTOObj(OspfInterfaceRequestDTO ospfDTO) {
        OcnosInterfaceTimersDTO ocnosInterfaceTimersDTO = new OcnosInterfaceTimersDTO();
        ocnosInterfaceTimersDTO.setLdpIgpSyncEnable(ospfDTO.getLdpIgpSyncEnable() != null ? ospfDTO.getLdpIgpSyncEnable() : null);
        ocnosInterfaceTimersDTO.setHolddownTimer(ospfDTO.getHolddownTimer() != null ? ospfDTO.getHolddownTimer() : null);
        ocnosInterfaceTimersDTO.setDeadInterval(ospfDTO.getDeadInterval() != null ? ospfDTO.getDeadInterval() : null);
        ocnosInterfaceTimersDTO.setHelloInterval(ospfDTO.getHelloInterval() != null ? ospfDTO.getHelloInterval() : null);
        ocnosInterfaceTimersDTO.setTransmitDelay(ospfDTO.getTransmitDelay() != null ? ospfDTO.getTransmitDelay() : null);
        ocnosInterfaceTimersDTO.setRetransmissionInterval(ospfDTO.getRetransmissionInterval() != null ? ospfDTO.getRetransmissionInterval() : null);
        ocnosInterfaceTimersDTO.setResyncTimeout(ospfDTO.getResyncTimeout() != null ? ospfDTO.getResyncTimeout() : null);
        return ocnosInterfaceTimersDTO;
    }
}
