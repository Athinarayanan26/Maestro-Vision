package com.gsnms.server.utils;


import com.gsnms.server.dto.advanceResponse.acl.*;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigListDTO;
import org.springframework.stereotype.Service;

import java.util.*;
@Service
public class MapPostUtils {

    public Map<String, Object> getElagNewData(ElagConfigDTO baseDTO) {
//        ObjectMapper objectMapper = new ObjectMapper();
//        objectMapper.configure(MapperFeature.USE_ANNOTATIONS, false);
        Map<String, Object> mapRequest = new HashMap<>();
        System.out.println("Received ElagConfigDTO: " + baseDTO);

        for (Map.Entry<String, ElagConfigListDTO> entry : baseDTO.getInterfaceId().entrySet()) {
        }
        return mapRequest;
    }

    public Map<String, Object> getAclNewData(AclConfigDTO aclConfigGroupRuleDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        System.out.println("Received AclConfigDTO: " + aclConfigGroupRuleDTO);

        for (Map.Entry<String, AclConfigGroupsNoDTO> groupEntry : aclConfigGroupRuleDTO.getGroups().entrySet()) {
            String groupId = groupEntry.getKey();
            String numericGroupIdStr = groupId.replaceAll("[^0-9]", "");
            Integer numericGroupId = Integer.parseInt(numericGroupIdStr);
            AclConfigGroupsNoDTO groupDTO = groupEntry.getValue();

            Map<String, Object> groupConfigMap = new HashMap<>();
            Map<String, Object> ruleCfgMap = new HashMap<>();

            for (Map.Entry<String, AclConfigGroupRuleDTO> ruleEntry : groupDTO.getRules().entrySet()) {
                String ruleId = ruleEntry.getKey();
                AclConfigGroupRuleDTO ruleDTO = ruleEntry.getValue();

                Map<String, Object> ruleConfigMap = new HashMap<>();
                ruleConfigMap.put("rule_type", ruleDTO.getRule_type());
                if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleTuple) || Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleTuple6)) {
                    if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleTupleDTO) {
                        AclConfigGroupRuleTupleDTO tupleDTO = (AclConfigGroupRuleTupleDTO) ruleDTO.getRule_cfg();
                        ruleCfgMap = getRuleCfgByTupleType(tupleDTO, ruleCfgMap, ruleConfigMap);
                    }
                    ruleConfigMap.put("rule_cfg", ruleCfgMap);
                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleIpset) || Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleIpset6)) {
                    ruleCfgMap = getRuleCfgByIpsetType(ruleDTO, ruleCfgMap, ruleConfigMap);
                    ruleConfigMap.put("rule_cfg", ruleCfgMap);
                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleL2)) {
//                    if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleL2DTO) {
//                        AclConfigGroupRuleL2DTO l2DTO = (AclConfigGroupRuleL2DTO) ruleDTO.getRule_cfg();
//                        ruleCfgMap = getRuleCfgByL2Type(l2DTO, ruleCfgMap, ruleConfigMap);
//                    }
                    ruleConfigMap.put("rule_cfg", ruleCfgMap);
                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleRegex)) {

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.rulePacket)) {
                    ruleCfgMap = getRuleCfgByPacketType(ruleDTO, ruleCfgMap, ruleConfigMap);
                    ruleConfigMap.put("rule_cfg", ruleCfgMap);
                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleImsi)) {

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleUrl)) {

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleTcp)) {

                } else { //for combined rule type
                    List<Map<String, Object>> ruleCfgList = getRuleCfgByCombinedType(ruleDTO, ruleCfgMap, ruleConfigMap);
                    ruleConfigMap.put("rule_cfg", ruleCfgList);
                }
                groupConfigMap.put(ruleId, ruleConfigMap);

                mapRequest.put(groupId, groupConfigMap);
            }
        }
        return mapRequest;
    }

    private List<Map<String, Object>> getRuleCfgByCombinedType(AclConfigGroupRuleDTO ruleDTO, Map<String, Object> ruleCfgMap, Map<String, Object> ruleConfigMap) {
        List<Map<String, Object>> ruleCfgList = new ArrayList<>();
//        List<Map<String, Object>> rulesMap = new ArrayList<>();
        if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleCombinedDTO) {
            AclConfigGroupRuleCombinedDTO combinedDTO = (AclConfigGroupRuleCombinedDTO) ruleDTO.getRule_cfg();
//            List<Object> ruleCfgs =  combinedDTO.getRule_cfg();
//            rulesMap =
            String ruleIdCom = ruleDTO.getRule_type();
            System.out.println("======================rule type===============" + ruleIdCom);
//            List<Object> ruleList = combinedDTO.getRule_cfg();
//            System.out.println("======================combined rule cfg after list converstion===============" + ruleList);
//            Map<String, Object> singleRuleConfig = new HashMap<>();
//            for (Object ruleObj : ruleList) {
//                System.out.println("======================rule obj of list===============" + ruleObj);
//                if (ruleObj instanceof AclConfigGroupRuleTupleDTO) {
////                    if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleTuple) || Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleTuple6)) {
//                    singleRuleConfig = getRuleCfgByTupleType((AclConfigGroupRuleTupleDTO) ruleObj, ruleCfgMap, ruleConfigMap);
//                    System.out.println("======================singleRuleConfig of tuple===============" + singleRuleConfig);
//                } else if (ruleObj instanceof AclConfigGroupRuleL2DTO) {
////                    singleRuleConfig = getRuleCfgByL2Type((AclConfigGroupRuleL2DTO) ruleObj, ruleCfgMap, ruleConfigMap);
//                    System.out.println("======================singleRuleConfig of l2===============" + singleRuleConfig);
//                }
//                ruleCfgList.add(singleRuleConfig);
//            }
//            rulesMap.add(ruleIdCom, ruleCfgList);
//            System.out.println("======================rulesmap ===============" + rulesMap);
//                    ruleConfigMap.put("rule_type", ruleDTO.getRule_type());
//                    rulesMap.put(, ruleCfgList);
        }
        return ruleCfgList;
    }

    private Map<String, Object> getRuleCfgByL2Type(AclConfigGroupRuleL2DTO l2DTO, Map<String, Object> ruleCfgMap, Map<String, Object> ruleConfigMap) {

            if (l2DTO.getDmac() != null && !l2DTO.getDmac().isEmpty()) {
                ruleCfgMap.put("dmac", l2DTO.getDmac());
            }
            if (l2DTO.getDmac() != null && !l2DTO.getDmac().isEmpty()) {
                ruleCfgMap.put("smac", l2DTO.getSmac());
            }
            if (l2DTO.getDmac() != null && !l2DTO.getDmac().isEmpty()) {
                ruleCfgMap.put("ether_type", l2DTO.getEther_type());
            }
            if (l2DTO.getVlan_l1() != -1) {
                ruleCfgMap.put("vlan_l1", l2DTO.getVlan_l1());
            }
            if (l2DTO.getVlan_l2() != -1) {
                ruleCfgMap.put("vlan_l2", l2DTO.getVlan_l2());
            }
            if (l2DTO.getVlan_l3() != -1) {
                ruleCfgMap.put("vlan_l3", l2DTO.getVlan_l3());
            }
            if (l2DTO.getVlan_l4() != -1) {
                ruleCfgMap.put("vlan_l4", l2DTO.getVlan_l4());
            }
//            ruleConfigMap.put("rule_cfg", ruleCfgMap);

        return ruleCfgMap;
    }

    private Map<String, Object> getRuleCfgByPacketType(AclConfigGroupRuleDTO ruleDTO, Map<String, Object> ruleCfgMap, Map<String, Object> ruleConfigMap) {
        if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRulePacketDTO) {
            AclConfigGroupRulePacketDTO packetDTO = (AclConfigGroupRulePacketDTO) ruleDTO.getRule_cfg();
            if (packetDTO.getPacket_type() != null && !packetDTO.getPacket_type().isEmpty()) {
                ruleCfgMap.put("packet_type", packetDTO.getPacket_type());
            }
//            ruleConfigMap.put("rule_cfg", ruleCfgMap);
        }
        return ruleCfgMap;
    }

    private Map<String, Object> getRuleCfgByIpsetType(AclConfigGroupRuleDTO ruleDTO, Map<String, Object> ruleCfgMap, Map<String, Object> ruleConfigMap) {
        if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleIpsetDTO) {
            AclConfigGroupRuleIpsetDTO ipsetDTO = (AclConfigGroupRuleIpsetDTO) ruleDTO.getRule_cfg();
//                        ruleCfgMap.put("dip", ipsetDTO.getDip());
//                        ruleCfgMap.put("sip", ipsetDTO.getSip());
//                        ruleCfgMap.put("sport", ipsetDTO.getSport());
//                        ruleCfgMap.put("dport", ipsetDTO.getDport());
//                        ruleCfgMap.put("proto", ipsetDTO.getProto());
            if (ipsetDTO.getDip() != null && !ipsetDTO.getDip().isEmpty()) {
                ruleCfgMap.put("dip", ipsetDTO.getDip());
            }
            if (ipsetDTO.getSip() != null && !ipsetDTO.getSip().isEmpty()) {
                ruleCfgMap.put("sip", ipsetDTO.getSip());
            }
            if (ipsetDTO.getSport() != -1) {
                ruleCfgMap.put("sport", ipsetDTO.getSport());
            }
//                        if (ipsetDTO.getDport() != -1) {
//                            ruleCfgMap.put("dport", ipsetDTO.getDport()); DPORT is not accepting in the device itself....
//                        }
            if (ipsetDTO.getProto() != -1) {
                ruleCfgMap.put("proto", ipsetDTO.getProto());
            }

//            ruleConfigMap.put("rule_cfg", ruleCfgMap);
        }
        return ruleCfgMap;
    }

    private Map<String, Object> getRuleCfgByTupleType(AclConfigGroupRuleTupleDTO tupleDTO, Map<String, Object> ruleCfgMap, Map<String, Object> ruleConfigMap) {

//                        Map<String, Object> ruleCfgMap = new HashMap<>();
//                        ruleCfgMap.put("dip", tupleDTO.getDip());
//                        ruleCfgMap.put("dip_mask", tupleDTO.getDip_mask());
//                        ruleCfgMap.put("dport_max", tupleDTO.getDport_max());
//                        ruleCfgMap.put("dport_min", tupleDTO.getDport_min());
//                        ruleCfgMap.put("proto_max", tupleDTO.getProto_max());
//                        ruleCfgMap.put("proto_min", tupleDTO.getProto_min());
//                        ruleCfgMap.put("sip", tupleDTO.getSip());
//                        ruleCfgMap.put("sip_mask", tupleDTO.getSip_mask());
//                        ruleCfgMap.put("sport_max", tupleDTO.getSport_max());
//                        ruleCfgMap.put("sport_min", tupleDTO.getSport_min());
//                        ruleCfgMap.put("vlan_max", tupleDTO.getVlan_max());
//                        ruleCfgMap.put("vlan_min", tupleDTO.getVlan_min());

            if (tupleDTO.getDip() != null && !tupleDTO.getDip().isEmpty()) {
                ruleCfgMap.put("dip", tupleDTO.getDip());
            }
            if (tupleDTO.getDip_mask() != null) {
                ruleCfgMap.put("dip_mask", tupleDTO.getDip_mask());
            }
            if (tupleDTO.getDport_max() != null) {
                ruleCfgMap.put("dport_max", tupleDTO.getDport_max());
            }
            if (tupleDTO.getDport_min() != null) {
                ruleCfgMap.put("dport_min", tupleDTO.getDport_min());
            }
            if (tupleDTO.getProto_max() != null) {
                ruleCfgMap.put("proto_max", tupleDTO.getProto_max());
            }
            if (tupleDTO.getProto_min() != null) {
                ruleCfgMap.put("proto_min", tupleDTO.getProto_min());
            }
            if (tupleDTO.getSip() != null && !tupleDTO.getSip().isEmpty()) {
                ruleCfgMap.put("sip", tupleDTO.getSip());
            }
            if (tupleDTO.getSip_mask() != null) {
                ruleCfgMap.put("sip_mask", tupleDTO.getSip_mask());
            }
            if (tupleDTO.getSport_max() != null) {
                ruleCfgMap.put("sport_max", tupleDTO.getSport_max());
            }
            if (tupleDTO.getSport_min() != null) {
                ruleCfgMap.put("sport_min", tupleDTO.getSport_min());
            }
            if (tupleDTO.getVlan_max() != null) {
                ruleCfgMap.put("vlan_max", tupleDTO.getVlan_max());
            }
            if (tupleDTO.getVlan_min() != null) {
                ruleCfgMap.put("vlan_min", tupleDTO.getVlan_min());
            }

//            ruleConfigMap.put("rule_cfg", ruleCfgMap);

        return ruleCfgMap;
    }



}
