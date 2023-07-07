package com.gsnms.server.dto;

import com.gsnms.server.entity.PortChannelEntity;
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
public class PortChannelListDTO {

    private String name;

    private String admin_status;

    private List<String> member_ports;

}


