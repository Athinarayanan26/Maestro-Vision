package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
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

    public TcpEncapConfigServerListDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.intf_id = stringObjectMap.getOrDefault("intf_id", "");
       this.dport = stringObjectMap.getOrDefault("dport", "");

        Object value = stringObjectMap.getOrDefault("dport", "");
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

        this.sip =  stringObjectMap.containsKey("sip") ?advanceCommonUtils.convertToString(stringObjectMap.get("sip")) : "";
        this.dip = stringObjectMap.containsKey("dip") ?advanceCommonUtils.convertToString(stringObjectMap.get("dip")) : "";
        this.gateway = stringObjectMap.containsKey("gateway") ?advanceCommonUtils.convertToString(stringObjectMap.get("gateway")) : "";
        this.smac = stringObjectMap.containsKey("smac") ?advanceCommonUtils.convertToString(stringObjectMap.get("smac")) : "";
        this.dmac = stringObjectMap.containsKey("dmac") ?advanceCommonUtils.convertToString(stringObjectMap.get("dmac")) : "";
        this.stream_cnt = stringObjectMap.getOrDefault("stream_cnt", "");

        Object count = stringObjectMap.getOrDefault("stream_cnt", "");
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

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.intf_id != null) {
            map.put("intf_id", this.intf_id);
        }
        if (this.dport != null) {
            map.put("dport", this.dport);
        }
        if (this.sip != null) {
            map.put("sip", this.sip);
        }
        if (this.dip != null) {
            map.put("dip", this.dip);
        }
        if (this.gateway != null) {
            map.put("gateway", this.gateway);
        }
        if (this.smac != null) {
            map.put("smac", this.smac);
        }
        if (this.dmac != null) {
            map.put("dmac", this.dmac);
        }
        if (this.stream_cnt != null) {
            map.put("stream_cnt", this.stream_cnt);
        }
        return map;
    }

    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {
        Map<String, Object> map = new HashMap<>();
        Map<String, String> attrMapping = new HashMap<>();

        attrMapping.put("Intf ID", "intf_id");
        attrMapping.put("DPort", "dport");
        attrMapping.put("SIP", "sip");
        attrMapping.put("DIP", "dip");
        attrMapping.put("Gateway", "gateway");
        attrMapping.put("SMAC", "smac");
        attrMapping.put("DMAC", "dmac");
        attrMapping.put("Stream Cnt", "stream_cnt");

        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String jsonFieldName = entry.getValue();
            switch (jsonFieldName) {
                case "intf_id":
                    if (this.intf_id != null) {
                        map.put(jsonFieldName, this.intf_id);
                    }
                    break;
                case "dport":
                    if (this.dport != null) {
                        map.put(jsonFieldName, this.dport);
                    }
                    break;
                case "sip":
                    if (this.sip != null) {
                        map.put(jsonFieldName, this.sip);
                    }
                    break;
                case "dip":
                    if (this.dip != null) {
                        map.put(jsonFieldName, this.dip);
                    }
                    break;
                case "gateway":
                    if (this.gateway != null) {
                        map.put(jsonFieldName, this.gateway);
                    }
                    break;
                case "smac":
                    if (this.smac != null) {
                        map.put(jsonFieldName, this.smac);
                    }
                    break;
                case "dmac":
                    if (this.dmac != null) {
                        map.put(jsonFieldName, this.dmac);
                    }
                    break;
                case "stream_cnt":
                    if (this.stream_cnt != null) {
                        map.put(jsonFieldName, this.stream_cnt);
                    }
                    break;
            }
        }

        // Handle dynamic attributes
        Map<String, Object> combinedMap = new HashMap<>();
        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String attr_name = entry.getKey();
            Object value = entry.getValue();
            if (attrMapping.containsKey(attr_name)) {
                String actualFieldName = attrMapping.get(attr_name);
                combinedMap.put(actualFieldName, value);
                map.put(actualFieldName, value);
            }
        }
        return combinedMap;
    }
}

