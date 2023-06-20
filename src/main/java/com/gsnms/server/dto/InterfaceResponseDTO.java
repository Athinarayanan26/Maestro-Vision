package com.gsnms.server.dto;

import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.entity.InterfacesEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceResponseDTO {

    private String id;

    private String _key;

    private String _id;

    private String VendorName;

    private String image;

    private String imagePadding;

    private String shape;

    private String label;

    private Integer size;

    private String title;

    public InterfaceResponseDTO(InterfacesEntity interfaceNode, DevicesEntity devicesEntity) {
        if (devicesEntity.getOsVersion().equalsIgnoreCase("goldstone")) {
            if(devicesEntity.getSystemInfo() != null) {
                List<SystemProcessDTO> systemProcessDTOList = (List<SystemProcessDTO>) devicesEntity.getSystemInfo();
                systemProcessDTOList.get(0).sysList.forEach(systemListDTO -> {
                    this.title = "Device : " + interfaceNode.getIpAddress() + "\nOS : " + interfaceNode.getOsVersion() + "\nVendor: " + systemListDTO.getOnie_info().getSysVendor() + "\nMAC Address: " + systemListDTO.getOnie_info().getMac() + "\nModel: " + systemListDTO.getOnie_info().getPlatformName();
                });
            }
        } else {
            this.title = "Device : " + interfaceNode.getIpAddress() + "\nOS : " + interfaceNode.getOsVersion();
        }
        this.id = "nodes/" + interfaceNode.getDeviceId();
        this._key = interfaceNode.getDeviceId();
        this._id = "nodes/" + interfaceNode.getDeviceId();
        this.VendorName = interfaceNode.getOsVersion();
        this.image = "https://cdn-icons-png.flaticon.com/512/2729/2729125.png";
        this.label = interfaceNode.getIpAddress();
        this.size = 30;
        this.shape = "image";
    }

}
