package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceInterfaceResponseDTO {

    private String name;

    private String port_speed;

    private String operation_status;

    private String admin_status;

    private String deviceId;

    public static int extractNumericValue(DeviceInterfaceResponseDTO deviceInterfaceResponseDTO) {
        String numericPart = deviceInterfaceResponseDTO.getName().replaceAll("_", "").replaceAll("[^0-9]", "");
        return Integer.parseInt(numericPart);
    }

    public DeviceInterfaceResponseDTO(List<InterfaceDTO> interfaces, String deviceId) {
        interfaces.forEach(interfaceDTO -> {
            this.name = interfaceDTO.getName();
            this.port_speed = interfaceDTO.getState().getCounters().getEthernet().getSpeed();
            this.operation_status = interfaceDTO.getState().getOperationStatus();
            this.admin_status = interfaceDTO.getState().getAdminStatus();
        });
           this.deviceId =deviceId;

    }

}
