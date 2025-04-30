package com.gsnms.server.utils;


import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.advanceResponse.acl.*;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigListDTO;
import com.gsnms.server.dto.advanceResponse.system.SystemModeDTO;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class MapPostUtils {
    /*
    public Map<String, Object> getElagNewData(ElagConfigDTO baseDTO) {
//        ObjectMapper objectMapper = new ObjectMapper();
//        objectMapper.configure(MapperFeature.USE_ANNOTATIONS, false);
        Map<String, Object> mapRequest = new HashMap<>();
        //System.out.println("Received ElagConfigDTO: " + baseDTO);

        for (Map.Entry<String, ElagConfigListDTO> entry : baseDTO.getInterfaceId().entrySet()) {
        }
        return mapRequest;
    }*/


    public Map<String, Object> getElagNewData(ElagConfigDTO baseDTO) {
        //System.out.println("----elag----"+baseDTO);
        Map<String, Object> mapRequest = new HashMap<>();

        // Ensure elagParams is populated correctly
//        if (baseDTO.getElagParams() != null && !baseDTO.getElagParams().isEmpty()) {
//            for (Map.Entry<String, Object> entry : baseDTO.getElagParams().entrySet()) {
//                ////System.out.println("key * value"+);
//                mapRequest.put(entry.getKey(), entry.getValue());
//            }
//        }

        // Include interfaceId data if necessary
        if (baseDTO.getInterfaceId() != null && !baseDTO.getInterfaceId().isEmpty()) {
            for (Map.Entry<String, ElagConfigListDTO> entry : baseDTO.getInterfaceId().entrySet()) {
                //System.out.println(" key and value "+entry.getKey()+" , "+entry.getValue());
                mapRequest.put(entry.getKey(), entry.getValue());
            }
        }

        //System.out.println("Converted Request Map: " + mapRequest);
        return mapRequest;
    }


  /*  public Map<String, Object> getAclNewData(AclConfigDTO aclConfigGroupRuleDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        //System.out.println("Received AclConfigDTO: " + aclConfigGroupRuleDTO);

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
                        ruleCfgMap = getRuleCfgByTupleType(tupleDTO);
                    }
                    ruleConfigMap.put("rule_cfg", ruleCfgMap);
                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleIpset) || Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleIpset6)) {
                    ruleCfgMap = getRuleCfgByIpsetType(ruleDTO);
                    ruleConfigMap.put("rule_cfg", ruleCfgMap);
                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleL2)) {
                    if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleL2DTO) {
                        AclConfigGroupRuleL2DTO l2DTO = (AclConfigGroupRuleL2DTO) ruleDTO.getRule_cfg();
                        ruleCfgMap = getRuleCfgByL2Type(l2DTO);
                    }
                    ruleConfigMap.put("rule_cfg", ruleCfgMap);
                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleRegex)) {

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.rulePacket)) {
                    ruleCfgMap = getRuleCfgByPacketType(ruleDTO);
                    ruleConfigMap.put("rule_cfg", ruleCfgMap);
                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleImsi)) {

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleUrl)) {

                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleTcp)) {

                } else { //for combined rule type
                    List<Map<String, Object>> ruleCfgList = getRuleCfgByCombinedType(ruleDTO);
//                    List<Map<String, Object>> combinedObj = (List<Map<String, Object>>) ruleDTO.getRule_cfg();
//                    List<Map<String, Object>> ruleCfgList = new ;
                    ruleConfigMap.put("rule_cfg", ruleCfgList);
                }
                groupConfigMap.put(ruleId, ruleConfigMap);

                mapRequest.put(groupId, groupConfigMap);
            }
        }
        return mapRequest;
    }*/



  /*  public Map<String, Object> getAclNewData(AclConfigDTO aclConfigGroupRuleDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        //System.out.println("Received AclConfigDTO: " + aclConfigGroupRuleDTO);

        // Iterate over the groups directly
        for (Map.Entry<String, AclConfigGroupsNoDTO> groupEntry : aclConfigGroupRuleDTO.getAclGroups().entrySet()) {
            String groupId = groupEntry.getKey();
            AclConfigGroupsNoDTO groupDTO = groupEntry.getValue();

            Map<String, Object> groupConfigMap = new HashMap<>();
            Map<String, Object> ruleCfgMap = new HashMap<>();

            // Iterate over the rules inside each group
            for (Map.Entry<String, Map<String, Object>> ruleEntry : groupDTO.getGroups().entrySet()) {

                String ruleId = ruleEntry.getKey();
                AclConfigGroupRuleDTO ruleDTO = (AclConfigGroupRuleDTO) ruleEntry.getValue();

                Map<String, Object> ruleConfigMap = new HashMap<>();
                ruleConfigMap.put("rule_type", ruleDTO.getRule_type());

                // Handle rule types and populate the rule_cfg map accordingly
                if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleTuple) ||
                        Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleTuple6)) {
                    if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleTupleDTO) {
                        AclConfigGroupRuleTupleDTO tupleDTO = (AclConfigGroupRuleTupleDTO) ruleDTO.getRule_cfg();
                        ruleCfgMap = getRuleCfgByTupleType(tupleDTO);
                    }
                    ruleConfigMap.put("rule_cfg", ruleCfgMap);
                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleIpset) ||
                        Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleIpset6)) {
                    ruleCfgMap = getRuleCfgByIpsetType(ruleDTO);
                    ruleConfigMap.put("rule_cfg", ruleCfgMap);
                } else if (Objects.equals(ruleDTO.getRule_type(), RuleVariableUtils.ruleL2)) {
                    if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleL2DTO) {
                        AclConfigGroupRuleL2DTO l2DTO = (AclConfigGroupRuleL2DTO) ruleDTO.getRule_cfg();
                        ruleCfgMap = getRuleCfgByL2Type(l2DTO);
                    }
                    ruleConfigMap.put("rule_cfg", ruleCfgMap);
                } else { // for combined or other rule types
                    List<Map<String, Object>> ruleCfgList = getRuleCfgByCombinedType(ruleDTO);
                    ruleConfigMap.put("rule_cfg", ruleCfgList);
                }

                // Put the processed rule into the group
                groupConfigMap.put(ruleId, ruleConfigMap);
            }

            // Add the processed group to the request map
            mapRequest.put(groupId, groupConfigMap);
        }

        return mapRequest;
    }*/
/*
    public Map<String, Object> getAclNewData(AclConfigDTO aclConfigGroupRuleDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        //System.out.println("Received AclConfigDTO: " + aclConfigGroupRuleDTO);

        // Iterate over the groups directly
        for (Map.Entry<String, AclConfigGroupsNoDTO> groupEntry : aclConfigGroupRuleDTO.getAclGroups().entrySet()) {
            String groupId = groupEntry.getKey();
            AclConfigGroupsNoDTO groupDTO = groupEntry.getValue();

            Map<String, Object> groupConfigMap = new HashMap<>();
            Map<String, Object> ruleConfigMap = new HashMap<>();
            Map<String, Object> ruleCfgMap = new HashMap<>();

            // Iterate over the rules inside each group
            for (Map.Entry<String, AclConfigGroupRuleDTO> ruleEntry : groupDTO.getRules().entrySet()) {
                String ruleId = ruleEntry.getKey();

                //System.out.println("====ruleId===="+ruleId);
                AclConfigGroupRuleDTO ruleDTO =  ruleEntry.getValue();

                //System.out.println("====ruleDTO===="+ruleDTO);



                 ruleCfgMap.put("rule_type", ruleDTO.getRule_type());


              //  ruleConfigMap.put("rule_type", ruleDTO.toMap());

                // Check if rule_cfg is not null before assigning
                if (ruleDTO.getRule_cfg() != null) {
                    ruleConfigMap = (Map<String, Object>) ruleDTO.toMap();
                    //System.out.println("==ruleConfigMap==="+ruleConfigMap);
                    ruleCfgMap.put("rule_cfg", ruleConfigMap);
                  //  ruleConfigMap.put("rule_cfg", ruleDTO.getRule_cfg());
                    //System.out.println("========ruleConfigMap========="+ruleCfgMap);
                } else {
                    ruleCfgMap.put("rule_cfg", "null"); // Or handle the null case accordingly
                }

                // Put the processed rule into the group
                groupConfigMap.put(ruleId, ruleCfgMap);
            }

            // Add the processed group to the request map
            mapRequest.put(groupId, ruleCfgMap);
        }

        return mapRequest;
    }*/


    public Map<String, Object> getAclNewData(AclConfigDTO aclConfigGroupRuleDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        //System.out.println("Received AclConfigDTO: " + aclConfigGroupRuleDTO);

        // Iterate over the groups directly
        for (Map.Entry<String, AclConfigGroupsNoDTO> groupEntry : aclConfigGroupRuleDTO.getAclGroups().entrySet()) {
            String groupId = groupEntry.getKey();
            AclConfigGroupsNoDTO groupDTO = groupEntry.getValue();
            //System.out.println("======groupId"+groupId);

            Map<String, Object> groupConfigMap = new HashMap<>();
            Map<String, Object> ruleCfgMap;

            // Iterate over the rules inside each group
            for (Map.Entry<String, AclConfigGroupRuleDTO> ruleEntry : groupDTO.getRules().entrySet()) {
                String ruleId = ruleEntry.getKey();

                //System.out.println("====ruleId====" + ruleId);
                AclConfigGroupRuleDTO ruleDTO = ruleEntry.getValue();

                //System.out.println("====ruleDTO====" + ruleDTO);

                // Create a new rule config map for each rule
                ruleCfgMap = new HashMap<>();

                // Store the rule_type in ruleCfgMap (but not rule_id)
                ruleCfgMap.put("rule_type", ruleDTO.getRule_type());

                // Check if rule_cfg is not null before assigning
                if (ruleDTO.getRule_cfg() != null) {
                    Map<String, Object> ruleConfigMap = (Map<String, Object>) ruleDTO.toMap();
                    //System.out.println("==ruleConfigMap===" + ruleConfigMap);
                  //  ruleCfgMap.put("rule_cfg", ruleConfigMap);
                    //System.out.println("========ruleCfgMap with rule_cfg=========" + ruleCfgMap);
                    groupConfigMap.put(ruleId, ruleConfigMap);
                } else {
                    ruleCfgMap.put("rule_cfg", "null"); // Handle the null case accordingly
                }

                // Put the processed rule into the group, using ruleId (e.g., "2") as the key
              //  groupConfigMap.put(ruleId, ruleConfigMap);
                //System.out.println("groupConfigMap value"+groupConfigMap);
            }

            // Add the processed group to the request map
            mapRequest.put(groupId, groupConfigMap);
        }

        return mapRequest;
    }


/*
    public Map<String, Object> getAclNewData(AclConfigDTO aclConfigGroupRuleDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        //System.out.println("Received AclConfigDTO: " + aclConfigGroupRuleDTO);

        // Iterate over the groups directly
        for (Map.Entry<String, AclConfigGroupsNoDTO> groupEntry : aclConfigGroupRuleDTO.getAclGroups().entrySet()) {
            String groupId = groupEntry.getKey();
            AclConfigGroupsNoDTO groupDTO = groupEntry.getValue();

            Map<String, Object> groupConfigMap = new HashMap<>();

            // Iterate over the rules inside each group
            for (Map.Entry<String, AclConfigGroupRuleDTO> ruleEntry : groupDTO.getRules().entrySet()) {
                String ruleId = ruleEntry.getKey();
                AclConfigGroupRuleDTO ruleDTO = ruleEntry.getValue(); // No need for casting

                Map<String, Object> ruleConfigMap = new HashMap<>();
                ruleConfigMap.put("rule_type", ruleDTO.getRule_type());

                // Check if rule_cfg is not null before assigning
                if (ruleDTO.getRule_cfg() != null) {
                    // Only keep one of these, either toMap() or getRule_cfg()
                    ruleConfigMap.put("rule_cfg", ruleDTO.toMap());
                    //System.out.println("========ruleConfigMap=========" + ruleConfigMap);
                } else {
                    ruleConfigMap.put("rule_cfg", "null"); // Handle null case properly
                }

                // Put the processed rule into the group
                groupConfigMap.put(ruleId, ruleConfigMap);
            }

            // Add the processed group to the request map
            mapRequest.put(groupId, groupConfigMap);
        }

        return mapRequest;
    }*/





    private List<Map<String, Object>> getRuleCfgByCombinedType(AclConfigGroupRuleDTO ruleDTO) {
        List<Map<String, Object>> ruleCfgList = new ArrayList<>();

        AclConfigGroupRuleCombinedDTO combinedDTO = null;
        Object ruleCfgObject = ruleDTO.getRule_cfg();
        if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleCombinedDTO) {
            combinedDTO = (AclConfigGroupRuleCombinedDTO) ruleCfgObject;

            String ruleIdCom = ruleDTO.getRule_type();
            List<Map<String, Object>> ruleList = combinedDTO.getRule_cfg();

            for (Map<String, Object> ruleObj : ruleList) {
                String ruleType = (String) ruleObj.get("rule_type");
                String isUpdate = null;

                if (ruleObj.get("rule_cfg") instanceof AclConfigGroupRuleTupleDTO) {
                    if (Objects.equals(ruleType, RuleVariableUtils.ruleTuple) || Objects.equals(ruleType, RuleVariableUtils.ruleTuple6)) {
                        Map<String, Object> singleRuleConfigTuple = new HashMap<>();
                        singleRuleConfigTuple = getRuleCfgByTupleType((AclConfigGroupRuleTupleDTO) ruleObj.get("rule_cfg"));

                        Map<String, Object> rulecfgTuple = new HashMap();
                        rulecfgTuple.put("rule_cfg", singleRuleConfigTuple);
                        rulecfgTuple.put("rule_type", ruleType);
                        ruleCfgList.add(rulecfgTuple);
                    }
                } else if (ruleObj.get("rule_cfg") instanceof AclConfigGroupRuleL2DTO) {
                    if (Objects.equals(ruleType, RuleVariableUtils.ruleL2)) {
                        Map<String, Object> singleRuleConfigL2 = getRuleCfgByL2Type((AclConfigGroupRuleL2DTO) ruleObj.get("rule_cfg"));

                        Map<String, Object> rulecfgL2 = new HashMap();
                        rulecfgL2.put("rule_cfg", singleRuleConfigL2);
                        rulecfgL2.put("rule_type", ruleType);
                        ruleCfgList.add(rulecfgL2);
                    }
                }

            }
        }
        return ruleCfgList;
    }

    private Map<String, Object> getRuleCfgByL2Type(AclConfigGroupRuleL2DTO l2DTO) {
        Map<String, Object> ruleCfgMap = new HashMap<>();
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

        return ruleCfgMap;
    }

    private Map<String, Object> getRuleCfgByPacketType(AclConfigGroupRuleDTO ruleDTO) {
        Map<String, Object> ruleCfgMap = new HashMap<>();
        if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRulePacketDTO) {
            AclConfigGroupRulePacketDTO packetDTO = (AclConfigGroupRulePacketDTO) ruleDTO.getRule_cfg();
            if (packetDTO.getPacket_type() != null && !packetDTO.getPacket_type().isEmpty()) {
                ruleCfgMap.put("packet_type", packetDTO.getPacket_type());
            }
        }
        return ruleCfgMap;
    }

    private Map<String, Object> getRuleCfgByIpsetType(AclConfigGroupRuleDTO ruleDTO) {
        Map<String, Object> ruleCfgMap = new HashMap<>();
        if (ruleDTO.getRule_cfg() != null && ruleDTO.getRule_cfg() instanceof AclConfigGroupRuleIpsetDTO) {
            AclConfigGroupRuleIpsetDTO ipsetDTO = (AclConfigGroupRuleIpsetDTO) ruleDTO.getRule_cfg();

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

        }
        return ruleCfgMap;
    }

    private Map<String, Object> getRuleCfgByTupleType(AclConfigGroupRuleTupleDTO tupleDTO) {
        Map<String, Object> ruleCfgMap = new HashMap<>();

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

        return ruleCfgMap;
    }

    public Map<String, Object> convertDtoToLowerCaseMap(Object dto) {

        ObjectMapper mapper = new ObjectMapper();
        Map<String, Object> lowerCaseMap = new HashMap<>();

        Map<String, Object> originalMap = mapper.convertValue(dto, Map.class);

        for (Map.Entry<String, Object> entry : originalMap.entrySet()) {
            lowerCaseMap.put(entry.getKey().toLowerCase(), entry.getValue());
        }

        return lowerCaseMap;
    }

    public Map<String, Object> getSystemSysmodeData(SystemModeDTO baseDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        Object systemMode = baseDTO.getSystem_mode();
        if (systemMode != null) {
            mapRequest.put("system_mode", systemMode);
        }
        return mapRequest;
    }

}
