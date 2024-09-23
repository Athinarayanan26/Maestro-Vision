package com.gsnms.server.utils;

import com.gsnms.server.dto.advanceResponse.acl.*;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigListDTO;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

@Service
public class MapPostUtils {

    public Map<String, Object> getElagNewData(ElagConfigDTO baseDTO) {
//        ObjectMapper objectMapper = new ObjectMapper();
//        objectMapper.configure(MapperFeature.USE_ANNOTATIONS, false);
        Map<String, Object> mapRequest = new HashMap<>();
        System.out.println("Received ElagConfigDTO: " + baseDTO);

        for (Map.Entry<String, ElagConfigListDTO> entry : baseDTO.getInterfaceId().entrySet()) {
            String id = entry.getKey();
            ElagConfigListDTO config = entry.getValue();

            System.out.println("ID: " + id + ", Config: " + config);

//            objectMapper.configure(MapperFeature.USE_ANNOTATIONS, false);
            Map<String, Object> interfaceConfigMap = new HashMap<>();
//            interfaceConfigMap.put("interfaces", config.getInterfaces());
//            interfaceConfigMap.put("admin_status", config.getAdmin_status());
//            interfaceConfigMap.put("load_balance_mode", config.getLoad_balance_mode());
//            interfaceConfigMap.put("load_balance_weight", config.getLoad_balance_weight());

            interfaceConfigMap.put("interfaces", config.getInterfaces() != null ? config.getInterfaces() : new ArrayList<>());
            interfaceConfigMap.put("admin_status", config.getAdmin_status() != null ? config.getAdmin_status() : "None");
            interfaceConfigMap.put("load_balance_mode", config.getLoad_balance_mode() != null ? config.getLoad_balance_mode() : "");
            interfaceConfigMap.put("load_balance_weight", config.getLoad_balance_weight() != null ? config.getLoad_balance_weight() : "None");


            mapRequest.put(id, interfaceConfigMap);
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

            for (Map.Entry<String, AclConfigGroupRuleDTO> ruleEntry : groupDTO.getId().entrySet()) {
                String ruleId = ruleEntry.getKey();
                AclConfigGroupRuleDTO ruleDTO = ruleEntry.getValue();

                Map<String, Object> ruleConfigMap = new HashMap<>();
                ruleConfigMap.put("Rule Type", ruleDTO.getRule_type());
                if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleTuple) || Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleTuple6)) {
                    if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleTupleDTO) {
                        AclConfigGroupRuleTupleDTO tupleDTO = (AclConfigGroupRuleTupleDTO) ruleDTO.getRule_cfg();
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
                            ruleCfgMap.put("Dip", tupleDTO.getDip());
                        }
                        if (tupleDTO.getDip_mask() != null) {
                            ruleCfgMap.put("Dip Mask", tupleDTO.getDip_mask());
                        }
                        if (tupleDTO.getDport_max() != null) {
                            ruleCfgMap.put("Dport Max", tupleDTO.getDport_max());
                        }
                        if (tupleDTO.getDport_min() != null) {
                            ruleCfgMap.put("Dport Min", tupleDTO.getDport_min());
                        }
                        if (tupleDTO.getProto_max() != null) {
                            ruleCfgMap.put("Proto Max", tupleDTO.getProto_max());
                        }
                        if (tupleDTO.getProto_min() != null) {
                            ruleCfgMap.put("Proto Min", tupleDTO.getProto_min());
                        }
                        if (tupleDTO.getSip() != null && !tupleDTO.getSip().isEmpty()) {
                            ruleCfgMap.put("Sip", tupleDTO.getSip());
                        }
                        if (tupleDTO.getSip_mask() != null) {
                            ruleCfgMap.put("Sip Mask", tupleDTO.getSip_mask());
                        }
                        if (tupleDTO.getSport_max() != null) {
                            ruleCfgMap.put("Sport Max", tupleDTO.getSport_max());
                        }
                        if (tupleDTO.getSport_min() != null) {
                            ruleCfgMap.put("Sport Min", tupleDTO.getSport_min());
                        }
                        if (tupleDTO.getVlan_max() != null) {
                            ruleCfgMap.put("Vlan Max", tupleDTO.getVlan_max());
                        }
                        if (tupleDTO.getVlan_min() != null) {
                            ruleCfgMap.put("Vlan Min", tupleDTO.getVlan_min());
                        }

                        ruleConfigMap.put("Rule Cfg", ruleCfgMap);
                    }
                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleIpset) || Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleIpset6)) {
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
                        if (ipsetDTO.getSport() != null) {
                            ruleCfgMap.put("sport", ipsetDTO.getSport());
                        }
                        if (ipsetDTO.getDport() != null) {
                            ruleCfgMap.put("dport", ipsetDTO.getDport());
                        }
                        if (ipsetDTO.getProto() != null) {
                            ruleCfgMap.put("proto", ipsetDTO.getProto());
                        }

                        ruleConfigMap.put("rule_cfg", ruleCfgMap);
                    }

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleL2)) {
                    if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleL2DTO) {
                        AclConfigGroupRuleL2DTO l2DTO = (AclConfigGroupRuleL2DTO) ruleDTO.getRule_cfg();
                        if (l2DTO.getDmac() != null && !l2DTO.getDmac().isEmpty()) {
//                            if (!l2DTO.getDmac().isEmpty()) {
                            ruleCfgMap.put("dmac", l2DTO.getDmac());
                            ruleCfgMap.put("smac", l2DTO.getSmac());
                            ruleCfgMap.put("ether_type", l2DTO.getEther_type());
                            ruleCfgMap.put("vlan_l1", l2DTO.getVlan_l1());
                            ruleCfgMap.put("vlan_l2", l2DTO.getVlan_l2());
                            ruleCfgMap.put("vlan_l3", l2DTO.getVlan_l3());
                            ruleCfgMap.put("vlan_l4", l2DTO.getVlan_l4());
                        }
                    }

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleRegex)) {

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.rulePacket)) {

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleImsi)) {

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleUrl)) {

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleTcp)) {

                } else {

                }

                groupConfigMap.put(ruleId, ruleConfigMap);
            }

            mapRequest.put(groupId, groupConfigMap);
        }

        return mapRequest;
    }
}
