package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.AddressFamilyDTO;
import com.gsnms.server.dto.BgpPeerDTO;
import com.gsnms.server.dto.L3VPNBgpRequestDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Optional;

@Document(collection = "ocnos_l3vpn_bgp")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosL3VPNBgpEntity {

    private String deviceId;

    private String bgpAs;

    private List<AddressFamilyDTO> addressFamily;

    private List<BgpPeerDTO> peer;

    private String routerId;

    private String clusterId;

    private String confederationIdentifier;

    private String localPreference;

    private String gracefulShutdown;

    private String gracefulShutdownCapable;

    private String gracefulShutdownLocalPreference;

    private String inboundRouteFilterEnable;

    private String logNeighborChanges;

    private String scanInterval;

    private String bestPathDontCompareOriginator;

    private String noBestPathTieBreak;

    private String enableDeterministicMed;

    private String enforceFirstAsForEbgp;

    private String noExternalFailOver;

    private String localAsCount;

    private String noClientRouteReflection;

    private String medType;

    private String multiPathRelax;

    private String peerAsNumber;

    private String enableMplsNexthopTracking;

    private String ignoreAigpForBestpath;

    public static OcnosL3VPNBgpEntity getOcnosL3VPNBgpObj(Optional<OcnosL3VPNBgpEntity> optionalOcnosL3VPNBgpEntity, L3VPNBgpRequestDTO l3VPNBgpRequestDTO) {
        OcnosL3VPNBgpEntity ocnosL3VPNBgpEntity = new OcnosL3VPNBgpEntity();
        if (optionalOcnosL3VPNBgpEntity.isPresent()) {
            ocnosL3VPNBgpEntity = optionalOcnosL3VPNBgpEntity.get();
        }
        ocnosL3VPNBgpEntity.setDeviceId(l3VPNBgpRequestDTO.getDeviceId());
        ocnosL3VPNBgpEntity.setBgpAs(l3VPNBgpRequestDTO.getBgpAs());
        ocnosL3VPNBgpEntity.setAddressFamily(l3VPNBgpRequestDTO.getAddressFamily());
        ocnosL3VPNBgpEntity.setPeer(l3VPNBgpRequestDTO.getPeer());
        ocnosL3VPNBgpEntity.setRouterId(l3VPNBgpRequestDTO.getRouterId());
        ocnosL3VPNBgpEntity.setClusterId(l3VPNBgpRequestDTO.getClusterId());
        ocnosL3VPNBgpEntity.setConfederationIdentifier(l3VPNBgpRequestDTO.getConfederationIdentifier());
        ocnosL3VPNBgpEntity.setLocalPreference(l3VPNBgpRequestDTO.getLocalPreference());
        ocnosL3VPNBgpEntity.setGracefulShutdown(l3VPNBgpRequestDTO.getGracefulShutdown());
        ocnosL3VPNBgpEntity.setGracefulShutdownCapable(l3VPNBgpRequestDTO.getGracefulShutdownCapable());
        ocnosL3VPNBgpEntity.setGracefulShutdownLocalPreference(l3VPNBgpRequestDTO.getGracefulShutdownLocalPreference());
        ocnosL3VPNBgpEntity.setInboundRouteFilterEnable(l3VPNBgpRequestDTO.getInboundRouteFilterEnable());
        ocnosL3VPNBgpEntity.setLogNeighborChanges(l3VPNBgpRequestDTO.getLogNeighborChanges());
        ocnosL3VPNBgpEntity.setScanInterval(l3VPNBgpRequestDTO.getScanInterval());
        ocnosL3VPNBgpEntity.setBestPathDontCompareOriginator(l3VPNBgpRequestDTO.getBestPathDontCompareOriginator());
        ocnosL3VPNBgpEntity.setNoBestPathTieBreak(l3VPNBgpRequestDTO.getNoBestPathTieBreak());
        ocnosL3VPNBgpEntity.setEnableDeterministicMed(l3VPNBgpRequestDTO.getEnableDeterministicMed());
        ocnosL3VPNBgpEntity.setEnforceFirstAsForEbgp(l3VPNBgpRequestDTO.getEnforceFirstAsForEbgp());
        ocnosL3VPNBgpEntity.setNoExternalFailOver(l3VPNBgpRequestDTO.getNoExternalFailOver());
        ocnosL3VPNBgpEntity.setLocalAsCount(l3VPNBgpRequestDTO.getLocalAsCount());
        ocnosL3VPNBgpEntity.setNoClientRouteReflection(l3VPNBgpRequestDTO.getNoClientRouteReflection());
        ocnosL3VPNBgpEntity.setMedType(l3VPNBgpRequestDTO.getMedType());
        ocnosL3VPNBgpEntity.setMultiPathRelax(l3VPNBgpRequestDTO.getMultiPathRelax());
        ocnosL3VPNBgpEntity.setPeerAsNumber(l3VPNBgpRequestDTO.getPeerAsNumber());
        ocnosL3VPNBgpEntity.setEnableMplsNexthopTracking(l3VPNBgpRequestDTO.getEnableMplsNexthopTracking());
        ocnosL3VPNBgpEntity.setIgnoreAigpForBestpath(l3VPNBgpRequestDTO.getIgnoreAigpForBestpath());

        return ocnosL3VPNBgpEntity;
    }
}
