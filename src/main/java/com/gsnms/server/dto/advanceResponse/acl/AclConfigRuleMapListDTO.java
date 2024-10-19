package com.gsnms.server.dto.advanceResponse.acl;//package com.gsnms.server.dto.advanceResponse.acl;//package com.gsnms.server.dto.advanceResponse.acl;
//
//import java.util.HashMap;
//import java.util.List;
//import java.util.Map;
//
//public class AclConfigRuleMapListDTO {
//
//    private List<String> priority;
//
//    public AclConfigRuleMapListDTO(Map<String, Object> aclMap) {
//        if (aclMap.containsKey("Priority")) {
//            this.priority = (List<String>) aclMap.get("Priority");
//        }
//    }
//
//    public Map<String, Object> getGroupDetails() {
//        Map<String, Object> groupDetails = new HashMap<>();
//        if (priority != null && !priority.isEmpty()) {
//            groupDetails.put("Priority", this.priority);
//        }
//        return groupDetails;
//    }
//
//    public void updateAclConfigRuleMap(Map<String, Object> aclMap) {
//        if (aclMap.containsKey("Priority")) {
//            this.priority = (List<String>) aclMap.get("Priority");
//        }
//    }
//}


import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
public class AclConfigRuleMapListDTO {

    private List<String> priority;
    private String matchMode;

    public AclConfigRuleMapListDTO(Map<String, Object> aclMap) {
        if (aclMap.containsKey("Priority")) {
            this.priority = (List<String>) aclMap.get("Priority");
        }
        if (aclMap.containsKey("Match Mode")) {
            this.matchMode = (String) aclMap.get("Match Mode");
        }
    }

    // Method to update existing fields dynamically
    public void updateAclConfigRuleMap(Map<String, Object> aclMap) {
        if (aclMap.containsKey("Priority")) {
            this.priority = (List<String>) aclMap.get("Priority");
        }
        if (aclMap.containsKey("Match Mode")) {
            this.matchMode = (String) aclMap.get("Match Mode");
        }
    }

    // Method to return the group details as a map
    public Map<String, Object> getGroupDetails() {
        Map<String, Object> groupDetails = new HashMap<>();
        if (priority != null) {
            groupDetails.put("priority", this.priority);  // Using lowercase "priority"
        }
        if (matchMode != null) {
            groupDetails.put("match_mode", this.matchMode);  // Include match_mode as requested
        }
        return groupDetails;
    }
}

