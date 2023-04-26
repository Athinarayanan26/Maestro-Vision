package com.gsnms.scheduler.service;

import com.gsnms.scheduler.dto.DeviceInterfaceDTO;
import com.gsnms.scheduler.dto.NetConfRequestDTO;
import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.InterfaceEdgeEntity;
import com.gsnms.scheduler.entity.InterfacesEntity;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.repository.InterfaceEdgeRepository;
import com.gsnms.scheduler.repository.InterfacesRepository;
import com.gsnms.scheduler.utils.AppUtils;
import net.juniper.netconf.Device;
import net.juniper.netconf.NetconfException;
import org.json.JSONArray;
import org.json.JSONObject;
import net.juniper.netconf.XML;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class OcnosDeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private InterfacesRepository interfacesRepository;

    @Autowired
    private InterfaceEdgeRepository interfaceEdgeRepository;

    @Autowired
    private RestTemplate restTemplate;

    private static final Logger LOGGER = LoggerFactory.getLogger(OcnosDeviceService.class);

    @Async
    public void updateOcnosDevice(DevicesEntity device) {
        NetConfRequestDTO netConfInterfaceRequestDTO = createNetconfRequest(device, AppUtils.INTERFACE_CMDTEXT);
        NetConfRequestDTO netConfLldpRequestDTO = createNetconfRequest(device, AppUtils.LLDP_CMDTEXT);
        String interfaceStr = getConfiguration(netConfInterfaceRequestDTO).toString();
        String lldpStr = getConfiguration(netConfLldpRequestDTO).toString();

        JSONObject interfaceObj = org.json.XML.toJSONObject(interfaceStr);
        JSONObject lldpObj = org.json.XML.toJSONObject(lldpStr);

        if (interfaceObj.has("rpc-reply") && lldpObj.has("rpc-reply")) {
            JSONArray interfaceList = interfaceObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("interfaces").getJSONArray("interface");

            JSONArray lldpList = lldpObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("lldp").getJSONObject("interfaces").getJSONArray("interface");
            
            List<DeviceInterfaceDTO> deviceInterfaceDTOList = new ArrayList<>();
            
            for (int i = 0; i < interfaceList.length(); i++) {
            	JSONObject interfaceObj1 = interfaceList.getJSONObject(i);
            	deviceInterfaceDTOList.add(new DeviceInterfaceDTO(interfaceObj1.get("name").toString(), interfaceObj1.getJSONObject("ethernet").getJSONObject("extended-ethernet").getJSONObject("state").get("default-speed").toString(), interfaceObj1.getJSONObject("state").get("oper-status").toString()));
            }

            device.setInterfaces(deviceInterfaceDTOList);
            device.setLldp(lldpList.toList());
            deviceRepository.save(device);
            LOGGER.info("Updated device: " + device.getDeviceId());

            updateInterfaces(lldpList, device);
        }
    }

    private NetConfRequestDTO createNetconfRequest(DevicesEntity device, String cmdText) {
        NetConfRequestDTO netConfRequestDTO = new NetConfRequestDTO();
        netConfRequestDTO.setHost(device.getDeviceId());
        netConfRequestDTO.setUser(device.getUsername());
        netConfRequestDTO.setPassword(device.getPassword());
        netConfRequestDTO.setCommand(AppUtils.EXECMD);
        netConfRequestDTO.setCommandText(cmdText);
        return netConfRequestDTO;
    }

    public StringBuilder getConfiguration(NetConfRequestDTO request) {
        StringBuilder sb = new StringBuilder();
        try {

            String command = request.getCommand();
            switch (command) {
                case "EXECMD":
                    sb.append(executeThroughNetConf(request));
                    break;
                default:
                    break;
            }
        } catch (Exception ex) {
            System.out.println("Error: " + ex.getMessage());
            sb.append("Error: " + ex.getMessage());
        }
        return sb;
    }

    private String executeThroughNetConf(NetConfRequestDTO request) {
        StringBuilder sb = new StringBuilder();
        try {
            Device device = connectDevice(request);
            device.connect();

            XML rpc_reply = device.executeRPC(request.getCommandText());

            sb.append(rpc_reply);
        } catch (Exception ex) {
            System.out.println("Error: " + ex.getMessage());
            sb.append(ex.getMessage());
        }
        return sb.toString();
    }

    private Device connectDevice(NetConfRequestDTO request) throws NetconfException {
        return Device.builder()
                .hostName(request.getHost())
                .userName(request.getUser())
                .password(request.getPassword())
                .keyBasedAuthentication(false)
                .strictHostKeyChecking(false)
                .build();
    }

    private void updateInterfaces(JSONArray interfaces, DevicesEntity device) {
        List<InterfacesEntity> interfacesList = new ArrayList<>();
        List<InterfaceEdgeEntity> interfaceEdgeList = new ArrayList<>();
        InterfacesEntity interfaceFrom;
        String deviceId = device.getDeviceId();
        
        String macAddress = device.getDeviceId().equals("172.26.199") ? "0800.271d.da29" : "0800.27d2.cc0a";

        Optional<InterfacesEntity> interfacesOptional = interfacesRepository.findByDeviceId(macAddress);
        interfaceFrom = interfacesOptional.orElseGet(InterfacesEntity::new);
        interfaceFrom.setFromLinkName(macAddress);
        interfaceFrom.setToLinkName(macAddress);
        interfaceFrom.setDeviceId(macAddress);
        interfaceFrom.setDirection("from");
        interfaceFrom.setHostname(macAddress);
        interfaceFrom.setStatus("Active");
        interfaceFrom.setOsVersion(device.getOsVersion());
        interfaceFrom = interfacesRepository.save(interfaceFrom);

//        interfacesList.add(interfaceFrom);

        List<InterfacesEntity> existingInterfaces = interfacesRepository.findByHostname(macAddress);

        List<InterfaceEdgeEntity> existingInterfaceEdges = interfaceEdgeRepository.findByFrom(interfaceFrom.getArangoId());

        for (int i = 0; i < interfaces.length(); i++) {
            JSONObject interfaceNode = interfaces.getJSONObject(i);
            JSONArray neighborsArray = new JSONArray();
            Object neighbors = interfaceNode.getJSONObject("neighbors").getJSONObject("agent").get("neighbor");
            if (neighbors instanceof JSONArray) {
                neighborsArray = (JSONArray) neighbors;
            } else {
                neighborsArray.put(neighbors);
            }
            for (int j = 0; j < neighborsArray.length(); j++) {
                InterfaceEdgeEntity interfaceEdge;
                InterfacesEntity interfaceEntity;

                JSONObject state = neighborsArray.getJSONObject(j).getJSONObject("state");

                if (!state.isEmpty()) {

                    Optional<InterfacesEntity> interfaceOptional = interfacesRepository.findByFromLinkNameAndToLinkNameAndDeviceId(interfaces.getJSONObject(i).getString("name"), state.get("port-description").toString(), state.getJSONObject("management-list").get("address").toString());
                    interfaceEntity = interfaceOptional.orElseGet(InterfacesEntity::new);

                    interfaceEntity.setFromLinkName(interfaces.getJSONObject(i).getString("name"));
                    interfaceEntity.setToLinkName(state.get("port-description").toString());
                    interfaceEntity.setDeviceId(state.getJSONObject("management-list").get("address").toString());
                    interfaceEntity.setDirection("to");
                    interfaceEntity.setHostname(macAddress);
                    interfaceEntity.setStatus("Active");
                    interfaceEntity.setOsVersion(device.getOsVersion());
                    interfacesList.add(interfaceEntity);

                    Optional<InterfaceEdgeEntity> interfaceEdgeOptional = Optional.empty();
                    if (interfaceFrom.getArangoId() != null && interfaceEntity.getArangoId() != null)
                        interfaceEdgeOptional = interfaceEdgeRepository.findByFromAndTo(interfaceFrom.getArangoId(), interfaceEntity.getArangoId());
                    interfaceEdge = interfaceEdgeOptional.orElseGet(InterfaceEdgeEntity::new);

                    interfaceEdge.setFrom(interfaceFrom);
                    interfaceEdge.setTo(interfaceEntity);
                    interfaceEdge.setStatus("Active");
                    interfaceEdgeList.add(interfaceEdge);
                }
            }
        }
        if (!existingInterfaces.isEmpty() && !interfacesList.isEmpty()) {
            //   Set<Interfaces> interfacesSet = new HashSet<>(interfacesList);
            existingInterfaces.removeAll(interfacesList);
            if (existingInterfaces.size() > 0) {
                existingInterfaces.forEach(existingInterface -> {
                    if (!existingInterface.getDirection().equalsIgnoreCase("from")) {
                        existingInterface.setStatus("InActive");
                        interfacesList.add(existingInterface);
                    }
                });
            }
            if (existingInterfaceEdges.size() > 0) {
                existingInterfaces.forEach(existingInterface -> {
                    existingInterfaceEdges.forEach(existingInterfaceEdge -> {
                        if (existingInterface.getArangoId().equals(existingInterfaceEdge.getTo().getArangoId())) {
                            existingInterfaceEdge.setStatus("InActive");
                            interfaceEdgeList.add(existingInterfaceEdge);
                        }
                    });
                });
            }
        }
        interfacesRepository.saveAll(interfacesList);
        interfaceEdgeRepository.saveAll(interfaceEdgeList);
        LOGGER.info("Interfaces saved!");
    }

}
