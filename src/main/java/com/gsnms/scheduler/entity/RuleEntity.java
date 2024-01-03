package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

@Document(collection = "rule")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class RuleEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String mapId;

    private Long ruleId;

    private String action;

    private String ipdst;

    private String ttl;

    private String protocol;

    private Integer counters;

    private String priority;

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

    private Boolean isMatchAll;

    public static RuleEntity getRuleEntity(String deviceId, String mapId, JSONObject ruleObj, Long ruleId) {
        RuleEntity ruleEntity = new RuleEntity();
        ruleEntity.setDeviceId(deviceId);
        ruleEntity.setMapId(mapId);
        ruleEntity.setRuleId(ruleId);
        ruleEntity.setAction(ruleObj.has("action") ? ruleObj.getString("action") : null);
        ruleEntity.setIpdst(ruleObj.has("dstipv4") ? ruleObj.getString("dstipv4") : null);
        ruleEntity.setTtl(ruleObj.has("ttl") ? ruleObj.getString("ttl") : null);
        ruleEntity.setProtocol(ruleObj.has("protocol") ? ruleObj.getString("protocol") : null);
        ruleEntity.setCounters(ruleObj.has("counters") ? Integer.valueOf(ruleObj.get("counters").toString()) : null);
        ruleEntity.setPriority(ruleObj.has("priority") ? ruleObj.getString("priority") : null);
        ruleEntity.setStats(ruleObj.has("stats") ? ruleObj.getString("stats") : null);
        ruleEntity.setSrcmac(ruleObj.has("srcmac") ? ruleObj.getString("srcmac") : null);
        ruleEntity.setDestmac(ruleObj.has("destmac") ? ruleObj.getString("destmac") : null);
        ruleEntity.setEthertype(ruleObj.has("ethertype") ? ruleObj.getString("ethertype") : null);
        ruleEntity.setIpsrc(ruleObj.has("srcipv4") ? ruleObj.getString("srcipv4") : null);
        ruleEntity.setSrcipv6(ruleObj.has("srcipv6") ? ruleObj.getString("srcipv6") : null);
        ruleEntity.setSmask(ruleObj.has("smaskv6") ? ruleObj.getString("smaskv6") : null);
        ruleEntity.setDstipv6(ruleObj.has("dstipv6") ? ruleObj.getString("dstipv6") : null);
        ruleEntity.setDmask(ruleObj.has("dmaskv6") ? ruleObj.getString("dmaskv6") : null);
        ruleEntity.setSrc_l4port(ruleObj.has("src_l4port") ? ruleObj.getString("src_l4port") : null);
        ruleEntity.setDst_l4port(ruleObj.has("dst_l4port") ? ruleObj.getString("dst_l4port") : null);
        ruleEntity.setInnervlan(ruleObj.has("innervlan") ? ruleObj.getString("innervlan") : null);
        ruleEntity.setOutervlan(ruleObj.has("outervlan") ? ruleObj.getString("outervlan") : null);
        ruleEntity.setIsMatchAll(ruleObj.has("match_all") ? ruleObj.getString("match_all").equalsIgnoreCase("true") ? true : null : null);
        return ruleEntity;
    }

    public static RuleEntity updateRuleEntity(RuleEntity ruleEntity, JSONObject ruleObj) {
        ruleEntity.setAction(ruleObj.has("action") ? ruleObj.getString("action") : null);
        ruleEntity.setIpdst(ruleObj.has("dstipv4") ? ruleObj.getString("dstipv4") : null);
        ruleEntity.setTtl(ruleObj.has("ttl") ? ruleObj.getString("ttl") : null);
        ruleEntity.setProtocol(ruleObj.has("protocol") ? ruleObj.getString("protocol") : null);
        ruleEntity.setCounters(ruleObj.has("counters") ? Integer.valueOf(ruleObj.get("counters").toString()) : null);
        ruleEntity.setPriority(ruleObj.has("priority") ? ruleObj.getString("priority") : null);
        ruleEntity.setStats(ruleObj.has("stats") ? ruleObj.getString("stats") : null);
        ruleEntity.setSrcmac(ruleObj.has("srcmac") ? ruleObj.getString("srcmac") : null);
        ruleEntity.setDestmac(ruleObj.has("destmac") ? ruleObj.getString("destmac") : null);
        ruleEntity.setEthertype(ruleObj.has("ethertype") ? ruleObj.getString("ethertype") : null);
        ruleEntity.setIpsrc(ruleObj.has("srcipv4") ? ruleObj.getString("srcipv4") : null);
        ruleEntity.setSrcipv6(ruleObj.has("srcipv6") ? ruleObj.getString("srcipv6") : null);
        ruleEntity.setSmask(ruleObj.has("smaskv6") ? ruleObj.getString("smaskv6") : null);
        ruleEntity.setDstipv6(ruleObj.has("dstipv6") ? ruleObj.getString("dstipv6") : null);
        ruleEntity.setDmask(ruleObj.has("dmaskv6") ? ruleObj.getString("dmaskv6") : null);
        ruleEntity.setSrc_l4port(ruleObj.has("src_l4port") ? ruleObj.getString("src_l4port") : null);
        ruleEntity.setDst_l4port(ruleObj.has("dst_l4port") ? ruleObj.getString("dst_l4port") : null);
        ruleEntity.setInnervlan(ruleObj.has("innervlan") ? ruleObj.getString("innervlan") : null);
        ruleEntity.setOutervlan(ruleObj.has("outervlan") ? ruleObj.getString("outervlan") : null);
        ruleEntity.setIsMatchAll(ruleObj.has("match_all") ? ruleObj.getString("match_all").equalsIgnoreCase("true") ? true : null : null);
        return ruleEntity;
    }
}
