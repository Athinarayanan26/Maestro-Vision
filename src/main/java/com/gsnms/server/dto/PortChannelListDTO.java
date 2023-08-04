package com.gsnms.server.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PortChannelListDTO {

    private String name;

    private String admin_status;

    private List<String> member_ports;

}


