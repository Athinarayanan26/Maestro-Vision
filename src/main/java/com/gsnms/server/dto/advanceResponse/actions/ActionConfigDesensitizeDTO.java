package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ActionConfigDesensitizeDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "DesensitizationSelectMode")
    private String desensitization_select_mode ;

    @JsonProperty(value = "DesensitizationFrom")
    private Object desensitization_from;

    @JsonProperty(value = "DesensitizationTo")
    private Object desensitization_to;

    @JsonProperty(value = "DesensitizationTimes")
    private Object desensitization_times;

    @JsonProperty(value = "DesensitizationRegex")
    private Object desensitization_regex;

    @JsonProperty(value = "DesensitizationMode ")
    private String desensitization_mode;

    @JsonProperty(value = "DesensitizationSetHex")
    private Object desensitization_set_hex;

    @JsonProperty(value = "DesensitizationKeywordOffset")
    private Object desensitization_keyword_offset;

    @JsonProperty(value = "DesensitizationKeywordLength")
    private Object desensitization_keyword_length;

    @JsonProperty(value = "DesensitizationOffsetType")
    private String desensitization_offset_type;

    @JsonProperty(value = "DesensitizationOffset")
    private Object desensitization_offset;

    @JsonProperty(value = "DesensitizationLength")
    private Object desensitization_length;

    @JsonProperty(value = "DesensitizationRc4Key")
    private String desensitization_rc4_key;

    public ActionConfigDesensitizeDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", 0);
        this.desensitization_select_mode = obj.containsKey("DesensitizationSelectMode") ? advanceCommonUtils.convertToString(obj.get("desensitization_select_mode")) : "";
        this.desensitization_from = obj.getOrDefault("desensitization_from", 0);
        this.desensitization_to = obj.getOrDefault("desensitization_to", 0);
        this.desensitization_times = obj.getOrDefault("desensitization_times", 0);
        this.desensitization_regex = obj.getOrDefault("desensitization_regex", "");
        this.desensitization_mode = obj.containsKey("DesensitizationMode") ? advanceCommonUtils.convertToString(obj.get("desensitization_mode")) : "";
        this.desensitization_set_hex = obj.getOrDefault("desensitization_set_hex", 0);
        this.desensitization_keyword_offset = obj.getOrDefault("desensitization_keyword_offset", 0);
        this.desensitization_keyword_length = obj.getOrDefault("desensitization_keyword_length", 0);
        this.desensitization_offset_type = obj.containsKey("DesensitizationOffsetType") ? advanceCommonUtils.convertToString(obj.get("desensitization_offset_type")) : "";
        this.desensitization_offset = obj.getOrDefault("desensitization_offset", 0);
        this.desensitization_length = obj.getOrDefault("desensitization_length", 0);
        this.desensitization_rc4_key = obj.containsKey("DesensitizationRc4Key") ? advanceCommonUtils.convertToString(obj.get("desensitization_rc4_key")) : "";
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        System.out.println("dynamicAttributesvalue encap: " + dynamicAttributesvalue);
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key & value" + key + "," + value);

            // Split the key if necessary and map the corresponding value
            if (key.equals("Switch")) {
                System.out.println("switchfield");
                resultMap.put("switch", value);
            }
            if (key.equals("Desensitization Select Mode")) {
                System.out.println("desensitization_select_mode");
                resultMap.put("desensitization_select_mode", value);
            }
            if (key.equals("Desensitization From")) {
                System.out.println("desensitization_from");
                resultMap.put("desensitization_from", value);
            }

            if (key.equals("Desensitization To")) {
                System.out.println("desensitization_to");
                resultMap.put("desensitization_to", value);
            }

            if (key.equals("Desensitization Times")) {
                System.out.println("desensitization_times");
                resultMap.put("desensitization_times", value);
            }

            if (key.equals("Desensitization Regex")) {
                System.out.println("desensitization_regex");
                resultMap.put("desensitization_regex", value);
            }

            if (key.equals("Desensitization Mode")) {
                System.out.println("desensitization_mode");
                resultMap.put("desensitization_mode", value);
            }
            if (key.equals("Desensitization Set Hex")) {
                System.out.println("desensitization_set_hex");
                resultMap.put("desensitization_set_hex", value);
            }

            if (key.equals("Desensitization Keyword Offset")) {
                System.out.println("desensitization_keyword_offset");
                resultMap.put("desensitization_keyword_offset", value);
            }

            if (key.equals("Desensitization Keyword Length")) {
                System.out.println("desensitization_keyword_length");
                resultMap.put("desensitization_keyword_length", value);
            }

            if (key.equals("Desensitization Offset Type")) {
                System.out.println("desensitization_offset_type");
                resultMap.put("desensitization_offset_type", value);
            }

            if (key.equals("Desensitization Offset")) {
                System.out.println("desensitization_offset");
                resultMap.put("desensitization_offset", value);
            }

            if (key.equals("Desensitization Length")) {
                System.out.println("desensitization_length");
                resultMap.put("desensitization_length", value);
            }

            if (key.equals("Desensitization Rc4 key")) {
                System.out.println("desensitization_rc4_key");
                resultMap.put("desensitization_rc4_key", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.desensitization_select_mode != null)
            map.put("desensitization_select_mode", this.desensitization_select_mode);
        if (this.desensitization_from != null) map.put("desensitization_from", this.desensitization_from);
        if (this.desensitization_to != null) map.put("desensitization_to", this.desensitization_to);
        if (this.desensitization_times != null) map.put("desensitization_times", this.desensitization_times);
        if (this.desensitization_regex != null) map.put("desensitization_regex", this.desensitization_regex);
        if (this.desensitization_mode != null) map.put("desensitization_mode", this.desensitization_mode);
        if (this.desensitization_set_hex != null) map.put("desensitization_set_hex", this.desensitization_set_hex);
        if (this.desensitization_keyword_offset  != null)
            map.put("desensitization_keyword_offset", this.desensitization_keyword_offset);
        if (this.desensitization_keyword_length != null)
            map.put("desensitization_keyword_length", this.desensitization_keyword_length);
        if (this.desensitization_offset_type != null)
            map.put("desensitization_offset_type", this.desensitization_offset_type);
        if (this.desensitization_offset != null) map.put("desensitization_offset", this.desensitization_offset);
        if (this.desensitization_length != null) map.put("desensitization_length", this.desensitization_length);
        if (this.desensitization_rc4_key != null) map.put("desensitization_rc4_key", this.desensitization_rc4_key);
        return map;
    }
}
