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
            ruleResponseDTO.setRuleId(ruleArray.getJSONObject(i).getString("ruleId"));
            ruleResponseDTO.setAction(ruleArray.getJSONObject(i).getString("action"));
            ruleResponseDTO.setIpdst(ruleArray.getJSONObject(i).getString("ipdst"));
            ruleResponseDTO.setTtl(ruleArray.getJSONObject(i).getString("ttl"));
            ruleResponseDTO.setProtocol(ruleArray.getJSONObject(i).getString("protocol"));
            ruleResponseDTO.setCounters(ruleArray.getJSONObject(i).get("counters").toString());
            ruleResponseDTO.setPriority(ruleArray.getJSONObject(i).has("priority") ? ruleArray.getJSONObject(i).getString("priority") : "");
            ruleResponseDTO.setStats(ruleArray.getJSONObject(i).getString("stats"));
            ruleResponseDTO.setSrcmac(ruleArray.getJSONObject(i).getString("srcmac"));
            ruleResponseDTO.setDestmac(ruleArray.getJSONObject(i).getString("destmac"));
            ruleResponseDTO.setEthertype(ruleArray.getJSONObject(i).getString("ethertype"));
            ruleResponseDTO.setIpsrc(ruleArray.getJSONObject(i).getString("ipsrc"));
            ruleResponseDTO.setSrcipv6(ruleArray.getJSONObject(i).getString("srcipv6"));
            ruleResponseDTO.setSmask(ruleArray.getJSONObject(i).getString("smask"));
            ruleResponseDTO.setDstipv6(ruleArray.getJSONObject(i).getString("dstipv6"));
            ruleResponseDTO.setDmask(ruleArray.getJSONObject(i).getString("dmask"));
            ruleResponseDTO.setSrc_l4port(ruleArray.getJSONObject(i).getString("src_l4port"));
            ruleResponseDTO.setDst_l4port(ruleArray.getJSONObject(i).getString("dst_l4port"));
            ruleResponseDTOList.add(ruleResponseDTO);
        }
        return ruleResponseDTOList;
    }
}
