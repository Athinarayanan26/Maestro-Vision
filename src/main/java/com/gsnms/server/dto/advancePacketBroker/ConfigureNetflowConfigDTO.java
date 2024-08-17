package com.gsnms.server.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ConfigureNetflowConfigDTO {

    private String deviceId;
    private Boolean isUpdate;
    private int version;
    private int netflow_enable;
    private int netflow_packet_enable;
    private int netflow_sample_rate_interval;
    private int repot_data_cnt;
    private int repot_data_minutes;
    private int src_port;
    private int dst_port;
    private int mode;
    private int netflow_data_timeout;
    private int netflow_delay_timeout;
    private int netflow_template_timeout;
    //    private String IngressInterface;
//     private String NetflowSampleMode;
    //    private Object SrcIp;
//    private Object DstIpList;
    //     private Object DmacList;
    //    private Object Smac;
}
