package com.gsnms.server.dto.advanceResponse.hwDpdk;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;

import java.util.Map;

public class HwDpdkStatDTO {

    @JsonProperty(value = "Core Rss Stat")
    private Object core_rss_stat;

    @JsonProperty(value = "Dpdk Port Stat")
    private Object dpdk_port_stat;

    public HwDpdkStatDTO(Map<String, Object> stringObjectMap) {
        this.core_rss_stat = stringObjectMap.getOrDefault("core_rss_stat", "");
//        this.dpdk_port_stat = stringObjectMap.getOrDefault("dpdk_port_stat", "");

        Map<String, Object> mapIntfObj = (Map<String, Object>) stringObjectMap.get("dpdk_port_stat");
        this.dpdk_port_stat = new HwDpdkStatInterfaceDTO(mapIntfObj);

    }

}
