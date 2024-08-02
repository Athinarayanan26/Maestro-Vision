//package com.gsnms.scheduler.dto.advancePacketBroker;
//
//import com.arangodb.springframework.annotation.ArangoId;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//import org.json.JSONObject;
//import org.springframework.data.annotation.Id;
//
//@Data
//@AllArgsConstructor
//@NoArgsConstructor
//
//
//public class SflowDTO {
//
//    @Id
//    private String id;
//
//    @ArangoId
//    private String arangoId;
//
//    private SflowConfigDTO config;
//    private SflowStatDTO stat;
//
//    public SflowDTO (JSONObject sflowObj) {
//        getJSONObject configObj = sflowObj.getJSONObject("config");
//        this.config = SflowStatDTO.getConfig(configObj);
//        getJSONObject statObj = sflowObj.getJSONObject("stat");
//        this.stat = SflowStatDTO.getStat(statObj);
//    }
//}
