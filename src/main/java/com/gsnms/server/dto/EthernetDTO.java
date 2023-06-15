package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EthernetDTO {

    private String mtu;

    private String interfaceType;

    private Boolean autoNegotiate;

    private String speed;

    private String fec;


    public EthernetDTO(DeviceIfRequestDTO deviceIfRequestDTO) {
        this.mtu = deviceIfRequestDTO.getMtu();
        this.interfaceType = deviceIfRequestDTO.getInterfaceType();
        this.autoNegotiate = deviceIfRequestDTO.getAutoNegotiate();
        this.speed = deviceIfRequestDTO.getSpeed();
        this.fec = deviceIfRequestDTO.getFec();
    }
}
