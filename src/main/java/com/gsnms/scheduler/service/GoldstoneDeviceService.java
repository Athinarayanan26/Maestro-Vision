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
    public void updateOcnosDevice(DevicesEntity device) {
        //NetConfRequestDTO netConfInterfaceRequestDTO = createNetconfRequest(device, AppUtils.INTERFACE_CMDTEXT);
        //NetConfRequestDTO netConfLldpRequestDTO = createNetconfRequest(device, AppUtils.LLDP_CMDTEXT);
        //NetConfRequestDTO netConfPIURequestDTO = createNetconfRequest(device, AppUtils.PIU_CMDTEXT);
        //String interfaceStr = getConfiguration(netConfInterfaceRequestDTO).toString();
        //String lldpStr = getConfiguration(netConfLldpRequestDTO).toString();
        // String piuStr = getConfiguration(netConfPIURequestDTO).toString();
        
        String piuStr = "  <modules xmlns=\"http://goldstone.net/yang/transponder\">\r\n"
        		+ "    <module>\r\n"
        		+ "      <name>piu3</name>\r\n"
        		+ "      <config>\r\n"
        		+ "        <name>piu3</name>\r\n"
        		+ "        <admin-status>up</admin-status>\r\n"
        		+ "      </config>\r\n"
        		+ "      <state>\r\n"
        		+ "        <admin-status>up</admin-status>\r\n"
        		+ "        <location>/dev/piu3</location>\r\n"
        		+ "        <vendor-name>LUMENTUM</vendor-name>\r\n"
        		+ "        <vendor-part-number>TRB200DAA-01</vendor-part-number>\r\n"
        		+ "        <vendor-serial-number>VCD20260054</vendor-serial-number>\r\n"
        		+ "        <firmware-version>1.7</firmware-version>\r\n"
        		+ "        <oper-status>ready</oper-status>\r\n"
        		+ "        <temp>35.800781</temp>\r\n"
        		+ "        <power>3.328</power>\r\n"
        		+ "        <num-host-interfaces>2</num-host-interfaces>\r\n"
        		+ "        <num-network-interfaces>1</num-network-interfaces>\r\n"
        		+ "        <libtai-version>LUM/v0.1</libtai-version>\r\n"
        		+ "      </state>\r\n"
        		+ "      <network-interface>\r\n"
        		+ "        <name>0</name>\r\n"
        		+ "        <state>\r\n"
        		+ "          <tx-dis>false</tx-dis>\r\n"
        		+ "          <output-power>0.0</output-power>\r\n"
        		+ "          <tx-laser-freq>193500000000000</tx-laser-freq>\r\n"
        		+ "          <modulation-format>dp-16-qam</modulation-format>\r\n"
        		+ "          <differential-encoding>false</differential-encoding>\r\n"
        		+ "          <pulse-shaping-tx>false</pulse-shaping-tx>\r\n"
        		+ "          <voa-rx>0.0</voa-rx>\r\n"
        		+ "          <loopback-type>none</loopback-type>\r\n"
        		+ "          <prbs-type>none</prbs-type>\r\n"
        		+ "          <ch1-freq>191150000000000</ch1-freq>\r\n"
        		+ "          <ber-period>1000000</ber-period>\r\n"
        		+ "          <index>0</index>\r\n"
        		+ "          <tx-grid-spacing>6-25-ghz</tx-grid-spacing>\r\n"
        		+ "          <current-output-power>-0.16</current-output-power>\r\n"
        		+ "          <current-pre-fec-ber>Omd80w==</current-pre-fec-ber>\r\n"
        		+ "          <current-ber-period>1000000</current-ber-period>\r\n"
        		+ "          <oper-status>ready</oper-status>\r\n"
        		+ "          <min-laser-freq>191150000000000</min-laser-freq>\r\n"
        		+ "          <max-laser-freq>196100000000000</max-laser-freq>\r\n"
        		+ "          <laser-grid-support>100-ghz</laser-grid-support>\r\n"
        		+ "          <laser-grid-support>50-ghz</laser-grid-support>\r\n"
        		+ "          <laser-grid-support>25-ghz</laser-grid-support>\r\n"
        		+ "          <laser-grid-support>12-5-ghz</laser-grid-support>\r\n"
        		+ "          <laser-grid-support>6-25-ghz</laser-grid-support>\r\n"
        		+ "          <current-input-power>0.34</current-input-power>\r\n"
        		+ "          <current-provisioned-channel-power>-0.04</current-provisioned-channel-power>\r\n"
        		+ "          <current-tx-laser-freq>193500000000000</current-tx-laser-freq>\r\n"
        		+ "          <current-chromatic-dispersion>4</current-chromatic-dispersion>\r\n"
        		+ "          <current-differential-group-delay>5</current-differential-group-delay>\r\n"
        		+ "          <current-snr>34.299999</current-snr>\r\n"
        		+ "          <current-prbs-ber>f8AAAA==</current-prbs-ber>\r\n"
        		+ "          <current-post-voa-provisioned-channel-power>-0.11</current-post-voa-provisioned-channel-power>\r\n"
        		+ "          <rx-los>false</rx-los>\r\n"
        		+ "          <dsp-oper-status>ready</dsp-oper-status>\r\n"
        		+ "          <prbs-in-sync>false</prbs-in-sync>\r\n"
        		+ "        </state>\r\n"
        		+ "      </network-interface>\r\n"
        		+ "      <host-interface>\r\n"
        		+ "        <name>0</name>\r\n"
        		+ "        <state>\r\n"
        		+ "          <signal-rate>100-gbe</signal-rate>\r\n"
        		+ "          <fec-type>rs</fec-type>\r\n"
        		+ "          <loopback-type>none</loopback-type>\r\n"
        		+ "          <index>0</index>\r\n"
        		+ "        </state>\r\n"
        		+ "      </host-interface>\r\n"
        		+ "      <host-interface>\r\n"
        		+ "        <name>1</name>\r\n"
        		+ "        <state>\r\n"
        		+ "          <signal-rate>100-gbe</signal-rate>\r\n"
        		+ "          <fec-type>rs</fec-type>\r\n"
        		+ "          <loopback-type>none</loopback-type>\r\n"
        		+ "          <index>1</index>\r\n"
        		+ "        </state>\r\n"
        		+ "      </host-interface>\r\n"
        		+ "      <component-connection xmlns=\"http://goldstone.net/yang/component-connection\">\r\n"
        		+ "        <platform>\r\n"
        		+ "          <component>piu3</component>\r\n"
        		+ "        </platform>\r\n"
        		+ "      </component-connection>\r\n"
        		+ "    </module>\r\n"
        		+ "  </modules>\r\n"
        		+ "";

//        JSONObject interfaceObj = org.json.XML.toJSONObject(interfaceStr);
//        JSONObject lldpObj = org.json.XML.toJSONObject(lldpStr);
        JSONObject piuObj = org.json.XML.toJSONObject(piuStr);
        List<PIUResponseDTO> piuResponseDTOList = new ArrayList<>();
        
        if (piuObj.getJSONObject("modules").has("module")) {
        JSONArray modulesArray = new JSONArray();
        
        Object modules = piuObj.getJSONObject("modules").get("module");
                
      //  if (piuObj.has("rpc-reply") &&  piuObj.has("data")) {
        if (modules instanceof JSONArray) {
        	modulesArray = (JSONArray) modules;
        } else {
        	modulesArray.put(modules);
        }         
        
        for (int i=0; i < modulesArray.length(); i++) {
        	piuResponseDTOList.add(new PIUResponseDTO(modulesArray.getJSONObject(i)));        	        	
        }
        }
                
      // }
        
//
//        if (interfaceObj.has("rpc-reply") && lldpObj.has("rpc-reply")) {
//            JSONArray interfaceList = interfaceObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("interfaces").getJSONArray("interface");
//            JSONArray lldpArray = new JSONArray();
//
//            Object lldpInterfaces = lldpObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("lldp").getJSONObject("interfaces").get("interface");
//            
//            if (lldpInterfaces instanceof JSONArray) {
//            	lldpArray = (JSONArray) lldpInterfaces;
//            } else {
//            	lldpArray.put(lldpInterfaces);
//            }
//            
//            List<DeviceInterfaceDTO> deviceInterfaceDTOList = new ArrayList<>();
//            
//            for (int i = 0; i < interfaceList.length(); i++) {
//            	JSONObject interfaceObj1 = interfaceList.getJSONObject(i);
//            	deviceInterfaceDTOList.add(new DeviceInterfaceDTO(interfaceObj1.get("name").toString(), interfaceObj1.getJSONObject("ethernet").getJSONObject("state").get("speed").toString(), interfaceObj1.getJSONObject("state").get("admin-status").toString(), device.getDeviceId()));
//            }
//
            device.setInterfaces(device.getInterfaces());
            device.setLldp(device.getLldp());
            device.setInterfaceResult(device.getInterfaceResult());
            device.setPiuResult(piuResponseDTOList);
            deviceRepository.save(device);
            LOGGER.info("Updated device: " + device.getDeviceId());

        //    updateInterfaces(lldpArray, device);
       // }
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
        
        Optional<InterfacesEntity> interfacesOptional = interfacesRepository.findByDeviceId(deviceId);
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

        List<InterfacesEntity> existingInterfaces = interfacesRepository.findByHostname(deviceId);

        List<InterfaceEdgeEntity> existingInterfaceEdges = interfaceEdgeRepository.findByFrom(interfaceFrom.getArangoId());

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

                    Optional<InterfacesEntity> interfaceOptional = interfacesRepository.findByFromLinkNameAndToLinkNameAndDeviceId(interfaces.getJSONObject(i).getString("name"), state.get("port-description").toString(), state.get("management-address").toString());
                    interfaceEntity = interfaceOptional.orElseGet(InterfacesEntity::new);

                    interfaceEntity.setFromLinkName(interfaces.getJSONObject(i).getString("name"));
                    interfaceEntity.setToLinkName(state.get("port-description").toString());
                    interfaceEntity.setDeviceId(state.get("management-address").toString());
                    interfaceEntity.setDirection("to");
                    interfaceEntity.setHostname(deviceId);
                    interfaceEntity.setStatus("Active");
                    interfaceEntity.setOsVersion(device.getOsVersion());
                    interfaceEntity.setIpAddress(deviceId);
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
