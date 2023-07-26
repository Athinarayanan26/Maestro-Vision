package com.gsnms.server.dto;

import com.gsnms.server.entity.OcnosLdpTransportAddressEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpTransportAddressDTO {

    private String deviceId;

    private List<OcnosLdpTransportAddressConfigDTO> config;

    public OcnosLdpTransportAddressDTO(OcnosLdpTransportAddressEntity ocnosLdpTransportAddressEntity) {
        List<OcnosLdpTransportAddressConfigDTO>  transportAddressConfigList = new ArrayList<>();
        transportAddressConfigList.add(new OcnosLdpTransportAddressConfigDTO(ocnosLdpTransportAddressEntity));
        this.deviceId = ocnosLdpTransportAddressEntity.getDeviceId();
        this.config = transportAddressConfigList;
    }

}
