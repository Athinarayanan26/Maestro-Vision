package com.gsnms.server.dto.advanceResponse.lldp;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.HashMap;
import java.util.Map;

public class LldpStatListDTO {

    @JsonProperty(value = "Via")
    private String via;
    @JsonProperty(value = "Rid")
    private Object rid;
    @JsonProperty(value = "Time To Live")
    private Object ttl;
    @JsonProperty(value = "Chasis Id")
    private String chassis_id;
    @JsonProperty(value = "Port Id")
    private String port_id;
    @JsonProperty(value = "System Name")
    private String sysname;
    @JsonProperty(value = "System Description")
    private String sysdesc;
    @JsonProperty(value = "Management IPV4")
    private String mgmt_ipv4;
    @JsonProperty(value = "Management Interface V4")
    private Object mgmt_intf_v4;
    @JsonProperty(value = "Port Description")
    private String port_desc;
    @JsonProperty(value = "Capability")
    private LLdpStatCapabilityDTO capability;
    @JsonProperty(value = "Time")
    private Object time;

    public LldpStatListDTO(Map<String, Object> obj) {
<<<<<<< HEAD
=======

>>>>>>> c297a35a892c75daa70497c6dcf11cd18e0a0eb1
        this.via = obj.getOrDefault("via", "").toString();
        this.rid = obj.getOrDefault("rid", 0);
        this.ttl = obj.getOrDefault("ttl", 0);
        this.chassis_id = obj.getOrDefault("chassis_id", "").toString();
        this.port_id = obj.getOrDefault("port_id", "").toString();
        this.sysname = obj.getOrDefault("sysname", "").toString();
        this.sysdesc = obj.getOrDefault("sysdesc", "").toString();
        this.mgmt_ipv4 = obj.getOrDefault("mgmt_ipv4", "").toString();
        this.mgmt_intf_v4 = obj.getOrDefault("mgmt_intf_v4", 0);
        this.port_desc = obj.getOrDefault("port_desc", "").toString();

        Map<String, Object> typeObj = obj.containsKey("capability") ? (Map<String, Object>) obj.get("capability") : new HashMap<>();
        this.capability = new LLdpStatCapabilityDTO(typeObj);

        this.time = obj.getOrDefault("time", 0);
    }

}
