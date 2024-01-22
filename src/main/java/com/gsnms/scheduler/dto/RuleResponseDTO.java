package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RuleResponseDTO {

    private String ruleId;

    private String action;

    private String ipdst;

    private String ttl;

    private String protocol;

    private String counters;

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

    public static List<RuleResponseDTO> getListFromJSONArray(JSONArray ruleArray) {
        List<RuleResponseDTO> ruleResponseDTOList = new ArrayList<>();
        for (int i = 0; i < ruleArray.length(); i++) {
            RuleResponseDTO ruleResponseDTO = new RuleResponseDTO();
            ruleResponseDTO.setRuleId(ruleArray.getJSONObject(i).getString("rule_id"));
            ruleResponseDTO.setAction(ruleArray.getJSONObject(i).getString("action"));
            ruleResponseDTO.setIpdst(ruleArray.getJSONObject(i).has("dstipv4") ? ruleArray.getJSONObject(i).getString("dstipv4") : null);
            ruleResponseDTO.setTtl(ruleArray.getJSONObject(i).has("ttl") ? ruleArray.getJSONObject(i).getString("ttl") : null);
            ruleResponseDTO.setProtocol(ruleArray.getJSONObject(i).has("protocol") ? ruleArray.getJSONObject(i).getString("protocol") : null);
            ruleResponseDTO.setCounters(ruleArray.getJSONObject(i).has("counters") ? ruleArray.getJSONObject(i).get("counters").toString() : null);
            ruleResponseDTO.setPriority(ruleArray.getJSONObject(i).has("priority") ? ruleArray.getJSONObject(i).getString("priority") : null);
            ruleResponseDTO.setStats(ruleArray.getJSONObject(i).has("stats") ? ruleArray.getJSONObject(i).getString("stats") : null);
            ruleResponseDTO.setSrcmac(ruleArray.getJSONObject(i).has("srcmac") ? ruleArray.getJSONObject(i).getString("srcmac") : null);
            ruleResponseDTO.setDestmac(ruleArray.getJSONObject(i).has("destmac") ? ruleArray.getJSONObject(i).getString("destmac") : null);
            ruleResponseDTO.setEthertype(ruleArray.getJSONObject(i).has("ethertype") ? ruleArray.getJSONObject(i).getString("ethertype") : null);
            ruleResponseDTO.setIpsrc(ruleArray.getJSONObject(i).has("srcipv4") ? ruleArray.getJSONObject(i).getString("srcipv4") : null);
            ruleResponseDTO.setSrcipv6(ruleArray.getJSONObject(i).has("srcipv6") ? ruleArray.getJSONObject(i).getString("srcipv6") : null);
            ruleResponseDTO.setSmask(ruleArray.getJSONObject(i).has("smaskv6") ? ruleArray.getJSONObject(i).getString("smaskv6") : null);
            ruleResponseDTO.setDstipv6(ruleArray.getJSONObject(i).has("dstipv6") ? ruleArray.getJSONObject(i).getString("dstipv6") : null);
            ruleResponseDTO.setDmask(ruleArray.getJSONObject(i).has("dmaskv6") ? ruleArray.getJSONObject(i).getString("dmaskv6") : null);
            ruleResponseDTO.setSrc_l4port(ruleArray.getJSONObject(i).has("src_l4port") ? ruleArray.getJSONObject(i).getString("src_l4port") : null);
            ruleResponseDTO.setDst_l4port(ruleArray.getJSONObject(i).has("dst_l4port") ? ruleArray.getJSONObject(i).getString("dst_l4port") : null);
            ruleResponseDTOList.add(ruleResponseDTO);
        }
        return ruleResponseDTOList;
    }
}
