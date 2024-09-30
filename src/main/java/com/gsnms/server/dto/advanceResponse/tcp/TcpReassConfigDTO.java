//package com.gsnms.server.dto.advanceResponse.tcp;
//
//import com.fasterxml.jackson.annotation.JsonInclude;
//import com.fasterxml.jackson.annotation.JsonProperty;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.HashMap;
//import java.util.Map;
//
//@Data
//@AllArgsConstructor
//@NoArgsConstructor
//public class TcpReassConfigDTO {
//
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private String deviceId;
//
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private Boolean isUpdate;
//
//    @JsonProperty(value = "Max Pkt Num")
//    private Object max_pkt_num;
//
//    @JsonProperty(value = "Tcp Session Timeout")
//    private Object tcp_session_timeout;
//
//    @JsonProperty(value = "Tcp Stream Timeout")
//    private Object tcp_stream_timeout;
//
//    @JsonProperty(value = "Bidirect Reass Enable")
//    private Object bidirect_reass_enable;
//
//    @JsonProperty(value = "Find In Adjust Cache Enable")
//    private Object find_in_adjust_cache_enable;
//
//    @JsonProperty(value = "First Cache Num")
//    private Object first_cache_num;
//
//    // Constructor to set default values from Map
//    public TcpReassConfigDTO(Map<String, Object> stringObjectMap) {
//        this.max_pkt_num = stringObjectMap.getOrDefault("max_pkt_num", "50");
//        this.tcp_session_timeout = stringObjectMap.getOrDefault("tcp_session_timeout", "20");
//        this.tcp_stream_timeout = stringObjectMap.getOrDefault("tcp_stream_timeout", "20");
//        this.bidirect_reass_enable = stringObjectMap.getOrDefault("bidirect_reass_enable", "");
//        this.find_in_adjust_cache_enable = stringObjectMap.getOrDefault("find_in_adjust_cache_enable", "");
//        this.first_cache_num = stringObjectMap.getOrDefault("first_cache_num", "");
//    }
//
//    // Method to convert DTO to a Map
//    public Map<String, Object> toMap() {
//        Map<String, Object> map = new HashMap<>();
//        System.out.println("Converting TcpReassConfigDTO to Map:");
//
//        map.put("max_pkt_num", this.max_pkt_num);
//        System.out.println("max_pkt_num: " + this.max_pkt_num);
//
//        map.put("tcp_session_timeout", this.tcp_session_timeout);
//        System.out.println("tcp_session_timeout: " + this.tcp_session_timeout);
//
//        map.put("tcp_stream_timeout", this.tcp_stream_timeout);
//        System.out.println("tcp_stream_timeout: " + this.tcp_stream_timeout);
//
//        map.put("bidirect_reass_enable", this.bidirect_reass_enable);
//        System.out.println("bidirect_reass_enable: " + this.bidirect_reass_enable);
//
//        map.put("find_in_adjust_cache_enable", this.find_in_adjust_cache_enable);
//        System.out.println("find_in_adjust_cache_enable: " + this.find_in_adjust_cache_enable);
//
//        map.put("first_cache_num", this.first_cache_num);
//        System.out.println("first_cache_num: " + this.first_cache_num);
//
//        return map;
//    }
//}

package com.gsnms.server.dto.advanceResponse.tcp;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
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

    // Constructor to set default values from Map
    public TcpReassConfigDTO(Map<String, Object> stringObjectMap) {
        this.max_pkt_num = stringObjectMap.getOrDefault("max_pkt_num", "50");
        this.tcp_session_timeout = stringObjectMap.getOrDefault("tcp_session_timeout", "20");
        this.tcp_stream_timeout = stringObjectMap.getOrDefault("tcp_stream_timeout", "20");
        this.bidirect_reass_enable = stringObjectMap.getOrDefault("bidirect_reass_enable", "");
        this.find_in_adjust_cache_enable = stringObjectMap.getOrDefault("find_in_adjust_cache_enable", "");
        this.first_cache_num = stringObjectMap.getOrDefault("first_cache_num", "");
    }

    // Method to convert DTO to a Map with null handling
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        map.put("max_pkt_num", this.max_pkt_num != null ? this.max_pkt_num : "50");
        map.put("tcp_session_timeout", this.tcp_session_timeout != null ? this.tcp_session_timeout : "20");
        map.put("tcp_stream_timeout", this.tcp_stream_timeout != null ? this.tcp_stream_timeout : "20");
        map.put("bidirect_reass_enable", this.bidirect_reass_enable != null ? this.bidirect_reass_enable : "");
        map.put("find_in_adjust_cache_enable", this.find_in_adjust_cache_enable != null ? this.find_in_adjust_cache_enable : "");
        map.put("first_cache_num", this.first_cache_num != null ? this.first_cache_num : "");
        return map;
    }
}


