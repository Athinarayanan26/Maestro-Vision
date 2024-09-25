package com.gsnms.server.utils;

import com.gsnms.server.dto.advancePacketBroker.interfaces.SetInterfaceConfigListDTO;
import com.gsnms.server.entity.InterfacesEntity;
import com.gsnms.server.entity.MapEntity;
import com.gsnms.server.entity.advance.InterfaceEntity;
import com.gsnms.server.repository.InterfacesRepository;
import com.gsnms.server.repository.advance.InterfaceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AdvanceSaveUtils {
    @Autowired
    private InterfaceRepository interfaceRepository;
    public void saveInterfaceConfig(SetInterfaceConfigListDTO interfaceConfigListDTO) {
        Optional<InterfaceEntity> interfacesEntity = interfaceRepository.findById(interfaceConfigListDTO.getDeviceId());
        InterfaceEntity interfaces = interfacesEntity.orElseGet(InterfaceEntity::new);
       interfaces.setConfig(interfaceConfigListDTO);
        interfaceRepository.save(interfaces);
    }
}
