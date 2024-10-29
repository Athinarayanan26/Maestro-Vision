package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class FlowConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Only Outer Stat Enable")
    private Object only_outer_stat_enable;

    @JsonProperty(value = "Tcp Flow Enable")
    private Object tcp_flow_enable;

    // Constructor to set default values
    public FlowConfigDTO(Map<String, Object> stringObjectMap) {
        // Initialize existing fields ...

        this.only_outer_stat_enable = stringObjectMap.getOrDefault("only_outer_stat_enable", "");
        this.tcp_flow_enable = stringObjectMap.getOrDefault("tcp_flow_enable", "");
    }

    public Map<String, Object> toMap() {

        Map<String, Object> map = new HashMap<>();


//        map.put("only_outer_stat_enable", this.only_outer_stat_enable != null ? this.only_outer_stat_enable:"0");
//        System.out.println("only_outer_stat_enable: " + this.only_outer_stat_enable);
//
//        map.put("tcp_flow_enable", this.tcp_flow_enable != null ? this.tcp_flow_enable : 0);
//        System.out.println("tcp_flow_enable: " + this.tcp_flow_enable);



        if (this.only_outer_stat_enable != null) {
            map.put("only_outer_stat_enable", this.only_outer_stat_enable);
        }
        System.out.println("only_outer_stat_enable: " + this.only_outer_stat_enable);

        if (this.tcp_flow_enable != null) {
            map.put("tcp_flow_enable", this.tcp_flow_enable);
        }
        System.out.println("tcp_flow_enable: " + this.tcp_flow_enable);


        return map;
    }

}
