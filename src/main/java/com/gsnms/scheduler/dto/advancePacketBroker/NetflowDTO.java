package com.gsnms.scheduler.dto.advancePacketBroker;

public class NetflowDTO {
    private NetflowConfigDTO config;
    private NetflowStatDTO stat;

    public NetflowDTO () {
        config = new NetflowConfigDTO();
        stat = new NetflowStatDTO();
    }
}
