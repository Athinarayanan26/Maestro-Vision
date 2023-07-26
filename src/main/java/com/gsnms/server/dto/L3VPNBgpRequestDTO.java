package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class L3VPNBgpRequestDTO {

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
}
