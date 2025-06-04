package com.gsnms.server.dto.advanceResponse.lldp;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class LldpNeighborDTO {
    private String systemDescription;
    private String systemName;
    private String portDescription;
    private String portId;
    private String chassisId;
    private String managementAddress;
    private String version;
    private String systemModel;

    public LldpNeighborDTO(Map<String, Object> objectMap) {
        this.systemDescription = (String) objectMap.get("sysdesc");
        this.systemName = (String) objectMap.get("sysname");
        this.portDescription = (String) objectMap.get("port_desc");
        this.portId = (String) objectMap.get("port_id");
        this.chassisId = (String) objectMap.get("chassis_id");
        this.managementAddress = (String) objectMap.get("mgmt_ipv4");
        extractVersionAndModel(systemDescription);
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
