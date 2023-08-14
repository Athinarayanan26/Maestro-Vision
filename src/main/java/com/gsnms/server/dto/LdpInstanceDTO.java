package com.gsnms.server.dto;

import com.gsnms.server.entity.OcnosLdpInstanceEntity;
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

    private Boolean pseudowireStatusTlv;

    private Boolean entropyLabelCapabilityEnable;

    private String multicastHelloDisable;

    private String advertiseLabelForDefaultRoute;

    private Boolean importBgpRoutes;

    private Boolean ldpOptimization;

    private Boolean explicitNull;

    private String globalMerge;

    private Boolean propagateRelease;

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

    private Boolean requestRetry;

    private String labelRequestPolicyIpv4;

    private String labelRequestPolicyIpv6;

    private Boolean loopDetectionEnable;

    private String pathVectorLimit;

    private String hopCountLimit;


    public LdpInstanceDTO(OcnosLdpInstanceEntity ocnosLdpInstanceEntity) {
        this.deviceId = ocnosLdpInstanceEntity.getDeviceId();
        this.ldpInstance = ocnosLdpInstanceEntity.getConfig().getLdpInstance();
        this.routerIdentifier = ocnosLdpInstanceEntity.getConfig().getRouterIdentifier();
        this.pseudowireStatusTlv = ocnosLdpInstanceEntity.getConfig().getPseudowireStatusTlv();
        this.entropyLabelCapabilityEnable = ocnosLdpInstanceEntity.getConfig().getEntropyLabelCapabilityEnable();
        this.multicastHelloDisable = ocnosLdpInstanceEntity.getConfig().getMulticastHelloDisable();
        this.advertiseLabelForDefaultRoute = ocnosLdpInstanceEntity.getConfig().getAdvertiseLabelForDefaultRoute();
        this.importBgpRoutes = ocnosLdpInstanceEntity.getConfig().getImportBgpRoutes();
        this.ldpOptimization = ocnosLdpInstanceEntity.getConfig().getLdpOptimization();
        this.explicitNull = ocnosLdpInstanceEntity.getConfig().getExplicitNull();
        this.globalMerge = ocnosLdpInstanceEntity.getConfig().getGlobalMerge();
        this.propagateRelease = ocnosLdpInstanceEntity.getConfig().getPropagateRelease();
        this.fastReroute = ocnosLdpInstanceEntity.getConfig().getFastReroute();
        this.autoTargetedSession = ocnosLdpInstanceEntity.getConfig().getAutoTargetedSession();
        this.controlMode = ocnosLdpInstanceEntity.getLabelManagement().getControlMode();
        this.retentionMode = ocnosLdpInstanceEntity.getLabelManagement().getRetentionMode();
        this.advertisementMode = ocnosLdpInstanceEntity.getLabelManagement().getAdvertisementMode();
        this.keepaliveTimeout = ocnosLdpInstanceEntity.getTimers().getKeepaliveTimeout();
        this.keepaliveInterval = ocnosLdpInstanceEntity.getTimers().getKeepaliveInterval();
        this.helloInterval = ocnosLdpInstanceEntity.getTimers().getHelloInterval();
        this.helloHoldtime = ocnosLdpInstanceEntity.getTimers().getHelloHoldtime();
        this.requestRetryTimeout = ocnosLdpInstanceEntity.getLabelRequestPolicy().getRequestRetryTimeout();
        this.requestRetry = ocnosLdpInstanceEntity.getLabelRequestPolicy().getRequestRetry();
        this.labelRequestPolicyIpv4 = ocnosLdpInstanceEntity.getLabelRequestPolicy().getLabelRequestPolicyIpv4();
        this.labelRequestPolicyIpv6 = ocnosLdpInstanceEntity.getLabelRequestPolicy().getLabelRequestPolicyIpv6();
        this.loopDetectionEnable = ocnosLdpInstanceEntity.getLoopDetectionPolicy().getLoopDetectionEnable();
        this.pathVectorLimit = ocnosLdpInstanceEntity.getLoopDetectionPolicy().getPathVectorLimit();
        this.hopCountLimit = ocnosLdpInstanceEntity.getLoopDetectionPolicy().getHopCountLimit();

    }

    public LdpInstanceDTO(String deviceId, String ldp) {
        this.deviceId = deviceId;
        this.ldpInstance = ldp;
    }
}
