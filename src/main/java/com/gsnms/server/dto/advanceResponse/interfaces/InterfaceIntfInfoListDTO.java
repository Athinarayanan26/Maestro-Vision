package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceIntfInfoListDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String interfaceId;

    @JsonProperty(value = "Module Info")
    private InterfaceModuleInfoDTO module_info;

    @JsonProperty(value = "Port Type")
    private String port_type;

    @JsonProperty(value = "Port Info")
    private InterfacePortInfoDTO port_info;

    // Constructor to handle dynamic value map
    public InterfaceIntfInfoListDTO(Map<String, Object> dynamicValue) {
        // Iterate over each key (like X8, X9, C1, etc.)
        for (Map.Entry<String, Object> entry : dynamicValue.entrySet()) {
            String key = entry.getKey();
            Map<String, Object> value = (Map<String, Object>) entry.getValue();

            // Handle module_info
            if (value.containsKey("module_info")) {
                Map<String, Object> moduleInfoObj = (Map<String, Object>) value.get("module_info");
                this.module_info = new InterfaceModuleInfoDTO(moduleInfoObj);
            }

            // Handle port_type
            AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
            if (value.containsKey("port_type")) {
                this.port_type = advanceCommonUtils.convertToString(value.get("port_type"));
            }

            // Handle port_info
            if (value.containsKey("port_info")) {
                Map<String, Object> portInfoObj = (Map<String, Object>) value.get("port_info");
                this.port_info = new InterfacePortInfoDTO(portInfoObj);
            } else {
                System.out.println("Error: port_info is missing for key: " + key);
            }
        }
    }
}
