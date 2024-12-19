package com.gsnms.server.dto.advanceResponse.acl;

import java.util.HashMap;
import java.util.Map;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor

@JsonInclude(JsonInclude.Include.NON_NULL)
public class AclConfigGroupRuleGreDTO {

    @JsonProperty(value = "Gre Type")
    private String gre_type;

    @JsonProperty(value = "Gre Value")
    private String gre_value;

    public AclConfigGroupRuleGreDTO(Map<String, Object> greobj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils( );
        this.gre_type = greobj.containsKey("gre_type") ? advanceCommonUtils.convertToString(greobj.get("gre_type")) : "";
        this.gre_value = greobj.containsKey("gre_value") ? advanceCommonUtils.convertToString(greobj.get("gre_value")) : "";
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {

        Map<String, Object> resultMap = new HashMap<>();
        if (originalRuleCfg.containsKey("Gre Type")) {
            resultMap.put("gre_type", originalRuleCfg.get("Gre Type"));
        }

        if (originalRuleCfg.containsKey("Gre Value")) {
            resultMap.put("gre_value", originalRuleCfg.get("Gre Value"));
        }

        return resultMap;
    }
}