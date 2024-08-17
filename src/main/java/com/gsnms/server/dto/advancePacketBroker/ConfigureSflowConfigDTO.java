package com.gsnms.server.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ConfigureSflowConfigDTO {

    private String srcIp;

    private String deviceId;

    private Boolean isUpdate;

    private int dst_port;
    private int src_port;
    private String smac;
    private String dmac;
    private String dst_ip;
    private int sflow_enable;
    private int sflow_flow_drop_enable;



   }
