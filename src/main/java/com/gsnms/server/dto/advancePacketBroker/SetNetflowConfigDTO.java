package com.gsnms.server.dto.advancePacketBroker;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class SetNetflowConfigDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;


    @JsonProperty(value = "Netflow Enable")
    private Integer netflow_enable;
    @JsonProperty(value = "Source Ip")
    private String src_ip;
    @JsonProperty(value = "Source Port")
    private Integer src_port;


    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");
        map.put("netflow_enable", this.netflow_enable);
        System.out.println("netflow_enable: " + this.netflow_enable);
        map.put("src_ip", this.src_ip);
        System.out.println("src_ip: " + this.src_ip);
        map.put("src_port", this.src_port);
        System.out.println("src_port: " + this.src_port);
        return map;
    }
}
