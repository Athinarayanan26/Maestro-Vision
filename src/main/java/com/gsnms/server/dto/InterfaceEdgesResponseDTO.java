package com.gsnms.server.dto;

import com.gsnms.server.entity.InterfaceEdgeEntity;
import com.gsnms.server.entity.InterfacesEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceEdgesResponseDTO {

    private String id;

    private String arangoId;

    private InterfacesEntity from;

    private InterfacesEntity to;

    private String _from;

    private String _to;

    public InterfaceEdgesResponseDTO(InterfaceEdgeEntity interfaceEdge) {
        this.id = interfaceEdge.getId();
        this.arangoId = interfaceEdge.getArangoId();
        this.from = interfaceEdge.getFrom();
        this.to = interfaceEdge.getTo();
        this._from = interfaceEdge.getFrom().getDeviceId();
        this._to = interfaceEdge.getTo().getDeviceId();
    }
}
