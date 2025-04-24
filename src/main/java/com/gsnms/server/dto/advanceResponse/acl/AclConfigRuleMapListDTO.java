package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class AclConfigRuleMapListDTO {

    @JsonProperty(value = "Priority")
    private List<String> priority;

    @JsonProperty(value = "Match Mode")
    private String match_mode;

    public AclConfigRuleMapListDTO(Map<String, Object> aclMap) {
        if (aclMap.containsKey("priority")) {
            this.priority = (List<String>) aclMap.get("priority");
        }
        if (aclMap.containsKey("match_mode")) {
            this.match_mode = (String) aclMap.get("match_mode");
        }
    }

    // Method to return the DTO as a map without "groupDetails"
    public Map<String, Object> toMap() {
        Map<String, Object> result = new HashMap<>();
        if (priority != null) {
            result.put("Priority", this.priority); // Use lowercase "priority"
        }
        if (match_mode != null) {
            result.put("Match Mode", this.match_mode); // Include match_mode
        }
        return result;
    }
}