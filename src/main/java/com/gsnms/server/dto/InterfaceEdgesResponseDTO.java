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

  //  private String arangoId;

    private String from;

    private String to;

    private String _from;

    private String _to;

    private String fromLinkName;

    private String toLinkName;

    private String arrows;

    private String title;

    public InterfaceEdgesResponseDTO(InterfaceEdgeEntity interfaceEdge) {
        this.id = interfaceEdge.getId();
        //this.arangoId = interfaceEdge.getArangoId();
        this.from = interfaceEdge.getFrom().getDeviceId();
        this.to = interfaceEdge.getTo().getDeviceId();
        this._from = "nodes/" + interfaceEdge.getFrom().getDeviceId();
        this._to = "nodes/" + interfaceEdge.getTo().getDeviceId();
        this.fromLinkName = interfaceEdge.getTo().getFromLinkName();
        this.toLinkName = interfaceEdge.getTo().getToLinkName();
        this.title = interfaceEdge.getTo().getFromLinkName() + ", " + interfaceEdge.getTo().getToLinkName();
    }
}
