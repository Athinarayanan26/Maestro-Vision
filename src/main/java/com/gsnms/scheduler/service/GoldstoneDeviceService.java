package com.gsnms.scheduler.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.json.JSONArray;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import com.gsnms.scheduler.dto.DeviceInterfaceDTO;
import com.gsnms.scheduler.dto.NetConfRequestDTO;
import com.gsnms.scheduler.dto.PIUResponseDTO;
import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.InterfaceEdgeEntity;
import com.gsnms.scheduler.entity.InterfacesEntity;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.repository.InterfaceEdgeRepository;
import com.gsnms.scheduler.repository.InterfacesRepository;
import com.gsnms.scheduler.utils.AppUtils;

import net.juniper.netconf.Device;
import net.juniper.netconf.NetconfException;
import net.juniper.netconf.XML;

@Service
public class GoldstoneDeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private InterfacesRepository interfacesRepository;

    @Autowired
    private InterfaceEdgeRepository interfaceEdgeRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(OcnosDeviceService.class);

    @Async
    public void updateGoldstoneDevice(DevicesEntity device) {
        NetConfRequestDTO netConfInterfaceRequestDTO = createNetconfRequest(device, AppUtils.INTERFACE_CMDTEXT);
        NetConfRequestDTO netConfLldpRequestDTO = createNetconfRequest(device, AppUtils.LLDP_CMDTEXT);
        NetConfRequestDTO netConfPIURequestDTO = createNetconfRequest(device, AppUtils.PIU_CMDTEXT);
        String interfaceStr = getConfiguration(netConfInterfaceRequestDTO).toString();
        String lldpStr = getConfiguration(netConfLldpRequestDTO).toString();
        String piuStr = getConfiguration(netConfPIURequestDTO).toString();

        JSONObject interfaceObj = org.json.XML.toJSONObject(interfaceStr);
        JSONObject lldpObj = org.json.XML.toJSONObject(lldpStr);
        JSONObject piuObj = org.json.XML.toJSONObject(piuStr);
        List<PIUResponseDTO> piuResponseDTOList = new ArrayList<>();

        if (piuObj.has("rpc-reply") && piuObj.getJSONObject("rpc-reply").getJSONObject("data").has("modules")) {
            JSONArray modulesArray = new JSONArray();

            Object modules = piuObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("modules").get("module");

            if (modules instanceof JSONArray) {
                modulesArray = (JSONArray) modules;
            } else {
                modulesArray.put(modules);
            }

            for (int i = 0; i < modulesArray.length(); i++) {
                piuResponseDTOList.add(new PIUResponseDTO(modulesArray.getJSONObject(i)));
            }
        }

        JSONArray interfaceList = new JSONArray(), lldpArray = new JSONArray();
        if (interfaceObj.has("rpc-reply") && interfaceObj.getJSONObject("rpc-reply").has("data"))
            interfaceList = interfaceObj.getJSONObject("rpc-reply").getJSONObject("data")
                    .getJSONObject("interfaces").getJSONArray("interface");
        if (lldpObj.has("rpc-reply") && lldpObj.getJSONObject("rpc-reply").get("data") instanceof JSONObject && lldpObj.getJSONObject("rpc-reply").getJSONObject("data").has("lldp")) {
            if (lldpObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("lldp")
                    .has("interfaces")) {
                Object lldpInterfaces = lldpObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("lldp")
                        .getJSONObject("interfaces").get("interface");

                if (lldpInterfaces instanceof JSONArray) {
                    lldpArray = (JSONArray) lldpInterfaces;
                } else {
                    lldpArray.put(lldpInterfaces);
                }

            }
        }
        List<DeviceInterfaceDTO> deviceInterfaceDTOList = new ArrayList<>();

        for (int i = 0; i < interfaceList.length(); i++) {
            JSONObject interfaceObj1 = interfaceList.getJSONObject(i);
            deviceInterfaceDTOList.add(new DeviceInterfaceDTO(interfaceObj1.get("name").toString(),
                    interfaceObj1.getJSONObject("ethernet").getJSONObject("state").get("speed").toString(),
                    interfaceObj1.getJSONObject("state").get("oper-status").toString(),
                    interfaceObj1.getJSONObject("state").get("admin-status").toString(), device.getDeviceId()));
        }

        NetConfRequestDTO netConfRequestDTO = createNetconfRequest(device, createChasisHardwareRequest());
        String sysInfoStr = getConfiguration(netConfRequestDTO).toString();
        JSONObject sysInfoObj = org.json.XML.toJSONObject(sysInfoStr);
        if (sysInfoObj.getJSONObject("rpc-reply").getJSONObject("data").has("components")) {
            JSONArray sysInfo = sysInfoObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("components").getJSONArray("component");
            device.setSystemInfo(sysInfo.toList());
        }

        device.setInterfaces(deviceInterfaceDTOList);
        device.setLldp(lldpArray.toList());
        device.setInterfaceResult(interfaceObj.toString());
        device.setPiuResult(piuResponseDTOList);
        deviceRepository.save(device);
        LOGGER.info("Updated device: " + device.getDeviceId());

        //if (!lldpArray.isEmpty())
        updateInterfaces(lldpArray, device);
    }

    private String createChasisHardwareRequest() {
        return "<rpc>\n  <get>\n   <filter type=\"subtree\">\n <components xmlns=\"http://goldstone.net/yang/platform\">\n <component>\n </component>\n </components>\n </filter>\n  </get>\n </rpc>";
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

        Optional<InterfacesEntity> interfacesOptional = interfacesRepository.findByDeviceIdAndDirection(deviceId, "from");
        interfaceFrom = interfacesOptional.orElseGet(InterfacesEntity::new);
        interfaceFrom.setFromLinkName(deviceId);
        interfaceFrom.setToLinkName(deviceId);
        interfaceFrom.setDeviceId(deviceId);
        interfaceFrom.setDirection("from");
        interfaceFrom.setHostname(deviceId);
        interfaceFrom.setStatus("Active");
        interfaceFrom.setOsVersion(device.getOsVersion());
        interfaceFrom.setIpAddress(deviceId);
        interfaceFrom = interfacesRepository.save(interfaceFrom);

//        interfacesList.add(interfaceFrom);

        List<InterfacesEntity> existingInterfaces = interfacesRepository.findByHostnameAndDirection(deviceId, "to");

        List<InterfaceEdgeEntity> existingInterfaceEdges = interfaceEdgeRepository
                .findByFrom(interfaceFrom.getArangoId());

<<<<<<< Updated upstream
		for (int i = 0; i < interfaces.length(); i++) {
			JSONObject interfaceNode = interfaces.getJSONObject(i);
			if (interfaceNode.has("neighbors")) {
				JSONArray neighborsArray = new JSONArray();
				Object neighbors = interfaceNode.getJSONObject("neighbors").get("neighbor");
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
						String managementAddress = state.get("management-address").toString().contains("['") ? state.get("management-address").toString().split("',")[0].replace("['", "") : state.get("management-address").toString();

						Optional<InterfacesEntity> interfaceOptional = interfacesRepository
								.findByFromLinkNameAndToLinkNameAndDeviceId(interfaces.getJSONObject(i).getString("name"),
										state.get("port-description").toString(),
										managementAddress);
						interfaceEntity = interfaceOptional.orElseGet(InterfacesEntity::new);

						interfaceEntity.setFromLinkName(interfaces.getJSONObject(i).getString("name"));
						interfaceEntity.setToLinkName(state.get("port-description").toString());
						interfaceEntity.setDeviceId(managementAddress);
						interfaceEntity.setDirection("to");
						interfaceEntity.setHostname(deviceId);
						interfaceEntity.setStatus("Active");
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
						interfaceEdge.setStatus("Active");
						interfaceEdgeList.add(interfaceEdge);
					}
				}
			}
		}
			if (!existingInterfaces.isEmpty() && !interfacesList.isEmpty()) {
				// Set<Interfaces> interfacesSet = new HashSet<>(interfacesList);
				existingInterfaces.removeAll(interfacesList);
				existingInterfaces.forEach(existingInterface -> {
					if (!existingInterface.getDirection().equalsIgnoreCase("from")) {
						existingInterface.setStatus("InActive");
						interfacesList.add(existingInterface);
					}
				});
				existingInterfaces.forEach(existingInterface -> {
					existingInterfaceEdges.forEach(existingInterfaceEdge -> {
						if (existingInterface.getArangoId().equals(existingInterfaceEdge.getTo().getArangoId())) {
							existingInterfaceEdge.setStatus("InActive");
							interfaceEdgeList.add(existingInterfaceEdge);
						}
					});
				});
			}
			interfacesRepository.saveAll(interfacesList);
			interfaceEdgeRepository.saveAll(interfaceEdgeList);
			LOGGER.info("Interfaces saved!");
		}
=======
        for (int i = 0; i < interfaces.length(); i++) {
            JSONObject interfaceNode = interfaces.getJSONObject(i);
            JSONArray neighborsArray = new JSONArray();
            Object neighbors = interfaceNode.getJSONObject("neighbors").get("neighbor");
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
                    String managementAddress = state.get("management-address").toString().contains("['") ? state.get("management-address").toString().split("',")[0].replace("['", "") : state.get("management-address").toString();

                    Optional<InterfacesEntity> interfaceOptional = interfacesRepository
                            .findByFromLinkNameAndToLinkNameAndDeviceId(interfaces.getJSONObject(i).getString("name"),
                                    state.get("port-description").toString(),
                                    managementAddress);
                    interfaceEntity = interfaceOptional.orElseGet(InterfacesEntity::new);

                    interfaceEntity.setFromLinkName(interfaces.getJSONObject(i).getString("name"));
                    interfaceEntity.setToLinkName(state.get("port-description").toString());
                    interfaceEntity.setDeviceId(managementAddress);
                    interfaceEntity.setDirection("to");
                    interfaceEntity.setHostname(deviceId);
                    interfaceEntity.setStatus("Active");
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
                    interfaceEdge.setStatus("Active");
                    interfaceEdgeList.add(interfaceEdge);
                }
            }
        }
        if (!existingInterfaces.isEmpty() && !interfacesList.isEmpty()) {
            // Set<Interfaces> interfacesSet = new HashSet<>(interfacesList);
            existingInterfaces.removeAll(interfacesList);
            existingInterfaces.forEach(existingInterface -> {
                if (!existingInterface.getDirection().equalsIgnoreCase("from")) {
                    existingInterface.setStatus("InActive");
                    interfacesList.add(existingInterface);
                }
            });
            existingInterfaces.forEach(existingInterface -> {
                existingInterfaceEdges.forEach(existingInterfaceEdge -> {
                    if (existingInterface.getArangoId().equals(existingInterfaceEdge.getTo().getArangoId())) {
                        existingInterfaceEdge.setStatus("InActive");
                        interfaceEdgeList.add(existingInterfaceEdge);
                    }
                });
            });
        }
        interfacesRepository.saveAll(interfacesList);
        interfaceEdgeRepository.saveAll(interfaceEdgeList);
        LOGGER.info("Interfaces saved!");
    }

>>>>>>> Stashed changes
}
