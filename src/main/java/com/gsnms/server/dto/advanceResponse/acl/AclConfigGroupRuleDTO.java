package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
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

        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.rule_type = listRuleObj.containsKey("rule_type") ? advanceCommonUtils.convertToString(listRuleObj.get("rule_type")) : "";
        if (rule_type instanceof String) {
            String direction =  rule_type;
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

            case "url":
                Map<String, Object> urlObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleUrlDTO(urlObj);
                break;

            case "tcpflag":
                Map<String, Object> tcpObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleTcpDTO(tcpObj);
                break;

            case "combined":
                List<Map<String, Object>> combinedObj = (List<Map<String, Object>>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleCombinedDTO(combinedObj).getRuleCfg();
                break;
/*      Commenting out unsupported rule types as per V1 doc
            case "gre":
                Map<String, Object> greobj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleGreDTO(greobj);
                break;

            case "imsi":
                Map<String, Object> imsiObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleImsiDTO(imsiObj);
                break;

            case "imei":
                Map<String, Object> imeiObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleImeiDTO(imeiObj);
                break;

            case "msisdn":
                Map<String, Object> msisdnObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleMsisdnDTO(msisdnObj);
                break;

            case "tac":
                Map<String, Object> tacObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleTacDTO(tacObj);
                break;

            case "ci":
                Map<String, Object> ciObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleCiDTO(ciObj);
                break;

            case "sip":
                Map<String, Object> sipObj = (Map<String, Object>) listRuleObj.get("rule_cfg");
                this.rule_cfg = new AclConfigGroupRuleSipDTO(sipObj);
                break;
*/
            default:
                throw new IllegalArgumentException("Unknown rule_type: " + this.rule_type);
        }

    }

    private boolean isValidRule(String direction) {
        return "tuple4".equals(direction) || "tuple6".equals(direction) || "ipset4".equals(direction) || "ipset6".equals(direction)
                || "l2".equals(direction) || "regex".equals(direction) || "packet_type".equals(direction) || "imsi".equals(direction)
                || "url".equals(direction) || "tcpflag".equals(direction) || "combined".equals(direction) || "gre".equals(direction)
                || "imei".equals(direction) || "msisdn".equals(direction) || "tac".equals(direction) || "ci".equals(direction)
                || "sip".equals(direction) ;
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
        Map<String, Object> resultMap = new HashMap<>();

        Map<String, Object> finalMap = new HashMap<>();

        // Get the rule configuration map based on the rule type
        Map<String, Object> ruleCfgMap = getRuleCfgMap(this.rule_type, this.rule_cfg);
        resultMap.put("rule_type", this.rule_type);

        // Populate the result map with the rule type and rule configuration if available
        if (ruleCfgMap != null) {
            resultMap.put("rule_type", this.rule_type);
            resultMap.put("rule_cfg", ruleCfgMap);
        }

        switch (this.rule_type) {
            case "combined":
                if (this.rule_cfg != null) {
                  //  Map<String, Object> resultMap = new HashMap<>();
                    List<Map<String, Object>> ruleConfigsList = new ArrayList<>(); // List to hold all ruleConfig maps


                    if (this.rule_cfg instanceof List) {
                        List<Map<String, Object>> ruleCfgList = (List<Map<String, Object>>) this.rule_cfg;

                        for (Map<String, Object> ruleObj : ruleCfgList) {
                            String ruleType = (String) ruleObj.get("Rule Type");

                            Map<String, Object> ruleConfig = new HashMap<>();
                            Map<String, Object> ruleCfg = new HashMap<>();

                            ruleConfig.put("rule_type", ruleType);

                            if (ruleObj.containsKey("Rule Cfg") && ruleObj.get("Rule Cfg") instanceof Map) {
                                ruleCfg = (Map<String, Object>) ruleObj.get("Rule Cfg");
                            }

                            Map<String, Object> ruleMapInstance = getRuleCfgMap(ruleType, ruleCfg);
                            ruleConfig.put("rule_cfg", ruleMapInstance);

                            ruleConfigsList.add(ruleConfig);
                        }

                        resultMap.put("rule_cfg", ruleConfigsList);

                    }
                }
                break;
        }
        return resultMap;
    }

    private Map<String, Object> getRuleCfgMap(String ruleType, Object ruleCfg) {

        if (ruleCfg == null) {
            return null;
        }

        Map<String, Object> ruleCfgMap = null;

        switch (ruleType) {
            case "ipset4":
            case "ipset6":
                AclConfigGroupRuleIpsetDTO ipsetValue = new AclConfigGroupRuleIpsetDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = ipsetValue.toMap((Map<String, Object>) ruleCfg);
                break;

            case "tuple4":
            case "tuple6":
                AclConfigGroupRuleTupleDTO tupleValue = new AclConfigGroupRuleTupleDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = tupleValue.toMap((Map<String, Object>) ruleCfg);
                break;

            case "l2":
                AclConfigGroupRuleL2DTO l2Value = new AclConfigGroupRuleL2DTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = l2Value.toMap((Map<String, Object>) ruleCfg);
                break;

            case "regex":
                AclConfigGroupRuleRegexDTO regexValue = new AclConfigGroupRuleRegexDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = regexValue.toMap((Map<String, Object>) ruleCfg);
                break;

            case "packet_type":
                AclConfigGroupRulePacketDTO packetValue = new AclConfigGroupRulePacketDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = packetValue.toMap((Map<String, Object>) ruleCfg);
                break;

            case "url":
                AclConfigGroupRuleUrlDTO urlValue = new AclConfigGroupRuleUrlDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = urlValue.toMap((Map<String, Object>) ruleCfg);
                break;

            case "tcpflag":
                AclConfigGroupRuleTcpDTO tcpValue = new AclConfigGroupRuleTcpDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = tcpValue.toMap((Map<String, Object>) ruleCfg);
                break;

/*      Commenting out unsupported rule types as per V1 doc
            case "gre":
                AclConfigGroupRuleGreDTO greValue = new AclConfigGroupRuleGreDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = greValue.toMap((Map<String, Object>) ruleCfg);
                break;

            case "imsi":
                AclConfigGroupRuleImsiDTO imsiValue = new AclConfigGroupRuleImsiDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = imsiValue.toMap((Map<String, Object>) ruleCfg);
                break;

            case "imei":
                AclConfigGroupRuleImeiDTO imeiValue = new AclConfigGroupRuleImeiDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = imeiValue.toMap((Map<String, Object>) ruleCfg);
                break;

            case "msisdn":
                AclConfigGroupRuleMsisdnDTO msisdnValue = new AclConfigGroupRuleMsisdnDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = msisdnValue.toMap((Map<String, Object>) ruleCfg);
                break;

            case "tac":
                AclConfigGroupRuleTacDTO tacValue = new AclConfigGroupRuleTacDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = tacValue.toMap((Map<String, Object>) ruleCfg);
                break;

            case "ci":
                AclConfigGroupRuleCiDTO ciValue = new AclConfigGroupRuleCiDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = ciValue.toMap((Map<String, Object>) ruleCfg);
                break;

            case "sip":
                AclConfigGroupRuleSipDTO sipValue = new AclConfigGroupRuleSipDTO((Map<String, Object>) ruleCfg);
                ruleCfgMap = sipValue.toMap((Map<String, Object>) ruleCfg);
                break;
    */
            default:
                System.out.println("Unknown rule type: " + ruleType);
        }
        return ruleCfgMap;
    }
}





