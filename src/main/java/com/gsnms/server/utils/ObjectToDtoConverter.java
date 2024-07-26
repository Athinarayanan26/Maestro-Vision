package com.gsnms.server.utils;

import com.gsnms.server.dto.*;
import com.gsnms.server.dto.advancePacketBroker.AdvanceSystemInfoDTO;
import org.modelmapper.ModelMapper;

import java.lang.reflect.Type;
import java.util.List;

public class ObjectToDtoConverter {

    private ModelMapper modelMapper;

    public ObjectToDtoConverter() {
        this.modelMapper = new ModelMapper();
    }

    public SonicInterfaceResponseDTO convertObjectToSonicInterfaceResponseDTO(Object myObject) {
        return modelMapper.map(myObject, SonicInterfaceResponseDTO.class);
    }

    public List<SonicInterfaceResponseDTO> convertObjectToSonicInterfaceResponseDTOList(Object myObject) {
        return modelMapper.map(myObject, (Type) SonicInterfaceResponseDTO.class);
    }

    public PlatformDTO convertObjectToPlatformDTODTO(Object myObject) {
        return modelMapper.map(myObject, PlatformDTO.class);
    }

    public AdvanceSystemInfoDTO convertObjectToDeviceSystemInfoDTO(Object myObject) {
        return modelMapper.map(myObject, AdvanceSystemInfoDTO.class);
    }
}
