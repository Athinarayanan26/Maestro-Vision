package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SonicPortChannelInterfaceList {

    private String name;

    private String adminStatus;

    private List<String> memberPorts;

    private String speed;

    public SonicPortChannelInterfaceList(JSONObject jsonObject) {
        this.name = jsonObject.has("name") ? jsonObject.getString("name") : null;
        this.adminStatus = jsonObject.has("admin_status") ? jsonObject.get("admin_status").toString() : null;
        this.speed = jsonObject.has("speed") ? jsonObject.getString("speed") : null;
        if (jsonObject.has("member_ports")) {
            JSONArray jsonArray = jsonObject.getJSONArray("member_ports");
            List<String> memberPorts = new ArrayList<>();
            for (int i = 0; i < jsonArray.length(); i++) {
                memberPorts.add(jsonArray.getString(i));
            }
            this.memberPorts = memberPorts;
        }
    }
}
