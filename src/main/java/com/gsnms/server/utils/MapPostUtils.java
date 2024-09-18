package com.gsnms.server.utils;

import com.gsnms.server.dto.advanceResponse.acl.AclConfigDTO;
import com.gsnms.server.dto.advanceResponse.acl.AclConfigGroupRuleDTO;
import com.gsnms.server.dto.advanceResponse.acl.AclConfigGroupRuleTupleDTO;
import com.gsnms.server.dto.advanceResponse.acl.AclConfigGroupsNoDTO;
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

            for (Map.Entry<String, AclConfigGroupRuleDTO> ruleEntry : groupDTO.getId().entrySet()) {
                String ruleId = ruleEntry.getKey();
                AclConfigGroupRuleDTO ruleDTO = ruleEntry.getValue();

                Map<String, Object> ruleConfigMap = new HashMap<>();
                ruleConfigMap.put("rule_type", ruleDTO.getRule_type());
                if (Objects.equals(ruleDTO.getRule_type(), "tuple4") || Objects.equals(ruleDTO.getRule_type(), "tuple6")){
                    if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleTupleDTO) {
                        AclConfigGroupRuleTupleDTO tupleDTO = (AclConfigGroupRuleTupleDTO) ruleDTO.getRule_cfg();
                        Map<String, Object> ruleCfgMap = new HashMap<>();
                        ruleCfgMap.put("dip", tupleDTO.getDip());
                        ruleCfgMap.put("dip_mask", tupleDTO.getDip_mask());
                        ruleCfgMap.put("dport_max", tupleDTO.getDport_max());
                        ruleCfgMap.put("dport_min", tupleDTO.getDport_min());
                        ruleCfgMap.put("proto_max", tupleDTO.getProto_max());
                        ruleCfgMap.put("proto_min", tupleDTO.getProto_min());
                        ruleCfgMap.put("sip", tupleDTO.getSip());
                        ruleCfgMap.put("sip_mask", tupleDTO.getSip_mask());
                        ruleCfgMap.put("sport_max", tupleDTO.getSport_max());
                        ruleCfgMap.put("sport_min", tupleDTO.getSport_min());
                        ruleCfgMap.put("vlan_max", tupleDTO.getVlan_max());
                        ruleCfgMap.put("vlan_min", tupleDTO.getVlan_min());

                        ruleConfigMap.put("rule_cfg", ruleCfgMap);
                    }  
                } else if (Objects.equals(ruleDTO.getRule_type(), "ipset4") || Objects.equals(ruleDTO.getRule_type(), "ipset6")) {
                    
                } else if (Objects.equals(ruleDTO.getRule_type(), "l2")) {
                    
                }else if (Objects.equals(ruleDTO.getRule_type(), "regex")) {

                }else if (Objects.equals(ruleDTO.getRule_type(), "packet_type")) {

                }else if (Objects.equals(ruleDTO.getRule_type(), "imsi")) {

                }else if (Objects.equals(ruleDTO.getRule_type(), "url")) {

                }else if (Objects.equals(ruleDTO.getRule_type(), "tcp_flag")) {

                }else {

                }

                groupConfigMap.put(ruleId, ruleConfigMap);
            }

            mapRequest.put(groupId, groupConfigMap);
        }

        return mapRequest;
    }
}
