package com.gsnms.server.utils;

import com.gsnms.server.dto.*;
import org.json.JSONArray;
import org.modelmapper.ModelMapper;

import java.lang.reflect.Type;
import java.util.List;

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

    public List<SonicInterfaceResponseDTO> convertObjectToSonicInterfaceResponseDTOList(Object myObject) {
        return modelMapper.map(myObject, (Type) SonicInterfaceResponseDTO.class);
    }

    public OcnosInterfaceResDTO convertObjectToOcnosInterfaceResDTO(Object myObject) {
        return modelMapper.map(myObject, OcnosInterfaceResDTO.class);
    }

    public PlatformDTO convertObjectToPlatformDTODTO(Object myObject) {
        return modelMapper.map(myObject, PlatformDTO.class);
    }

    public CountersDTO convertObjectToCounterDTO(Object counters) {
        return modelMapper.map(counters, CountersDTO.class);
    }

    public JSONArray convertObjectToJSONArray(Object object) {
        return modelMapper.map(object, JSONArray.class);
    }
}
