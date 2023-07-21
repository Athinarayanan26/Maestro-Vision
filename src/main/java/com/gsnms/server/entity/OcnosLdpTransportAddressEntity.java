package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.OcnosLdpTransportAddressConfigDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "ocnos_ldp_transport_address")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpTransportAddressEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String labelSpaceIdentifier;

    private String transportAddressIpv4;

    private String transportAddressIpv6;

    public static OcnosLdpTransportAddressEntity getOcnosLdpTransportEntityEntityObj(Optional<OcnosLdpTransportAddressEntity> ocnosLdpTransportAddressEntityOptional, String deviceId, OcnosLdpTransportAddressConfigDTO config) {
        OcnosLdpTransportAddressEntity ocnosLdpTransportAddressEntity = new OcnosLdpTransportAddressEntity();
        if (ocnosLdpTransportAddressEntityOptional.isPresent()) {
            ocnosLdpTransportAddressEntity = ocnosLdpTransportAddressEntityOptional.get();
        }
        ocnosLdpTransportAddressEntity.setDeviceId(deviceId);
        ocnosLdpTransportAddressEntity.setLabelSpaceIdentifier(config.getLabelSpaceIdentifier());
        ocnosLdpTransportAddressEntity.setTransportAddressIpv4(config.getTransportAddressIpv4());
        ocnosLdpTransportAddressEntity.setTransportAddressIpv6(config.getTransportAddressIpv6());
        return ocnosLdpTransportAddressEntity;
    }
}
