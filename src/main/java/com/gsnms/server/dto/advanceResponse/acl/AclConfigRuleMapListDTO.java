package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
public class AclConfigRuleMapListDTO {

    @JsonProperty(value = "Priority")
    private List<String> priority;

    @JsonProperty(value = "Match Mode")
    private String match_mode;

//    public AclConfigRuleMapListDTO(Map<String, Object> aclMap) {
//        System.out.println("entering acl");
//        if (aclMap.containsKey("priority")) {
//            System.out.println("priority");
//            this.priority = (List<String>) aclMap.get("Priority");
//        }
//        if (aclMap.containsKey("match_mode")) {
//            System.out.println("match_mode");
//            this.match_mode = (String) aclMap.get("Match Mode");
//        }
//    }
//
//    // Method to update existing fields dynamically
//    public void updateAclConfigRuleMap(Map<String, Object> aclMap) {
//        System.out.println("entering acl update");
//        if (aclMap.containsKey("priority")) {
//            this.priority = (List<String>) aclMap.get("Priority");
//        }
//        if (aclMap.containsKey("match_mode")) {
//            this.match_mode = (String) aclMap.get("Match Mode");
//        }
//    }


    public AclConfigRuleMapListDTO(Map<String, Object> aclMap) {
        if (aclMap.containsKey("priority")) {
            Map<String, List<String>> priorityMap = (Map<String, List<String>>) aclMap.get("priority");
            this.priority = priorityMap.get("priority"); // Extracting the list of priority values
        }
        if (aclMap.containsKey("match_mode")) {
            Map<String, String> matchModeMap = (Map<String, String>) aclMap.get("match_mode");
            this.match_mode = matchModeMap.get("match_mode"); // Extracting the match_mode value
        }
    }

    public List<String> getPriority() {
        return priority;
    }

    public void setPriority(List<String> priority) {
        this.priority = priority;
    }

    public String getMatch_mode() {
        return match_mode;
    }

    public void setMatch_mode(String match_mode) {
        this.match_mode = match_mode;
    }

    public void updateAclConfigRuleMap(Map<String, Object> aclMap) {
        if (aclMap.containsKey("Priority")) {
            this.priority = (List<String>) aclMap.get("Priority");
        }
        if (aclMap.containsKey("Match Mode")) {
            this.match_mode = (String) aclMap.get("Match Mode");
        }
    }

    // Method to return the DTO as a map without "groupDetails"
    public Map<String, Object> toMap() {
        Map<String, Object> result = new HashMap<>();
        if (priority != null) {
            result.put("Priority", this.priority); // Use lowercase "priority"
        }
        if (match_mode != null) {
            result.put("Match Mode", this.priority); // Include match_mode
        }
        return result;
    }
}
