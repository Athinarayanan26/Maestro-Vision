package com.gsnms.server.dto;

import com.gsnms.server.entity.RuleEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RuleResponseListDTO {

    private String action;

    private String ipdst;

    private String ttl;

    private String protocol;

    private String counters;

    private String priority;

    private String ruleId;

    private String stats;

    private String srcmac;

    private String destmac;

    private String ethertype;

    private String ipsrc;

    private String srcipv6;

    private String smask;

    private String dstipv6;

    private String dmask;

    private String src_l4port;

    private String dst_l4port;

    private String outervlan;

    private String innervlan;

    public RuleResponseListDTO(RuleEntity ruleEntity) {
        this.action = ruleEntity.getAction();
        this.ipdst = ruleEntity.getIpdst();
        this.ttl = ruleEntity.getTtl();
        this.protocol = ruleEntity.getProtocol();
        this.counters = ruleEntity.getCounters();
        this.priority = ruleEntity.getPriority();
        this.ruleId = String.valueOf(ruleEntity.getRuleId());
        this.stats = ruleEntity.getStats();
        this.srcmac = ruleEntity.getSrcmac();
        this.destmac = ruleEntity.getDestmac();
        this.ethertype = ruleEntity.getEthertype();
        this.ipsrc = ruleEntity.getIpsrc();
        this.srcipv6 = ruleEntity.getSrcipv6();
        this.smask = ruleEntity.getSmask();
        this.dstipv6 = ruleEntity.getDstipv6();
        this.dmask = ruleEntity.getDmask();
        this.src_l4port = ruleEntity.getSrc_l4port();
        this.dst_l4port = ruleEntity.getDst_l4port();
        this.outervlan = ruleEntity.getOutervlan();
        this.innervlan = ruleEntity.getInnervlan();
    }

    public RuleResponseListDTO(RuleResponseDTO ruleEntity) {
            this.action = ruleEntity.getAction();
            this.ipdst = ruleEntity.getIpdst();
            this.ttl = ruleEntity.getTtl();
            this.protocol = ruleEntity.getProtocol();
            this.counters = ruleEntity.getCounters();
            this.priority = ruleEntity.getPriority();
            this.ruleId = String.valueOf(ruleEntity.getRuleId());
            this.stats = ruleEntity.getStats();
            this.srcmac = ruleEntity.getSrcmac();
            this.destmac = ruleEntity.getDestmac();
            this.ethertype = ruleEntity.getEthertype();
            this.ipsrc = ruleEntity.getIpsrc();
            this.srcipv6 = ruleEntity.getSrcipv6();
            this.smask = ruleEntity.getSmask();
            this.dstipv6 = ruleEntity.getDstipv6();
            this.dmask = ruleEntity.getDmask();
            this.src_l4port = ruleEntity.getSrc_l4port();
            this.dst_l4port = ruleEntity.getDst_l4port();
    }
}
