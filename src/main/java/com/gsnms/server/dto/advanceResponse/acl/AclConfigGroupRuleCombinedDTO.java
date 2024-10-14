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
    private Object rule_cfg;

//    @JsonProperty(value = "Rule Cfg")


    @JsonProperty(value = "Rule Type")
    private String rule_type;

    public AclConfigGroupRuleCombinedDTO(Map<String, Object> combinedObj) {
//        try {
//            ObjectMapper objectMapper = new ObjectMapper();
//            String combinedString = objectMapper.writeValueAsString(combinedObj);
//            JsonNode combinedNode = objectMapper.readTree(combinedString);
//
//            JsonNode ruleCfgArray = combinedNode.get("Rule Cfg");
//            for (Iterator<JsonNode> it = ruleCfgArray.elements(); it.hasNext(); ) {
//                JsonNode ruleCfgObject = it.next();
//                String ruleType = ruleCfgObject.get("Rule Type").asText();
//                JsonNode ruleCfg = ruleCfgObject.get("Rule Cfg");
//
//                System.out.println("rule type: " + ruleType);
//                System.out.println("rule cfg: " + ruleCfg);
//                System.out.println("========================================================================");
//
//                if ("tuple4".equals(ruleType)) {
//                    Map<String, Object> listRuleTypeObj = (Map<String, Object>) combinedObj.get("Rule Cfg");
//                   if (listRuleTypeObj != null) {
//                        this.rule_cfg = new AclConfigGroupRuleTupleDTO(listRuleTypeObj);
//                    }
//                } else if ("l2".equals(ruleType)) {
//                    Map<String, Object> listRuleTypeObj = (Map<String, Object>) combinedObj.get("Rule Cfg");
//                    if (listRuleTypeObj != null) {
//                        this.rule_cfg = new AclConfigGroupRuleL2DTO(listRuleTypeObj);
//                    }
//                }
//            }
//        } catch (JsonProcessingException e) {
//            throw new RuntimeException(e);
//        }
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
        List<Object> combinerule_cfg = new ArrayList<>();
        HashMap rulecfg = new HashMap();
        for (Map<String, Object> ruleObj : combinedObj) {
            String ruleType = (String) ruleObj.get("Rule Type");
            System.out.println("======================rule type===============" + ruleType);


            Map<String, Object> ruleCfgMap = (Map<String, Object>) ruleObj.get("Rule Cfg");
            System.out.println("======================rule cfg===============" + ruleCfgMap);

            // Handle different rule types
            if ("tuple4".equals(ruleType)) {
                this.rule_type = ruleType;
                this.rule_cfg = new AclConfigGroupRuleTupleDTO(ruleCfgMap, isupdate);
                rulecfg.put("rule_cfg", rule_cfg);
                rulecfg.put("rule_type", rule_type);
                combinerule_cfg.add(rulecfg);
                System.out.println("Tuple DTO created: " + rule_cfg);
            } else if ("l2".equals(ruleType)) {
                this.rule_type = ruleType;
                this.rule_cfg = new AclConfigGroupRuleL2DTO(ruleCfgMap, isupdate);
                rulecfg.put("rule_cfg", rule_cfg);
                rulecfg.put("rule_type", rule_type);
                combinerule_cfg.add(rulecfg);
                System.out.println("L2 DTO created: " + rule_cfg);
            }
//            combinerule_cfg.add(rule_cfg);
        }
        System.out.println("rule cfg combine after for loop=================== : " + combinerule_cfg);
    }
}
