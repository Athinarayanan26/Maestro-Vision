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

public class InterfaceConfigDTO {
    @Id
    private String id;

    @ArangoId
    private String arangoId;
    private InterfaceConfigIGDTO IG;

    public InterfaceConfigDTO(JSONObject jsonObject) {
       System.out.println("===========json object==========" + jsonObject);

        JSONObject igObj = null;
        for (String key : jsonObject.keySet()) {
            if (key.startsWith("IG")) {
                igObj = jsonObject.getJSONObject(key);
                System.out.println("===========Processing key: " + key + "==========");
                this.IG = InterfaceConfigIGDTO.getIgList(igObj);
                System.out.println("==================IG DATA============" + this.IG);
            }
        }
    }
}