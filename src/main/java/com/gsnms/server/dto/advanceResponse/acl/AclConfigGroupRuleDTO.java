package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class AclConfigGroupRuleDTO {

    @JsonProperty(value = "Rule Cfg")
    private Object rule_cfg;

    @JsonProperty(value = "Rule Type")
    private String rule_type;


    public AclConfigGroupRuleDTO(Map<String, Object> listRuleObj) {
        System.out.println("checking");
        System.out.println("checking"+listRuleObj);
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.rule_type = listRuleObj.containsKey("rule_type") ? advanceCommonUtils.convertToString(listRuleObj.get("rule_type")) : "";
        if (rule_type instanceof String) {
            String direction = (String) rule_type;
            if (isValidRule(direction)) {
                this.rule_type = direction;
            } else {
                this.rule_type = "";
            }
        } else {
            this.rule_type = "";
        }
        switch (this.rule_type) {
            case "tuple4":
            case "tuple6":
                Map<String, Object> listRuleTypeObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleTupleDTO(listRuleTypeObj);
                System.out.println("=====this.rule_cfg ========"+this.rule_cfg );
                break;
            case "ipset4":
            case "ipset6":
                Map<String, Object> ipsetObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleIpsetDTO(ipsetObj);
                break;
            case "l2":
                Map<String, Object> l2Obj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleL2DTO(l2Obj);
                break;
            case "regex":
                Map<String, Object> regexObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleRegexDTO(regexObj);
                break;
            case "packet_type":
                Map<String, Object> packetObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRulePacketDTO(packetObj);
                break;
            case "imsi":
                Map<String, Object> imsiObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleImsiDTO(imsiObj);
                break;
            case "url":
                Map<String, Object> urlObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleUrlDTO(urlObj);
                break;
            case "tcp_flag":
                Map<String, Object> tcpObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleTcpDTO(tcpObj);
                break;
            case "combined":
                Map<String, Object> combinedObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleCombinedDTO(combinedObj);
                break;
            default:
                throw new IllegalArgumentException("Unknown rule_type: " + this.rule_type);
        }

    }

    public AclConfigGroupRuleDTO(Map<String, Object> mapValue, String isUpdate) {


        System.out.println("======mapValue=====" + mapValue);
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.rule_type = mapValue.containsKey("Rule Type") ? advanceCommonUtils.convertToString(mapValue.get("Rule Type")) : "";
        if (rule_type instanceof String) {
            String direction = (String) rule_type;
            if (isValidRule(direction)) {
                this.rule_type = direction;
            } else {
                this.rule_type = "";
            }
        } else {
            this.rule_type = "";
        }
        System.out.println("rule type in group rule DTO" + rule_type);
        switch (this.rule_type) {
            case "tuple4":
            case "tuple6":
                Map<String, Object> listRuleTypeObj = (Map<String, Object>) mapValue.get("Rule Cfg");
                this.rule_cfg = new AclConfigGroupRuleTupleDTO(listRuleTypeObj, isUpdate);
                break;
            case "ipset4":
            case "ipset6":
                System.out.println("=====ipset6===");
                Map<String, Object> ipsetObj = (Map<String, Object>) mapValue.get("Rule Cfg");
                this.rule_cfg = new AclConfigGroupRuleIpsetDTO(ipsetObj);
                break;
            case "l2":
                Map<String, Object> l2Obj = (Map<String, Object>) mapValue.get("Rule Cfg");
                this.rule_cfg = new AclConfigGroupRuleL2DTO(l2Obj, isUpdate);
                break;
            case "regex":
                Map<String, Object> regexObj = (Map<String, Object>) mapValue.get("Rule Cfg");
                this.rule_cfg = new AclConfigGroupRuleRegexDTO(regexObj);
                break;
            case "packet_type":
                Map<String, Object> packetObj = (Map<String, Object>) mapValue.get("Rule Cfg");
                this.rule_cfg = new AclConfigGroupRulePacketDTO(packetObj);
                break;
            case "imsi":
                Map<String, Object> imsiObj = (Map<String, Object>) mapValue.get("Rule Cfg");
                this.rule_cfg = new AclConfigGroupRuleImsiDTO(imsiObj);
                break;
            case "url":
                Map<String, Object> urlObj = (Map<String, Object>) mapValue.get("Rule Cfg");
                this.rule_cfg = new AclConfigGroupRuleUrlDTO(urlObj);
                break;
            case "tcp_flag":
                Map<String, Object> tcpObj = (Map<String, Object>) mapValue.get("Rule Cfg");
                this.rule_cfg = new AclConfigGroupRuleTcpDTO(tcpObj);
                break;
            case "combined":
                List<Map<String, Object>> combinedObj = (List<Map<String, Object>>) mapValue.get("Rule Cfg");
                System.out.println("rule cfrg in group rule" + combinedObj);
                this.rule_cfg = new AclConfigGroupRuleCombinedDTO(combinedObj, isUpdate);
                break;
            default:
                throw new IllegalArgumentException("Unknown rule_type: " + this.rule_type);
        }

    }

    private boolean isValidRule(String direction) {
        return "tuple4".equals(direction) || "tuple6".equals(direction) || "ipset4".equals(direction) || "ipset6".equals(direction) || "l2".equals(direction) || "regex".equals(direction) || "packet_type".equals(direction) || "imsi".equals(direction) || "url".equals(direction) || "tcpflag".equals(direction) || "combined".equals(direction);
    }


    public void validate() {
        if (!isKnownRuleType(rule_type)) {
            throw new IllegalArgumentException("Unknown rule_type: " + rule_type);
        }
    }

    private boolean isKnownRuleType(String ruleType) {
        return "tuple4".equals(ruleType) || "ipset4".equals(ruleType);
    }


    public Object toMap() {
        System.out.println("===mapping=====");
        Map<String, Object> resultMap = new HashMap<>();
        //  resultMap.put("rule_type", this.rule_type);
        Map<String, Object> ruleCfgMap = null;


        switch (this.rule_type) {
            case "ipset4":
            case "ipset6":
                if (this.rule_cfg != null) {
                    AclConfigGroupRuleIpsetDTO value = new AclConfigGroupRuleIpsetDTO((Map<String, Object>) this.rule_cfg);
                    ruleCfgMap = value.toMap((Map<String, Object>) this.rule_cfg);
                    System.out.println("result map====" + resultMap);
                }
                break;
            case "tuple4":
            case "tuple6":
                if (this.rule_cfg != null) {
                    AclConfigGroupRuleTupleDTO value = new AclConfigGroupRuleTupleDTO((Map<String, Object>) this.rule_cfg);
                    ruleCfgMap = value.toMap((Map<String, Object>) this.rule_cfg);
                    System.out.println("result map====" + resultMap);
                }
                break;
        }
        return ruleCfgMap;
    }
}





