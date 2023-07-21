package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LdpInstanceDTO {

    private String deviceId;

    private String ldpInstance;

    private String routerIdentifier;

    private String pseudowireStatusTlv;

    private String entropyLabelCapabilityEnable;

    private String multicastHelloDisable;

    private String advertiseLabelForDefaultRoute;

    private String importBgpRoutes;

    private String ldpOptimization;

    private String explicitNull;

    private String globalMerge;

    private String propagateRelease;

    private String fastReroute;

    private String autoTargetedSession;

    private String controlMode;

    private String retentionMode;

    private String advertisementMode;

    private String keepaliveTimeout;

    private String keepaliveInterval;

    private String helloInterval;

    private String helloHoldtime;

    private String requestRetryTimeout;

    private String requestRetry;

    private String labelRequestPolicyIpv4;

    private String labelRequestPolicyIpv6;

    private String loopDetectionEnable;

    private String pathVectorLimit;

    private String hopCountLimit;

}
