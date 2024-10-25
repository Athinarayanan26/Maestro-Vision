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

    public AclConfigGroupRuleCombinedDTO(Map<String, Object> combinedObj) {

        List<Map<String, Object>> ruleCfgList = (List<Map<String, Object>>) combinedObj.get("Rule Cfg");
        for (Map<String, Object> ruleObj : ruleCfgList) {
            String ruleType = (String) ruleObj.get("Rule Type");

            Map<String, Object> ruleCfgMap = (Map<String, Object>) ruleObj.get("Rule Cfg");
            this.rule_cfg = new ArrayList<>();
            // Handle different rule types
            if ("tuple4".equals(ruleType)) {
                AclConfigGroupRuleTupleDTO ruleTupleDTO = new AclConfigGroupRuleTupleDTO(ruleCfgMap);
                // Do something with tupleDTO, like adding to the list or map
                System.out.println("Tuple DTO created: " + rule_cfg);
            } else if ("l2".equals(ruleType)) {
                AclConfigGroupRuleL2DTO l2DTO = new AclConfigGroupRuleL2DTO(ruleCfgMap);
                // Do something with l2DTO, like adding to the list or map
                System.out.println("L2 DTO created: " + rule_cfg);
            }
        }
    }

    public AclConfigGroupRuleCombinedDTO(List<Map<String, Object>> combinedObj, String isupdate) {
        Object ruleCfgObj;
        String rule_type;
        this.rule_cfg = new ArrayList<>();
        for (Map<String, Object> ruleObj : combinedObj) {
            String innerRuleType = (String) ruleObj.get("Rule Type");
            System.out.println("======================rule type===============" + innerRuleType);

            Map<String, Object> ruleCfgMap = (Map<String, Object>) ruleObj.get("Rule Cfg");
            System.out.println("======================rule cfg===============" + ruleCfgMap);
            HashMap rulecfg = new HashMap();


            if ("tuple4".equals(innerRuleType)) {
                rule_type = innerRuleType;
                ruleCfgObj = new AclConfigGroupRuleTupleDTO(ruleCfgMap, isupdate);
                rulecfg.put("rule_cfg", ruleCfgObj);
                rulecfg.put("rule_type", rule_type);
                rule_cfg.add(rulecfg);
                System.out.println("Tuple DTO created: " + rule_cfg);
            } else if ("l2".equals(innerRuleType)) {
                rule_type = innerRuleType;
                ruleCfgObj = new AclConfigGroupRuleL2DTO(ruleCfgMap, isupdate);
                rulecfg.put("rule_cfg", ruleCfgObj);
                rulecfg.put("rule_type", rule_type);
                rule_cfg.add(rulecfg);
                System.out.println("L2 DTO created: " + rule_cfg);
            }

        }
        System.out.println("rule cfg combine after for loop=================== : " + rule_cfg);
    }



    public Map<String, Object> toMap() {
        System.out.println("rulecfg==============");
        return null;
    }
}
