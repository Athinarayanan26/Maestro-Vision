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
    private String hostname;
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
         if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
            if(devicesEntity.getSystemInfo() != null) {
                PlatformDTO platformDTO = objectToDtoConverter.convertObjectToPlatformDTODTO(devicesEntity.getSystemInfo());
                    this.title = "Device : " + devicesEntity.getDeviceId() + "\nOS : " + devicesEntity.getDeviceId() + "\nVendor: " + platformDTO.getSysVersionInfo().getVendorName() + "\nMAC Address: " + platformDTO.getSysVersionInfo().getBaseMacAddress() + "\nModel: " + platformDTO.getSysVersionInfo().getPlatformName();
            }
        }
        this.id = "nodes/" + devicesEntity.getDeviceId();
        this._key = devicesEntity.getDeviceId();
        this.hostname = devicesEntity.getHostname();
        this._id = "nodes/" + devicesEntity.getDeviceId();
        this.VendorName = devicesEntity.getOsVersion();
        this.image = "https://w7.pngwing.com/pngs/252/1006/png-transparent-computer-mouse-optical-mouse-computer-icons-gateway-business-computer-mouse-blue-computer-network-electronics.png";
        this.label = devicesEntity.getDeviceId();
        this.size = 30;
        this.shape = "image";
    }

}
