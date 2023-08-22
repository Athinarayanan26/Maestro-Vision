package com.gsnms.scheduler.service;


import com.gsnms.scheduler.dto.*;
import com.gsnms.scheduler.entity.DeviceProcessEntity;
import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.InterfaceEdgeEntity;
import com.gsnms.scheduler.entity.InterfacesEntity;
import com.gsnms.scheduler.repository.DeviceProcessInfoRepository;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.repository.InterfaceEdgeRepository;
import com.gsnms.scheduler.repository.InterfacesRepository;
import com.gsnms.scheduler.utils.AppUtils;
import com.gsnms.scheduler.utils.Constants;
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

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
public class OcnosDeviceService {

	@Autowired
	private DeviceRepository deviceRepository;

	@Autowired
	private InterfacesRepository interfacesRepository;

	@Autowired
	private InterfaceEdgeRepository interfaceEdgeRepository;

	@Autowired
	private DeviceProcessInfoRepository deviceProcessInfoRepository;

	private static final Logger LOGGER = LoggerFactory.getLogger(OcnosDeviceService.class);

    @Async
    public void updateOcnosDevice(DevicesEntity device) {
        NetConfRequestDTO netConfInterfaceRequestDTO = createNetconfRequest(device, AppUtils.INTERFACE_CMDTEXT);
        NetConfRequestDTO netConfLldpRequestDTO = createNetconfRequest(device, AppUtils.LLDP_CMDTEXT);
        NetConfRequestDTO netConfPlatformRequestDTO = createNetconfRequest(device, AppUtils.OCNOS_PLATFORM_CMDTEXT);
        String interfaceStr = getConfiguration(netConfInterfaceRequestDTO).toString();
        String lldpStr = getConfiguration(netConfLldpRequestDTO).toString();
		String platformStr = getConfiguration(netConfPlatformRequestDTO).toString();

        JSONObject interfaceObj = org.json.XML.toJSONObject(interfaceStr);
        JSONObject lldpObj = org.json.XML.toJSONObject(lldpStr);
        JSONObject platformObj = org.json.XML.toJSONObject(platformStr);

		List<OcnosInterfaceResDTO> ocnosInterfaceResDTOList = new ArrayList<>();

		if (interfaceObj.has("rpc-reply") && lldpObj.has("rpc-reply")) {
            JSONArray interfaceList = interfaceObj.getJSONObject("rpc-reply").getJSONObject("data")
                    .getJSONObject("interfaces").getJSONArray("interface");

//            JSONArray lldpList = lldpObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("lldp")
//                    .getJSONObject("interfaces").getJSONArray("interface");


			for (int i = 0; i < interfaceList.length(); i++) {
				JSONObject object = interfaceList.getJSONObject(i);
				OcnosStateDTO stateDTO = new OcnosStateDTO(object,new OcnosCountersDTO(object));
				ocnosInterfaceResDTOList.add( new OcnosInterfaceResDTO(object,stateDTO));
			}
        }

        JSONArray platformArray = new JSONArray(), componentArray = new JSONArray();
//        if (platformObj.has("rpc-reply") && platformObj.getJSONObject("rpc-reply").has("data"))
//            platformArray = platformObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("components").getJSONArray("component");
//
//        for (int i = 0; i < platformArray.length(); i++) {
//            JSONObject platformNodeObj = platformArray.getJSONObject(i);
//            if (platformNodeObj.getString("name").contains("SFP") || platformNodeObj.getString("name").contains("QSFP")) {
//                componentArray.put(platformNodeObj);
//            }
//        }

        if (device.getInterfaces() != null && device.getInterfaces().equals(ocnosInterfaceResDTOList)) {
            device.setInterfaces(ocnosInterfaceResDTOList);
        } else if (device.getInterfaces() == null) {
            device.setInterfaces(ocnosInterfaceResDTOList);
        }
        //device.setLldp(lldpList.toList());
        //device.setInterfaceResult(interfaceObj.toString());
//        OcnosPlatformDTO ocnosPlatformDTO = new OcnosPlatformDTO(componentArray.toList());
//        device.setSystemInfo(ocnosPlatformDTO);
        deviceRepository.save(device);
        LOGGER.info("Updated device: " + device.getDeviceId());

        //  updateInterfaces(lldpList, device);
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
        return Device.builder().hostName(request.getHost()).userName(request.getUser()).password(request.getPassword())
                .keyBasedAuthentication(false).strictHostKeyChecking(false).build();
    }

    private void updateInterfaces(JSONArray interfaces, DevicesEntity device) {
        List<InterfacesEntity> interfacesList = new ArrayList<>();
        List<InterfaceEdgeEntity> interfaceEdgeList = new ArrayList<>();
        InterfacesEntity interfaceFrom;
        String deviceId = device.getDeviceId();

        String macAddress = device.getDeviceId().equals("172.26.1.199") ? "0800.271d.da29" : "0800.27d2.cc0a";

        Optional<InterfacesEntity> interfacesOptional = interfacesRepository.findByDeviceIdAndDirection(macAddress, "from");
        interfaceFrom = interfacesOptional.orElseGet(InterfacesEntity::new);
        interfaceFrom.setFromLinkName(macAddress);
        interfaceFrom.setToLinkName(macAddress);
        interfaceFrom.setDeviceId(macAddress);
        interfaceFrom.setDirection("from");
        interfaceFrom.setHostname(macAddress);
        interfaceFrom.setStatus(Constants.ACTIVE);
        interfaceFrom.setOsVersion(device.getOsVersion());
        interfaceFrom.setIpAddress(deviceId);
        interfaceFrom = interfacesRepository.save(interfaceFrom);

//        interfacesList.add(interfaceFrom);

        List<InterfacesEntity> existingInterfaces = interfacesRepository.findByHostname(macAddress);

        List<InterfaceEdgeEntity> existingInterfaceEdges = interfaceEdgeRepository
                .findByFrom(interfaceFrom.getArangoId());

        for (int i = 0; i < interfaces.length(); i++) {
            JSONObject interfaceNode = interfaces.getJSONObject(i);
            JSONArray neighborsArray = new JSONArray();
            JSONObject agentObject = interfaceNode.getJSONObject("neighbors").getJSONObject("agent");
            String interfaceName = interfaces.getJSONObject(i).getString("name");
            if (agentObject.has("neighbor")) {
                Object neighbors = agentObject.get("neighbor");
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

                        Optional<InterfacesEntity> interfaceOptional = interfacesRepository
                                .findByFromLinkNameAndToLinkNameAndDeviceId(
                                        interfaceName,
                                        state.get("port-description").toString(),
                                        state.getJSONObject("management-list").get("address").toString());
                        interfaceEntity = interfaceOptional.orElseGet(InterfacesEntity::new);

                        interfaceEntity.setFromLinkName(interfaceName);
                        interfaceEntity.setToLinkName(state.get("port-description").toString());
                        interfaceEntity.setDeviceId(state.getJSONObject("management-list").get("address").toString());
                        interfaceEntity.setDirection("to");
                        interfaceEntity.setHostname(macAddress);
                        interfaceEntity.setStatus(Constants.ACTIVE);
                        interfaceEntity.setOsVersion(device.getOsVersion());
                        interfaceEntity.setIpAddress(deviceId);
                        interfacesList.add(interfaceEntity);

                        Optional<InterfaceEdgeEntity> interfaceEdgeOptional = Optional.empty();
                        if (interfaceFrom.getArangoId() != null && interfaceEntity.getArangoId() != null)
                            interfaceEdgeOptional = interfaceEdgeRepository.findByFromAndTo(interfaceFrom.getArangoId(),
                                    interfaceEntity.getArangoId());
                        interfaceEdge = interfaceEdgeOptional.orElseGet(InterfaceEdgeEntity::new);

                        interfaceEdge.setFrom(interfaceFrom);
                        interfaceEdge.setTo(interfaceEntity);
                        interfaceEdge.setStatus(Constants.ACTIVE);
                        interfaceEdgeList.add(interfaceEdge);
                    }
                }
            }
        }
        if (!existingInterfaces.isEmpty() && !interfacesList.isEmpty()) {
            // Set<Interfaces> interfacesSet = new HashSet<>(interfacesList);
            existingInterfaces.removeAll(interfacesList);
            if (existingInterfaces.size() > 0) {
                existingInterfaces.forEach(existingInterface -> {
                    if (!existingInterface.getDirection().equalsIgnoreCase("from")) {
                        existingInterface.setStatus(Constants.INACTIVE);
                        interfacesList.add(existingInterface);
                    }
                });
            }
            if (existingInterfaceEdges.size() > 0) {
                existingInterfaces.forEach(existingInterface -> {
                    existingInterfaceEdges.forEach(existingInterfaceEdge -> {
                        if (existingInterface.getArangoId().equals(existingInterfaceEdge.getTo().getArangoId())) {
                            existingInterfaceEdge.setStatus(Constants.INACTIVE);
                            interfaceEdgeList.add(existingInterfaceEdge);
                        }
                    });
                });
            }
        }
        interfacesRepository.saveAll(interfacesList);
        interfaceEdgeRepository.saveAll(interfaceEdgeList);
        LOGGER.info(Constants.INTERFACE_SAVED);
    }

    @Async
    public void updateOcnosDeviceSystemProcessInfo(DevicesEntity device) {
        try {
//            NetConfRequestDTO netConfPlatformRequestDTO = createNetconfRequest(device, AppUtils.OCNOS_PLATFORM_CMDTEXT);
//            String platformStr = getConfiguration(netConfPlatformRequestDTO).toString();
//
//            JSONObject platformObj = org.json.XML.toJSONObject(platformStr);
//
//            JSONArray platformArray = new JSONArray(), transceiverList = new JSONArray();
//            if (platformObj.has("rpc-reply") && platformObj.getJSONObject("rpc-reply").has("data"))
//                platformArray = platformObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("components").getJSONArray("component");
//
//            for (int i = 0; i < platformArray.length(); i++) {
//                JSONObject platformNodeObj = platformArray.getJSONObject(i);
//                if (platformNodeObj.getString("name").contains("SFP") || platformNodeObj.getString("name").contains("QSFP")) {
//                    transceiverList.put(platformNodeObj);
//                }
//            }
//
//            SystemProcessDTO systemInfoDTO = new SystemProcessDTO(null, null, null, null, null, null);
//
//            DeviceProcessEntity deviceProcessEntity = new DeviceProcessEntity();
//            Instant instant = Instant.now();
//            deviceProcessEntity.setDeviceId(device.getDeviceId());
//            deviceProcessEntity.setDeviceProcessInfo(systemInfoDTO);
//            deviceProcessEntity.setTimestamp(instant);
//            deviceProcessEntity.setMemoryInfo(memoryResponseDTO);
//            deviceProcessEntity.setCpuInfo(cpuResponseDTO);
//            deviceProcessEntity.setTransponder(transponderResponseDTOList);
//            deviceProcessEntity.setCustomOidFieldList(customOidResponseDTOList);

//            deviceProcessInfoRepository.save(deviceProcessEntity);
//            deviceProcessInfoRepository.deleteByTimestampBefore(instant.minus(24, ChronoUnit.HOURS));
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }
    }
}
