package com.gsnms.server.dto;

import com.gsnms.server.entity.InterfaceEdgeEntity;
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

    private SmoothDTO smooth;

    public InterfaceEdgesResponseDTO(InterfaceEdgeEntity interfaceEdge) {
        this.id = interfaceEdge.getId();
        //this.arangoId = interfaceEdge.getArangoId();
        this.from = "nodes/" + interfaceEdge.getFrom().getDeviceId();
        this.to = "nodes/" + interfaceEdge.getTo().getDeviceId();
        this._from = interfaceEdge.getFrom().getDeviceId();
        this._to = interfaceEdge.getTo().getDeviceId();
        this.fromLinkName = interfaceEdge.getFrom().getFromLinkName();
        this.toLinkName = interfaceEdge.getTo().getToLinkName();
        this.title = "nodes/" + interfaceEdge.getFrom().getIpAddress() + " | nodes/" + interfaceEdge.getTo().getIpAddress();
    }
}
