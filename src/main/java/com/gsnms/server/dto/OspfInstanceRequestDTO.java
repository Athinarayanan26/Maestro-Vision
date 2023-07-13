package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OspfInstanceRequestDTO {

    private String deviceId;

    private String ospfId;

    private String vrfName;

    private String routerId;

    private String floodReduction;

    private String rfc1583Compatibility;

    private String databaseSummary;

    private String bfdEnableAllInterfaces;

    private String logAdjacencyChanges;

    private String shutdown;

    private String areaBorderType;

    private String referenceBandwidth;

    private String maxDatabaseDescriptors;

    private String p2pRfcIncompatible;

    private String contextName;

    private String disableCspf;

    private String enableVrfLite;

    private String disableOpaqueLsa;

    private String disableTrafficEngineering;

    private String disableGracefulRestart;

    private String linkLocalSignaling;

    private String instance;

}
