
package com.gsnms.server.dto.advanceResponse.actions;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ActionConfigEncapsListDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Erspan Destination Mac")
    private String erspan_dmac;

    @JsonProperty(value = "Erspan Destination Ip")
    private String erspan_dip;

    @JsonProperty(value = "Erspan Type")
    private String erspan_type;

    @JsonProperty(value = "Erspan Dscp")
    private Object erspan_dscp;

    @JsonProperty(value = "Erspan Session Id")
    private Object erspan_session_id;


    public ActionConfigEncapsListDTO(Map<String, Object> vlanObj) {

        this.switchField = vlanObj.getOrDefault("switch", 0);
        this.erspan_dmac = vlanObj.getOrDefault("erspan_dmac", "").toString();
        this.erspan_dip = vlanObj.getOrDefault("erspan_dip", "").toString();
        this.erspan_type = vlanObj.getOrDefault("erspan_type", "").toString();
        this.erspan_dscp = vlanObj.getOrDefault("erspan_dscp", 0);
        this.erspan_session_id = vlanObj.getOrDefault("erspan_session_id", 0);
    }


    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        //System.out.println("dynamicAttributesvalue encap: " + dynamicAttributesvalue);
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            //System.out.println("key & value"+key + ","+value);

            // Split the key if necessary and map the corresponding value
            if (key.equals("Switch")) {
                //System.out.println("switchfield");
                resultMap.put("switch", value);
            }
            if (key.equals("Erspan Destination Mac")) {
                //System.out.println("erspan_dmac");
                resultMap.put("erspan_dmac", value);
            } else if (key.equals("Erspan Destination Ip")) {
                resultMap.put("erspan_dip", value);
            } else if (key.equals("Erspan Type")) {
                resultMap.put("erspan_type", value);
            } else if (key.equals("Erspan Dscp")) {
                resultMap.put("erspan_dscp", value);
            } else if (key.equals("Erspan Session Id")) {
                resultMap.put("erspan_session_id", value);
            }
        }

        //System.out.println("Result Map: " + resultMap);
        return resultMap;  // Return the mapped attributes
    }
    // toMap function to convert DTO fields back to a Map
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.erspan_dmac != null) map.put("erspan_dmac", this.erspan_dmac);
        if (this.erspan_dip != null) map.put("erspan_dip", this.erspan_dip);
        if (this.erspan_type != null) map.put("erspan_type", this.erspan_type);
        if (this.erspan_dscp != null) map.put("erspan_dscp", this.erspan_dscp);
        if (this.erspan_session_id != null) map.put("erspan_session_id", this.erspan_session_id);
        return map;
    }
}

