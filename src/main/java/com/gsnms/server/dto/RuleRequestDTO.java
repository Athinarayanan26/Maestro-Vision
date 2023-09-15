package com.gsnms.server.dto;

import com.gsnms.server.entity.RuleEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RuleRequestDTO {

    private String action;

    private String ipdst;

    private String ttl;

    private String protocol;

    private String counters;

    private String priority;

    private String deviceId;

    private String mapId;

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

    private String innervlan;

    private String outervlan;

    private Boolean isUpdate;

    private Boolean isMatchAll;

    public static RuleEntity setRule(RuleEntity ruleEntity, RuleRequestDTO ruleRequestDTO) {
        ruleEntity.setDeviceId(ruleRequestDTO.getDeviceId());
        ruleEntity.setMapId(ruleRequestDTO.getMapId());
        ruleEntity.setRuleId(Long.valueOf(ruleRequestDTO.getRuleId()));
        ruleEntity.setAction(ruleRequestDTO.getAction() != null ? ruleRequestDTO.getAction() : null);
        ruleEntity.setIpdst(ruleRequestDTO.getIpdst() != null ? ruleRequestDTO.getIpdst() : null);
        ruleEntity.setPriority(ruleRequestDTO.getPriority() != null ? ruleRequestDTO.getPriority() : null);
        ruleEntity.setCounters(0);
        ruleEntity.setTtl(ruleRequestDTO.getTtl() != null ? ruleRequestDTO.getTtl() : null);
        ruleEntity.setProtocol(ruleRequestDTO.getProtocol() != null ? ruleRequestDTO.getProtocol() : null);
        ruleEntity.setStats(ruleRequestDTO.getStats() != null ? ruleRequestDTO.getStats() : null);
        ruleEntity.setSrcmac(ruleRequestDTO.getSrcmac() != null ? ruleRequestDTO.getSrcmac() : null);
        ruleEntity.setDestmac(ruleRequestDTO.getDestmac() != null ? ruleRequestDTO.getDestmac() : null);
        ruleEntity.setEthertype(ruleRequestDTO.getEthertype() != null ? ruleRequestDTO.getEthertype() : null);
        ruleEntity.setIpsrc(ruleRequestDTO.getIpsrc() != null ? ruleRequestDTO.getIpsrc() : null);
        ruleEntity.setSrcipv6(ruleRequestDTO.getSrcipv6() != null ? ruleRequestDTO.getSrcipv6() : null);
        ruleEntity.setSmask(ruleRequestDTO.getSmask() != null ? ruleRequestDTO.getSmask() : null);
        ruleEntity.setDstipv6(ruleRequestDTO.getDstipv6() != null ? ruleRequestDTO.getDstipv6() : null);
        ruleEntity.setDmask(ruleRequestDTO.getDmask() != null ? ruleRequestDTO.getDmask() : null);
        ruleEntity.setSrc_l4port(ruleRequestDTO.getSrc_l4port() != null ? ruleRequestDTO.getSrc_l4port() : null);
        ruleEntity.setDst_l4port(ruleRequestDTO.getDst_l4port() != null ? ruleRequestDTO.getDst_l4port() : null);
        ruleEntity.setInnervlan(ruleRequestDTO.getInnervlan() != null ? ruleRequestDTO.getInnervlan() : null);
        ruleEntity.setOutervlan(ruleRequestDTO.getOutervlan() != null ? ruleRequestDTO.getOutervlan() : null);
        if (ruleRequestDTO.getIsMatchAll() != null && ruleRequestDTO.getIsMatchAll()) {
            ruleEntity.setIsMatchAll(ruleRequestDTO.getIsMatchAll());
        } else {
            ruleEntity.setIsMatchAll(null);
        }
        return ruleEntity;
    }
}
