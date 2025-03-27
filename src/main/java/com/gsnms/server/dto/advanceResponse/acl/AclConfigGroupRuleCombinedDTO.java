package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data

@NoArgsConstructor
public class AclConfigGroupRuleCombinedDTO {
    @JsonProperty(value = "Rule Cfg")
    private List<Map<String, Object>> rule_cfg;

    public AclConfigGroupRuleCombinedDTO(List<Map<String, Object>> combinedObj) {
        Object ruleCfgObj;
        String rule_type;
        this.rule_cfg = new ArrayList<>();
        for (Map<String, Object> ruleObj : combinedObj) {
            String innerRuleType = (String) ruleObj.get("rule_type");

            Map<String, Object> ruleCfgMap = (Map<String, Object>) ruleObj.get("rule_cfg");
            HashMap rulecfg = new HashMap();


            if ("tuple4".equals(innerRuleType) || "tuple6".equals(innerRuleType)) {
                rule_type = innerRuleType;
                ruleCfgObj = new AclConfigGroupRuleTupleDTO(ruleCfgMap);
                rulecfg.put("Rule Cfg", ruleCfgObj);
                rulecfg.put("Rule Type", rule_type);
                rule_cfg.add(rulecfg);
            } else if ("l2".equals(innerRuleType)) {
                rule_type = innerRuleType;
                ruleCfgObj = new AclConfigGroupRuleL2DTO(ruleCfgMap);
                rulecfg.put("Rule Cfg", ruleCfgObj);
                rulecfg.put("Rule Type", rule_type);
                rule_cfg.add(rulecfg);
            } else if ("ipset4".equals(innerRuleType) || "ipset4".equals(innerRuleType)) {
                rule_type = innerRuleType;
                ruleCfgObj = new AclConfigGroupRuleIpsetDTO(ruleCfgMap);
                rulecfg.put("Rule Cfg", ruleCfgObj);
                rulecfg.put("Rule Type", rule_type);
                rule_cfg.add(rulecfg);
            }  else if ("url".equals(innerRuleType)) {
                rule_type = innerRuleType;
                ruleCfgObj = new AclConfigGroupRuleUrlDTO(ruleCfgMap);
                rulecfg.put("Rule Cfg", ruleCfgObj);
                rulecfg.put("Rule Type", rule_type);
                rule_cfg.add(rulecfg);
            } else if ("regex".equals(innerRuleType)) {
                rule_type = innerRuleType;
                ruleCfgObj = new AclConfigGroupRuleRegexDTO(ruleCfgMap);
                rulecfg.put("Rule Cfg", ruleCfgObj);
                rulecfg.put("Rule Type", rule_type);
                rule_cfg.add(rulecfg);
            } else if ("tcp_flag".equals(innerRuleType)) {
                rule_type = innerRuleType;
                ruleCfgObj = new AclConfigGroupRuleTcpDTO(ruleCfgMap);
                rulecfg.put("Rule Cfg", ruleCfgObj);
                rulecfg.put("Rule Type", rule_type);
                rule_cfg.add(rulecfg);
            } else if ("packet_type".equals(innerRuleType)) {
                rule_type = innerRuleType;
                ruleCfgObj = new AclConfigGroupRulePacketDTO(ruleCfgMap);
                rulecfg.put("Rule Cfg", ruleCfgObj);
                rulecfg.put("Rule Type", rule_type);
                rule_cfg.add(rulecfg);
            } else if ("imsi".equals(innerRuleType)) {
                rule_type = innerRuleType;
                ruleCfgObj = new AclConfigGroupRuleImsiDTO(ruleCfgMap);
                rulecfg.put("Rule Cfg", ruleCfgObj);
                rulecfg.put("Rule Type", rule_type);
                rule_cfg.add(rulecfg);
            }
        }
    }
    public List<Map<String, Object>> getRuleCfg() {
        return rule_cfg;
    }

}
