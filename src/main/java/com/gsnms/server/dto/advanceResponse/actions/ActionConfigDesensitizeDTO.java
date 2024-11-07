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

    @JsonProperty(value = "desensitization_select_mode")
    private String desensitizationSelectMode;

    @JsonProperty(value = "desensitization_from")
    private Object desensitizationFrom;

    @JsonProperty(value = "desensitization_to")
    private Object desensitizationTo;

    @JsonProperty(value = "desensitization_times")
    private Object desensitizationTimes;

    @JsonProperty(value = "desensitization_regex")
    private Object desensitizationRegex;

    @JsonProperty(value = "desensitization_mode")
    private String desensitizationMode;

    @JsonProperty(value = "desensitization_set_hex")
    private Object desensitizationSetHex;

    @JsonProperty(value = "desensitization_keyword_offset")
    private Object desensitizationKeywordOffset;

    @JsonProperty(value = "desensitization_keyword_length")
    private Object desensitizationKeywordLength;

    @JsonProperty(value = "desensitization_offset_type")
    private String desensitizationOffsetType;

    @JsonProperty(value = "desensitization_offset")
    private Object desensitizationOffset;

    @JsonProperty(value = "desensitization_length")
    private Object desensitizationLength;

    @JsonProperty(value = "desensitization_rc4_key")
    private String desensitizationRc4Key;

    public ActionConfigDesensitizeDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.desensitizationSelectMode = obj.containsKey("desensitizationSelectMode") ? advanceCommonUtils.convertToString(obj.get("desensitizationSelectMode")) : "";
        this.desensitizationFrom = obj.getOrDefault("desensitization_from", "");
        this.desensitizationTo = obj.getOrDefault("desensitization_to", "");
        this.desensitizationTimes = obj.getOrDefault("desensitization_times", "");
        this.desensitizationRegex = obj.getOrDefault("desensitization_regex", "");
        this.desensitizationMode = obj.containsKey("desensitizationMode") ? advanceCommonUtils.convertToString(obj.get("desensitizationMode")) : "";
        this.desensitizationSetHex = obj.getOrDefault("desensitization_set_hex", "");
        this.desensitizationKeywordOffset = obj.getOrDefault("desensitization_keyword_offset", "");
        this.desensitizationKeywordLength = obj.getOrDefault("desensitization_keyword_length", "");
        this.desensitizationOffsetType = obj.containsKey("desensitizationOffsetType") ? advanceCommonUtils.convertToString(obj.get("desensitizationOffsetType")) : "";
        this.desensitizationOffset = obj.getOrDefault("desensitization_offset", "");
        this.desensitizationLength = obj.getOrDefault("desensitization_length", "");
        this.desensitizationRc4Key = obj.containsKey("desensitizationRc4Key") ? advanceCommonUtils.convertToString(obj.get("desensitizationRc4Key")) : "";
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
        if (this.desensitizationSelectMode != null)
            map.put("desensitization_select_mode", this.desensitizationSelectMode);
        if (this.desensitizationFrom != null) map.put("desensitization_from", this.desensitizationFrom);
        if (this.desensitizationTo != null) map.put("desensitization_to", this.desensitizationTo);
        if (this.desensitizationTimes != null) map.put("desensitization_times", this.desensitizationTimes);
        if (this.desensitizationRegex != null) map.put("desensitization_regex", this.desensitizationRegex);
        if (this.desensitizationMode != null) map.put("desensitization_mode", this.desensitizationMode);
        if (this.desensitizationSetHex != null) map.put("desensitization_set_hex", this.desensitizationSetHex);
        if (this.desensitizationKeywordOffset != null)
            map.put("desensitization_keyword_offset", this.desensitizationKeywordOffset);
        if (this.desensitizationKeywordLength != null)
            map.put("desensitization_keyword_length", this.desensitizationKeywordLength);
        if (this.desensitizationOffsetType != null)
            map.put("desensitization_offset_type", this.desensitizationOffsetType);
        if (this.desensitizationOffset != null) map.put("desensitization_offset", this.desensitizationOffset);
        if (this.desensitizationLength != null) map.put("desensitization_length", this.desensitizationLength);
        if (this.desensitizationRc4Key != null) map.put("desensitization_rc4_key", this.desensitizationRc4Key);
        return map;
    }
}
