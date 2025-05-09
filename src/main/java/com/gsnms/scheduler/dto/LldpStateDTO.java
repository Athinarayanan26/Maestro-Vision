package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.regex.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LldpStateDTO {

    private String systemDescription;

    private String portIdType;

    private String systemName;

    private String portDescription;

    private String portId;

    private Long id;

    private String chassisIdType;

    private String chassisId;

    private String age;

    private String managementAddress;

    private String version;

    private String systemModel;

    public LldpStateDTO(JSONObject stateObj) {
            this.systemDescription = stateObj.has("system-description") ? stateObj.getString("system-description") : "";
            this.portIdType = stateObj.has("port-id-type") ? stateObj.getString("port-id-type") : "";
            this.systemName = stateObj.has("system-name") ? stateObj.getString("system-name") : "";
            this.portDescription = stateObj.has("port-description") ? stateObj.getString("port-description") : "";
            this.portId = stateObj.has("port-id") ? stateObj.getString("port-id") : "";
            this.id = stateObj.has("id") ? Long.valueOf(stateObj.get("id").toString()) : 0;
            this.chassisIdType = stateObj.has("chassis-id-type") ? stateObj.getString("chassis-id-type") : "";
            this.chassisId = stateObj.has("chassis-id") ? stateObj.getString("chassis-id") : "";
            this.age = stateObj.has("age") ? stateObj.getString("age") : "";
            if (stateObj.has("management-address")) {
                Object managementAddressObj = stateObj.get("management-address");

                if (managementAddressObj instanceof JSONArray) {
                    JSONArray jsonArray = (JSONArray) managementAddressObj;
                    if (jsonArray.length() > 0) {
                        this.managementAddress = jsonArray.getString(0); // Use the first address
                    }
                } else if (managementAddressObj instanceof String) {
                    this.managementAddress = (String) managementAddressObj;
                } else {
                    this.managementAddress = null;
                }
            }
        extractVersionAndModel(this.systemDescription);
    }

    public void extractVersionAndModel(String description) {
        if (description != null && !description.isEmpty()) {

            if (description.contains("SONiC")) {
                // Regex for version
                String versionPattern = "SONiC\\.[\\w.-]+";
                // Regex for system model (HwSku)
                String modelPattern = "HwSku:\\s*([\\w.-]+)";

                // Extract version for SONiC
                Pattern versionRegex = Pattern.compile(versionPattern);
                Matcher versionMatcher = versionRegex.matcher(description);
                if (versionMatcher.find()) {
                    this.version = versionMatcher.group();
                } else {
                    this.version = "null";
                }

                // Extract system model for SONiC
                Pattern modelRegex = Pattern.compile(modelPattern);
                Matcher modelMatcher = modelRegex.matcher(description);
                if (modelMatcher.find()) {
                    this.systemModel = modelMatcher.group(1);
                } else {
                    this.systemModel = "null";
                }

            } else if (description.contains("Cisco IOS Software")) {
                // Regex for Cisco model
                //String modelPattern = "Cisco IOS Software, ([\\w-]+)";
                // Regex for Cisco version (fixed version extraction)
                String versionPattern = "Version ([\\d.\\(\\)\\w-]+)";

                /* Extract model for Cisco
                Pattern modelRegex = Pattern.compile(modelPattern);
                Matcher modelMatcher = modelRegex.matcher(description);
                if (modelMatcher.find()) {
                    this.systemModel = modelMatcher.group(1);
                } else {*/
                    this.systemModel = "null";
                //}

                // Extract version for Cisco
                Pattern versionRegex = Pattern.compile(versionPattern);
                Matcher versionMatcher = versionRegex.matcher(description);
                if (versionMatcher.find()) {
                    this.version = "Cisco IOS Software-V" + versionMatcher.group(1);
                } else {
                    this.version = "null";
                }

            } else {
                this.version = "null";
                this.systemModel = "null";
            }
        } else {
            this.version = "null";
            this.systemModel = "null";
        }
    }
}