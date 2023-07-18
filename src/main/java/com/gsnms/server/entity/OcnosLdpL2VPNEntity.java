package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.OcnosLdpL2VPNConfigDTO;
import com.gsnms.server.dto.OcnosLdpL2VPNVirtualCircuitList;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "ocnos_ldp_l2vpn")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpL2VPNEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private OcnosLdpL2VPNConfigDTO config;

    private OcnosLdpL2VPNVirtualCircuitList virtualCircuitList;

}
