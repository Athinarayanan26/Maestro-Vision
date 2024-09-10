package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpEncapConfigServerListDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Intf ID")
    private Object intf_id;

    @JsonProperty(value = "DPort")
    private Object dport;

    @JsonProperty(value = "SIP")
    private String sip;

    @JsonProperty(value = "DIP")
    private String dip;

    @JsonProperty(value = "Gateway")
    private String gateway;

    @JsonProperty(value = "SMAC")
    private String smac;

    @JsonProperty(value = "DMAC")
    private String dmac;

    @JsonProperty(value = "Stream Cnt")
    private Object stream_cnt;



    public TcpEncapConfigServerListDTO(Map<String, Object> mapServerObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.intf_id = mapServerObj.getOrDefault("intf_id", "");
//        this.dport = mapServerObj.getOrDefault("dport", "");

        Object value = mapServerObj.getOrDefault("dport", "");
        if (value instanceof Number) {
            int syncTime = ((Number) value).intValue();
            if (syncTime >= 0 && syncTime <= 65535) { //realm value is 0 to 2^16-1
                this.dport = syncTime;
            } else {
                this.dport = 0; // Default value if out of range
            }
        } else {
            this.dport = 0; // Default value if not a number
        }

        this.sip =  mapServerObj.containsKey("sip") ?advanceCommonUtils.convertToString(mapServerObj.get("sip")) : "";
        this.dip = mapServerObj.containsKey("dip") ?advanceCommonUtils.convertToString(mapServerObj.get("dip")) : "";
        this.gateway = mapServerObj.containsKey("gateway") ?advanceCommonUtils.convertToString(mapServerObj.get("gateway")) : "";
        this.smac = mapServerObj.containsKey("smac") ?advanceCommonUtils.convertToString(mapServerObj.get("smac")) : "";
        this.dmac = mapServerObj.containsKey("dmac") ?advanceCommonUtils.convertToString(mapServerObj.get("dmac")) : "";
//        this.stream_cnt = mapServerObj.getOrDefault("stream_cnt", "");

        Object count = mapServerObj.getOrDefault("stream_cnt", "");
        if (count instanceof Number) {
            int syncTime = ((Number) count).intValue();
            if (syncTime >= 0 && syncTime <= 256) { //realm value is 0 to 2^16-1
                this.stream_cnt = syncTime;
            } else {
                this.stream_cnt = 0; // Default value if out of range
            }
        } else {
            this.stream_cnt = 0; // Default value if not a number
        }


    }
}
