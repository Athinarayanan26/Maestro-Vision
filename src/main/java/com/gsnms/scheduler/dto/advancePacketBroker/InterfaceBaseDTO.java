package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceBaseDTO {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private Object config;
    private Object phyInfo;
    private Object stat;
    private Object status;

    public InterfaceBaseDTO(JSONObject interfaceObj) {
        this.config = interfaceObj.optJSONObject("config");
        this.phyInfo = interfaceObj.optJSONObject("phy_info");
        this.stat = interfaceObj.optJSONObject("stat");
        this.status = interfaceObj.optJSONObject("status");
    }
}