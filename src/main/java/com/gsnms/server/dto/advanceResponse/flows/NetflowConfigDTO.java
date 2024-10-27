package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
//import org.springframework.beans.factory.annotation.Autowired;

//import java.util.ArrayList;
import java.util.ArrayList;
import java.util.HashMap;
//import java.util.List;
import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class NetflowConfigDTO {


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;


    @JsonProperty(value = "Version")
    private Object version;

    @JsonProperty(value = "Netflow Enable")
    private Object netflow_enable;

    @JsonProperty(value = "Netflow Packet Enable")
    private Object netflow_packet_enable;

    @JsonProperty(value = "Ingress Interface")
    private String ingress_interface;

    @JsonProperty(value = "Netflow Sample Mode")
    private String netflow_sample_mode;

    @JsonProperty(value = "Netflow Sample Rate Interval")
    private Object netflow_sample_rate_interval;

    @JsonProperty(value = "Repot Data Cnt")
    private Object repot_data_cnt;

    @JsonProperty(value = "Repot Data Minutes")
    private Object repot_data_minutes;

    @JsonProperty(value = "Source Ip")
    private Object src_ip;

    @JsonProperty(value = "Destination Ip List")
    private Object dst_ip_list;

    @JsonProperty(value = "Source Port")
    private Object src_port;

    @JsonProperty(value = "Destination Port")
    private Object dst_port;

    @JsonProperty(value = "Source Mac")
    private Object smac;

    @JsonProperty(value = "Mode")
    private Object mode;

    @JsonProperty(value = "Destination Mac List")
    private Object dmac_list;

    @JsonProperty(value = "Netflow Data Timeout")
    private Object netflow_data_timeout;

    @JsonProperty(value = "Netflow Delay Timeout")
    private Object netflow_delay_timeout;

    @JsonProperty(value = "Netflow Template Timeout")
    private Object netflow_template_timeout;

    // Constructor to handle Map input, allowing for different types
    public NetflowConfigDTO(Map<String, Object> netflowMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

        this.version = netflowMap.getOrDefault("version", "");
        this.netflow_enable = netflowMap.getOrDefault("netflow_enable", "0");
        this.netflow_packet_enable = netflowMap.getOrDefault("netflow_packet_enable", "0");
        this.ingress_interface = netflowMap.containsKey("ingress_interface") ? advanceCommonUtils.convertToString(netflowMap.get("ingress_interface")) : "X1";
        this.netflow_sample_mode = netflowMap.containsKey("netflow_sample_mode") ? advanceCommonUtils.convertToString(netflowMap.get("netflow_sample_mode")) : "None";
        this.netflow_sample_rate_interval = netflowMap.getOrDefault("netflow_sample_rate_interval", "0");
        this.repot_data_cnt = netflowMap.getOrDefault("repot_data_cnt", "16384");
        this.repot_data_minutes = netflowMap.getOrDefault("repot_data_minutes", "1");
        this.src_ip = netflowMap.getOrDefault("src_ip", "");
        this.dst_ip_list = netflowMap.getOrDefault("dst_ip_list", "");
        this.src_port = netflowMap.getOrDefault("src_port", "");
        this.dst_port = netflowMap.getOrDefault("dst_port", "");
        this.smac = netflowMap.getOrDefault("smac", "");
        this.mode = netflowMap.getOrDefault("mode", "");
        this.dmac_list = netflowMap.getOrDefault("dmac_list", "");
        this.netflow_data_timeout = netflowMap.getOrDefault("netflow_data_timeout", "");
        this.netflow_delay_timeout = netflowMap.getOrDefault("netflow_delay_timeout", "");
        this.netflow_template_timeout = netflowMap.getOrDefault("netflow_template_timeout", "");
    }

 /*   public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");

        map.put("netflow_enable", this.netflow_enable != null ? this.netflow_enable : 0);
        System.out.println("netflow_enable: " + this.netflow_enable);

        //  map.put("src_ip", this.src_ip != null ? this.src_ip : "");
        if (this.src_ip != null) {
            map.put("src_ip", this.src_ip != null ? this.src_ip : new ArrayList<>());
            System.out.println("src_ip: " + this.src_ip);
        }

        if (this.src_port != null) {
            map.put("src_port", this.src_port != null ? this.src_port : "");
            System.out.println("src_port: " + this.src_port);
        }

        // map.put("dst_ip_list", this.src_port != null ? this.dst_ip_list : "");
        if (this.dst_ip_list != null) {
            map.put("dst_ip_list", this.dst_ip_list != null ? this.dst_ip_list : new ArrayList<>());
            System.out.println("dst_ip_list: " + this.dst_ip_list);
        }

        if (this.netflow_packet_enable != null) {
            map.put("netflow_packet_enable", this.netflow_packet_enable != null ? this.netflow_packet_enable : 0);
            System.out.println("netflow_packet_enable: " + this.netflow_packet_enable);
        }

        if (this.ingress_interface != null) {
            map.put("ingress_interface", this.ingress_interface != null ? this.ingress_interface : "X1");
            System.out.println("ingress_interface: " + this.ingress_interface);
        }

        if (this.netflow_sample_mode != null) {
            map.put("netflow_sample_mode", this.netflow_sample_mode != null ? this.netflow_sample_mode : "None");
            System.out.println("netflow_sample_mode: " + this.netflow_sample_mode);
        }

        if (this.netflow_sample_rate_interval != null) {
            map.put("netflow_sample_rate_interval", this.netflow_sample_rate_interval != null ? this.netflow_sample_rate_interval : 0);
            System.out.println("netflow_sample_rate_interval: " + this.netflow_sample_rate_interval);
        }

        if (this.repot_data_cnt != null) {
            map.put("repot_data_cnt", this.repot_data_cnt != null ? this.repot_data_cnt : 16384);
            System.out.println("repot_data_cnt: " + this.repot_data_cnt);
        }

        if (this.repot_data_minutes != null) {
            map.put("repot_data_minutes", this.repot_data_minutes != null ? this.repot_data_minutes : 1);
            System.out.println("repot_data_minutes: " + this.repot_data_minutes);
        }

        if (this.dst_port != null) {
            map.put("dst_port", this.dst_port != null ? this.dst_port : "");
            System.out.println("dst_port: " + this.dst_port);
        }

        //   map.put("smac", this.smac != null ? this.smac : "");
        if (this.smac != null) {
            map.put("smac", this.smac != null ? this.smac : new ArrayList<>());
            System.out.println("smac: " + this.smac);
        }

        if (this.mode != null) {
            map.put("mode", this.mode != null ? this.mode : "");
            System.out.println("mode: " + this.mode);
        }

//        map.put("dmac_list", this.dmac_list != null ? this.dmac_list : "");
//        System.out.println("dmac_list: " + this.dmac_list);

        if (this.dmac_list != null) {
            map.put("dmac_list", this.dmac_list != null ? this.dmac_list : new ArrayList<>());
            System.out.println("dmac_list: " + this.dmac_list);
        }

        if (this.netflow_data_timeout != null) {
            map.put("netflow_data_timeout", this.netflow_data_timeout != null ? this.netflow_data_timeout : "");
            System.out.println("netflow_data_timeout: " + this.netflow_data_timeout);
        }

        if (this.netflow_delay_timeout != null) {
            map.put("netflow_delay_timeout", this.netflow_delay_timeout != null ? this.netflow_delay_timeout : "");
            System.out.println("netflow_delay_timeout: " + this.netflow_delay_timeout);
        }

        if (this.netflow_template_timeout != null) {
            map.put("netflow_template_timeout", this.netflow_template_timeout != null ? this.netflow_template_timeout : "");
            System.out.println("netflow_template_timeout: " + this.netflow_template_timeout);
        }


        return map;
    }
}*/


    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");

        putValue(map, "version", this.version);
        // Only add to the map if the value is not null
        putValue(map, "netflow_enable", this.netflow_enable);
        putValue(map, "src_ip", this.src_ip);
        putValue(map, "src_port", this.src_port);
        putValue(map, "dst_ip_list", this.dst_ip_list);
        putValue(map, "netflow_packet_enable", this.netflow_packet_enable);
        putValue(map, "ingress_interface", this.ingress_interface);
        putValue(map, "netflow_sample_mode", this.netflow_sample_mode);
        putValue(map, "netflow_sample_rate_interval", this.netflow_sample_rate_interval);
        putValue(map, "repot_data_cnt", this.repot_data_cnt);
        putValue(map, "repot_data_minutes", this.repot_data_minutes);
        putValue(map, "dst_port", this.dst_port);
        putValue(map, "smac", this.smac);
        putValue(map, "mode", this.mode);
        putValue(map, "dmac_list", this.dmac_list);
        putValue(map, "netflow_data_timeout", this.netflow_data_timeout);
        putValue(map, "netflow_delay_timeout", this.netflow_delay_timeout);
        putValue(map, "netflow_template_timeout", this.netflow_template_timeout);

        return map;
    }

    // Helper method to only add the key-value pair if the value is not null
    private void putValue(Map<String, Object> map, String key, Object value) {
        if (value != null) {
            map.put(key, value);
            System.out.println(key + ": " + value);
        } else {
            System.out.println(key + ": null (not added to map)");
        }
    }
}



/*package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
//import org.springframework.beans.factory.annotation.Autowired;

//import java.util.ArrayList;
import java.util.HashMap;
//import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class NetflowConfigDTO {


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;



    @JsonProperty(value = "Version")
    private Object version;

    @JsonProperty(value = "Netflow Enable")
    private Object netflow_enable;

    @JsonProperty(value = "Netflow Packet Enable")
    private Object netflow_packet_enable;

    @JsonProperty(value = "Ingress Interface")
    private String ingress_interface;

    @JsonProperty(value = "Netflow Sample Mode")
    private String netflow_sample_mode;

    @JsonProperty(value = "Netflow Sample Rate Interval")
    private Object netflow_sample_rate_interval;

    @JsonProperty(value = "Repot Data Cnt")
    private Object repot_data_cnt;

    @JsonProperty(value = "Repot Data Minutes")
    private Object repot_data_minutes;

    @JsonProperty(value = "Source Ip")
    private Object src_ip;

    @JsonProperty(value = "Destination Ip List")
    private Object dst_ip_list;

    @JsonProperty(value = "Source Port")
    private Object src_port;

    @JsonProperty(value = "Destination Port")
    private Object dst_port;

    @JsonProperty(value = "Source Mac")
    private Object smac;

    @JsonProperty(value = "Mode")
    private Object mode;

    @JsonProperty(value = "Destination Mac List")
    private Object dmac_list;

    @JsonProperty(value = "Netflow Data Timeout")
    private Object netflow_data_timeout;

    @JsonProperty(value = "Netflow Delay Timeout")
    private Object netflow_delay_timeout;

    @JsonProperty(value = "Netflow Template Timeout")
    private Object netflow_template_timeout;

    // Constructor to handle Map input, allowing for different types
    public NetflowConfigDTO(Map<String, Object> netflowMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.version = netflowMap.getOrDefault("version", "");
        this.netflow_enable = netflowMap.getOrDefault("netflow_enable", "0");
        this.netflow_packet_enable = netflowMap.getOrDefault("netflow_packet_enable", "0");
        this.ingress_interface = netflowMap.containsKey("ingress_interface") ?advanceCommonUtils.convertToString(netflowMap.get("ingress_interface")) : "X1";
        this.netflow_sample_mode = netflowMap.containsKey("netflow_sample_mode") ? advanceCommonUtils.convertToString(netflowMap.get("netflow_sample_mode")) : "None";
        this.netflow_sample_rate_interval = netflowMap.getOrDefault("netflow_sample_rate_interval", "0");
        this.repot_data_cnt = netflowMap.getOrDefault("repot_data_cnt", "16384");
        this.repot_data_minutes = netflowMap.getOrDefault("repot_data_minutes", "1");
        this.src_ip = netflowMap.getOrDefault("src_ip", "");
        this.dst_ip_list = netflowMap.getOrDefault("dst_ip_list", "");
        this.src_port = netflowMap.getOrDefault("src_port", "");
        this.dst_port = netflowMap.getOrDefault("dst_port", "");
        this.smac = netflowMap.getOrDefault("smac", "");
        this.mode = netflowMap.getOrDefault("mode", "");
        this.dmac_list = netflowMap.getOrDefault("dmac_list", "");
        this.netflow_data_timeout = netflowMap.getOrDefault("netflow_data_timeout", "");
        this.netflow_delay_timeout = netflowMap.getOrDefault("netflow_delay_timeout", "");
        this.netflow_template_timeout = netflowMap.getOrDefault("netflow_template_timeout", "");
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");
        map.put("netflow_enable", this.netflow_enable);
        System.out.println("netflow_enable: " + this.netflow_enable);
        map.put("src_ip", this.src_ip);
        System.out.println("src_ip: " + this.src_ip);
        map.put("src_port", this.src_port);
        System.out.println("src_port: " + this.src_port);
        map.put("dst_ip_list", this.src_port);
        System.out.println("dst_ip_list: " + this.dst_ip_list);

        map.put("netflow_packet_enable", this.netflow_packet_enable);
        System.out.println("netflow_packet_enable: " + this.netflow_packet_enable);

        map.put("ingress_interface", this.ingress_interface);
        System.out.println("ingress_interface: " + this.ingress_interface);

        map.put("netflow_sample_mode", this.netflow_sample_mode);
        System.out.println("netflow_sample_mode: " + this.netflow_sample_mode);

        map.put("netflow_sample_rate_interval", this.netflow_sample_rate_interval);
        System.out.println("netflow_sample_rate_interval: " + this.netflow_sample_rate_interval);

        map.put("repot_data_cnt", this.repot_data_cnt);
        System.out.println("repot_data_cnt: " + this.repot_data_cnt);

        map.put("repot_data_minutes", this.repot_data_minutes);
        System.out.println("repot_data_minutes: " + this.repot_data_minutes);

        map.put("dst_port", this.dst_port);
        System.out.println("dst_port: " + this.dst_port);

        map.put("smac", this.smac);
        System.out.println("smac: " + this.smac);

        map.put("mode", this.mode);
        System.out.println("mode: " + this.mode);

        map.put("dmac_list", this.dmac_list);
        System.out.println("dmac_list: " + this.dmac_list);

        map.put("netflow_data_timeout", this.netflow_data_timeout);
        System.out.println("netflow_data_timeout: " + this.netflow_data_timeout);

        map.put("netflow_delay_timeout", this.netflow_delay_timeout);
        System.out.println("netflow_delay_timeout: " + this.netflow_delay_timeout);

        map.put("netflow_template_timeout", this.netflow_template_timeout);
        System.out.println("netflow_template_timeout: " + this.netflow_template_timeout);

        return map;
    }


}*/
