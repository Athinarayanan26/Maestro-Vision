package com.gsnms.server.dto;

import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.entity.InterfacesEntity;
import com.gsnms.server.utils.ObjectToDtoConverter;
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

    public InterfaceResponseDTO(DevicesEntity devicesEntity) {
        ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
        if (devicesEntity.getOsVersion().equalsIgnoreCase("goldstone")) {
            if(devicesEntity.getSystemInfo() != null) {
                SystemProcessDTO systemProcessDTO = objectToDtoConverter.convertObjectToSystemProcessDTO(devicesEntity.getSystemInfo());
                systemProcessDTO.getSysList().forEach(systemListDTO -> {
                    this.title = "Device : " + devicesEntity.getDeviceId() + "\nOS : " + devicesEntity.getDeviceId() + "\nVendor: " + systemListDTO.getOnie_info().getSysVendor() + "\nMAC Address: " + systemListDTO.getOnie_info().getMac() + "\nModel: " + systemListDTO.getOnie_info().getPlatformName();
                });
            }
        } else if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
            if(devicesEntity.getSystemInfo() != null) {
                PlatformDTO platformDTO = objectToDtoConverter.convertObjectToPlatformDTODTO(devicesEntity.getSystemInfo());
                    this.title = "Device : " + devicesEntity.getDeviceId() + "\nOS : " + devicesEntity.getDeviceId() + "\nVendor: " + platformDTO.getSysVersionInfo().getVendorName() + "\nMAC Address: " + platformDTO.getSysVersionInfo().getBaseMacAddress() + "\nModel: " + platformDTO.getSysVersionInfo().getPlatformName();
            }
        }
        this.id = "nodes/" + devicesEntity.getDeviceId();
        this._key = devicesEntity.getDeviceId();
        this._id = "nodes/" + devicesEntity.getDeviceId();
        this.VendorName = devicesEntity.getOsVersion();
        this.image = "https://cdn-icons-png.flaticon.com/512/2729/2729125.png";
        this.label = devicesEntity.getDeviceId();
        this.size = 30;
        this.shape = "image";
    }

}
