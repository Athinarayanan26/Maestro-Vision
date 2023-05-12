package com.gsnms.server.dto;

import com.gsnms.server.entity.InterfacesEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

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

    public InterfaceResponseDTO(InterfacesEntity interfaceNode) {
        this.id = "nodes/" + interfaceNode.getDeviceId();
        this._key = interfaceNode.getDeviceId();
        this._id = "nodes/" + interfaceNode.getDeviceId();
        this.VendorName = interfaceNode.getOsVersion();
        this.image = "https://cdn-icons-png.flaticon.com/512/2729/2729125.png";
        this.label = interfaceNode.getIpAddress();
        this.size = 30;
        this.shape = "image";
        this.title = "Device : " + interfaceNode.getIpAddress() + "\nOS : " + interfaceNode.getOsVersion();
    }
}
