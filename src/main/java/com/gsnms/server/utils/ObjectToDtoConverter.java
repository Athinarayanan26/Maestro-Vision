package com.gsnms.server.utils;

import com.gsnms.server.dto.InterfaceDTO;
import com.gsnms.server.dto.SonicInterfaceResponseDTO;
import com.gsnms.server.dto.StateDTO;
import com.gsnms.server.dto.SystemProcessDTO;
import org.modelmapper.ModelMapper;

public class ObjectToDtoConverter {

    private ModelMapper modelMapper;

    public ObjectToDtoConverter() {
        this.modelMapper = new ModelMapper();
    }

    public SystemProcessDTO convertObjectToSystemProcessDTO(Object myObject) {
        return modelMapper.map(myObject, SystemProcessDTO.class);
    }

    public StateDTO convertObjectToStateDTO(Object myObject) {
        return modelMapper.map(myObject, StateDTO.class);
    }

    public SonicInterfaceResponseDTO convertObjectToSonicInterfaceResponseDTO(Object myObject) {
        return modelMapper.map(myObject, SonicInterfaceResponseDTO.class);
    }
}
