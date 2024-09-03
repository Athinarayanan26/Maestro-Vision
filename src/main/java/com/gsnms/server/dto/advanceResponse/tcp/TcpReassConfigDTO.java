package com.gsnms.server.dto.advanceResponse.tcp;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpReassConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Max Pkt Num")
    private Object max_pkt_num;

    @JsonProperty(value = "Tcp Session Timeout")
    private Object tcp_session_timeout;

    @JsonProperty(value = "Tcp Stream Timeout")
    private Object tcp_stream_timeout;

    @JsonProperty(value = "Bidirect Reass Enable")
    private Object bidirect_reass_enable;

    @JsonProperty(value = "Find In Adjust Cache Enable")
    private Object find_in_adjust_cache_enable;

    @JsonProperty(value = "First Cache Num")
    private Object first_cache_num;

    // Constructor to set default values
    public TcpReassConfigDTO(Map<String, Object> stringObjectMap) {


        this.max_pkt_num = stringObjectMap.getOrDefault("max_pkt_num", "50");
        this.tcp_session_timeout = stringObjectMap.getOrDefault("tcp_session_timeout", "20");
        this.tcp_stream_timeout = stringObjectMap.getOrDefault("tcp_stream_timeout", "20");
        this.bidirect_reass_enable = stringObjectMap.getOrDefault("bidirect_reass_enable", "");
        this.find_in_adjust_cache_enable = stringObjectMap.getOrDefault("find_in_adjust_cache_enable", "");
        this.first_cache_num = stringObjectMap.getOrDefault("first_cache_num", "");
    }

}
