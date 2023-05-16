package com.gsnms.server.service.PacketBroker;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.OperationRequestDTO;
import com.gsnms.server.dto.XconnectCoordinatesResponseDTO;
import com.gsnms.server.entity.PacketBrokerCoordinatesEntity;
import com.gsnms.server.entity.XConnectCoordinatesEntity;
import com.gsnms.server.repository.PacketBrokerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class PacketBrokerServiceImpl implements PacketBrokerService {

    @Autowired
    private PacketBrokerRepository packetBrokerRepository;

    @Override
    public ResponseEntity<BaseResponseDTO> setCoordinates(OperationRequestDTO operationRequestDTO) {
        createPacketBrokerCoordinates(operationRequestDTO);
        return ResponseEntity.ok(new BaseResponseDTO("Given coordinates are updated successfully", 200));
    }

    @Override
    public ResponseEntity<Object> getCoordinates(String deviceId) {
        Optional<PacketBrokerCoordinatesEntity> packetBrokerCoordinatesEntityOptional = packetBrokerRepository.findByDeviceId(deviceId);
        if (packetBrokerCoordinatesEntityOptional.isPresent()) {
            return ResponseEntity.ok(new XconnectCoordinatesResponseDTO(packetBrokerCoordinatesEntityOptional.get()));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Packet broker coordinates data is not found for given device", 400));
   }

    private void createPacketBrokerCoordinates(OperationRequestDTO operationRequestDTO) {
        Optional<PacketBrokerCoordinatesEntity> packetBrokerCoordinatesEntityOptional = packetBrokerRepository.findByDeviceId(operationRequestDTO.getDeviceId());

        PacketBrokerCoordinatesEntity packetBrokerCoordinatesEntity = packetBrokerCoordinatesEntityOptional.isPresent() ? packetBrokerCoordinatesEntityOptional.get() : new PacketBrokerCoordinatesEntity();

        packetBrokerCoordinatesEntity.setDeviceId(operationRequestDTO.getDeviceId());
        packetBrokerCoordinatesEntity.setLinks(operationRequestDTO.getLinks());
        packetBrokerCoordinatesEntity.setNodes(operationRequestDTO.getNodes());

        packetBrokerRepository.save(packetBrokerCoordinatesEntity);
    }
}
