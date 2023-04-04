package com.restconf.scheduler.dto;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.From;
import com.arangodb.springframework.annotation.To;
import com.restconf.scheduler.model.InterfaceEdge;
import com.restconf.scheduler.model.Interfaces;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceEdgesResponseDTO {

    private String id;

    private String arangoId;

    private Interfaces from;

    private Interfaces to;

    private String _from;

    private String _to;

    public InterfaceEdgesResponseDTO(InterfaceEdge interfaceEdge) {
        this.id = interfaceEdge.getId();
        this.arangoId = interfaceEdge.getArangoId();
        this.from = interfaceEdge.getFrom();
        this.to = interfaceEdge.getTo();
        this._from = interfaceEdge.getFrom().getDeviceId();
        this._to = interfaceEdge.getTo().getDeviceId();
    }
}
