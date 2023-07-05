package com.gsnms.server.dto;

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
}
