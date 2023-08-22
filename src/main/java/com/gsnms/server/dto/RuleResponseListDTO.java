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

    private Boolean isMatchAll;

    public RuleResponseListDTO(RuleEntity ruleEntity) {
        this.action = ruleEntity.getAction() != null ? ruleEntity.getAction() : null;
        this.ipdst = ruleEntity.getIpdst() != null ? ruleEntity.getIpdst() : null;
        this.ttl = ruleEntity.getTtl() != null ? ruleEntity.getTtl() : null;
        this.protocol = ruleEntity.getProtocol() != null ? ruleEntity.getProtocol() : null;
        this.counters = ruleEntity.getCounters() != null ? ruleEntity.getCounters().toString() : null;
        this.priority = ruleEntity.getPriority() != null ? ruleEntity.getPriority() : null;
        this.ruleId = String.valueOf(ruleEntity.getRuleId());
        this.stats = ruleEntity.getStats() != null ? ruleEntity.getStats() : null;
        this.srcmac = ruleEntity.getSrcmac() != null ? ruleEntity.getSrcmac() : null;
        this.destmac = ruleEntity.getDestmac() != null ? ruleEntity.getDestmac() : null;
        this.ethertype = ruleEntity.getEthertype() != null ? ruleEntity.getEthertype() : null;
        this.ipsrc = ruleEntity.getIpsrc() != null ? ruleEntity.getIpsrc() : null;
        this.srcipv6 = ruleEntity.getSrcipv6() != null ? ruleEntity.getSrcipv6() : null;
        this.smask = ruleEntity.getSmask() != null ? ruleEntity.getSmask() : null;
        this.dstipv6 = ruleEntity.getDstipv6() != null ? ruleEntity.getDstipv6() : null;
        this.dmask = ruleEntity.getDmask() != null ? ruleEntity.getDmask() : null;
        this.src_l4port = ruleEntity.getSrc_l4port() != null ? ruleEntity.getSrc_l4port() : null;
        this.dst_l4port = ruleEntity.getDst_l4port() != null ? ruleEntity.getDst_l4port() : null;
        this.outervlan = ruleEntity.getOutervlan() != null ? ruleEntity.getOutervlan() : null;
        this.innervlan = ruleEntity.getInnervlan() != null ? ruleEntity.getInnervlan() : null;
        this.isMatchAll = ruleEntity.getIsMatchAll() != null ? ruleEntity.getIsMatchAll() : null;
    }
}
