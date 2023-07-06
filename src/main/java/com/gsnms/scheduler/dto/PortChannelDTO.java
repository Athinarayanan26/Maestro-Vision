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
public class PortChannelDTO {

    private String name;

    private String admin_status;

    private List<String> member_ports;

    public PortChannelDTO(JSONObject jsonObject) {
        this.name = jsonObject.getString("name");
        this.admin_status = jsonObject.getString("admin_status");
        this.member_ports = new ArrayList<>();
    }


    public static List<PortChannelDTO> getPortChannelList(JSONArray portChannelObj) {
        List<PortChannelDTO> portChannelDTOList = new ArrayList<>();
        for (int i = 0; i < portChannelObj.length(); i++) {
            PortChannelDTO portChannelDTO = new PortChannelDTO();
            portChannelDTO.setName(portChannelObj.getJSONObject(i).getString("name"));
            portChannelDTO.setAdmin_status(portChannelObj.getJSONObject(i).getString("admin_status"));
            portChannelDTO.setMember_ports(new ArrayList<>());
            portChannelDTOList.add(portChannelDTO);
        }
        return portChannelDTOList;
    }
}


