package com.gsnms.scheduler.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.scheduler.dto.SonicInterfaceResponseDTO;
import com.gsnms.scheduler.dto.SonicLLDPResponseDTO;
import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.InterfaceEdgeEntity;
import com.gsnms.scheduler.entity.InterfacesEntity;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.repository.InterfaceEdgeRepository;
import com.gsnms.scheduler.repository.InterfacesRepository;
import org.json.JSONArray;
import org.json.JSONObject;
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
public class SonicDeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private InterfacesRepository interfacesRepository;

    @Autowired
    private InterfaceEdgeRepository interfaceEdgeRepository;

    @Autowired
    private RestTemplate restTemplate;

    private static final Logger LOGGER = LoggerFactory.getLogger(SonicDeviceService.class);

    @Async
    public void updateSonicDevice(DevicesEntity device) {
        try {
            List<SonicInterfaceResponseDTO> sonicInterfaceDTOList = new ArrayList<>();
            List<SonicLLDPResponseDTO> sonicLLDPResponseDTOList = new ArrayList<>();
            JSONArray lldpList = new JSONArray();

//            String interfaceStr = restTemplate.getForObject("http://" + device.getDeviceId() + ":8090/interfaces",
//                    String.class);
            String interfaceStr = "[\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE68\",\n" +
                    "        \"index\": \"54\",\n" +
                    "        \"lanes\": \"77\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet68\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE61\",\n" +
                    "        \"index\": \"52\",\n" +
                    "        \"lanes\": \"106\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet61\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE55\",\n" +
                    "        \"index\": \"50\",\n" +
                    "        \"lanes\": \"104\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet55\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE53\",\n" +
                    "        \"index\": \"50\",\n" +
                    "        \"lanes\": \"102\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet53\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE49\",\n" +
                    "        \"index\": \"49\",\n" +
                    "        \"lanes\": \"98\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"up\",\n" +
                    "        \"name\": \"Ethernet49\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"11844\",\n" +
                    "            \"out-multicast-pkts\": \"10381\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"3321914\",\n" +
                    "            \"in-octets\": \"3513400\",\n" +
                    "            \"in-multicast-pkts\": \"8788\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"14\",\n" +
                    "            \"in-unicast-pkts\": \"15000\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE17\",\n" +
                    "        \"index\": \"18\",\n" +
                    "        \"lanes\": \"46\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet17\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE23\",\n" +
                    "        \"index\": \"24\",\n" +
                    "        \"lanes\": \"52\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet23\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE27\",\n" +
                    "        \"index\": \"28\",\n" +
                    "        \"lanes\": \"56\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet27\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE2\",\n" +
                    "        \"index\": \"3\",\n" +
                    "        \"lanes\": \"15\",\n" +
                    "        \"mtu\": \"3000\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"up\",\n" +
                    "        \"name\": \"Ethernet2\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"108\",\n" +
                    "            \"out-multicast-pkts\": \"8776\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"2357332\",\n" +
                    "            \"in-octets\": \"2543942\",\n" +
                    "            \"in-multicast-pkts\": \"8783\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"17\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE58\",\n" +
                    "        \"index\": \"51\",\n" +
                    "        \"lanes\": \"83\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet58\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE21\",\n" +
                    "        \"index\": \"22\",\n" +
                    "        \"lanes\": \"50\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet21\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE16\",\n" +
                    "        \"index\": \"17\",\n" +
                    "        \"lanes\": \"45\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet16\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"108\",\n" +
                    "            \"out-multicast-pkts\": \"31\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"14526\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE34\",\n" +
                    "        \"index\": \"35\",\n" +
                    "        \"lanes\": \"63\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet34\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE46\",\n" +
                    "        \"index\": \"47\",\n" +
                    "        \"lanes\": \"75\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet46\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE8\",\n" +
                    "        \"index\": \"9\",\n" +
                    "        \"lanes\": \"25\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet8\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE37\",\n" +
                    "        \"index\": \"38\",\n" +
                    "        \"lanes\": \"66\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet37\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE15\",\n" +
                    "        \"index\": \"16\",\n" +
                    "        \"lanes\": \"32\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet15\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE51\",\n" +
                    "        \"index\": \"49\",\n" +
                    "        \"lanes\": \"100\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"up\",\n" +
                    "        \"name\": \"Ethernet51\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"12787\",\n" +
                    "            \"out-multicast-pkts\": \"8773\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"12205\",\n" +
                    "            \"out-octets\": \"4018658\",\n" +
                    "            \"in-octets\": \"2665239\",\n" +
                    "            \"in-multicast-pkts\": \"9565\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"800\",\n" +
                    "            \"in-unicast-pkts\": \"212\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE5\",\n" +
                    "        \"index\": \"6\",\n" +
                    "        \"lanes\": \"22\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet5\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE67\",\n" +
                    "        \"index\": \"53\",\n" +
                    "        \"lanes\": \"112\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet67\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE54\",\n" +
                    "        \"index\": \"50\",\n" +
                    "        \"lanes\": \"103\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet54\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE38\",\n" +
                    "        \"index\": \"39\",\n" +
                    "        \"lanes\": \"67\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet38\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE71\",\n" +
                    "        \"index\": \"54\",\n" +
                    "        \"lanes\": \"80\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet71\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE65\",\n" +
                    "        \"index\": \"53\",\n" +
                    "        \"lanes\": \"110\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet65\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE7\",\n" +
                    "        \"index\": \"8\",\n" +
                    "        \"lanes\": \"24\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet7\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE28\",\n" +
                    "        \"index\": \"29\",\n" +
                    "        \"lanes\": \"57\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet28\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE45\",\n" +
                    "        \"index\": \"46\",\n" +
                    "        \"lanes\": \"74\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet45\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE29\",\n" +
                    "        \"index\": \"30\",\n" +
                    "        \"lanes\": \"58\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet29\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE52\",\n" +
                    "        \"index\": \"50\",\n" +
                    "        \"lanes\": \"101\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet52\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE35\",\n" +
                    "        \"index\": \"36\",\n" +
                    "        \"lanes\": \"64\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet35\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE47\",\n" +
                    "        \"index\": \"48\",\n" +
                    "        \"lanes\": \"76\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet47\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE20\",\n" +
                    "        \"index\": \"21\",\n" +
                    "        \"lanes\": \"49\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet20\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"97\",\n" +
                    "            \"out-multicast-pkts\": \"31\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"24\",\n" +
                    "            \"out-octets\": \"25019\",\n" +
                    "            \"in-octets\": \"19585\",\n" +
                    "            \"in-multicast-pkts\": \"28\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"2\",\n" +
                    "            \"in-unicast-pkts\": \"31\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE11\",\n" +
                    "        \"index\": \"12\",\n" +
                    "        \"lanes\": \"28\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet11\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE31\",\n" +
                    "        \"index\": \"32\",\n" +
                    "        \"lanes\": \"60\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet31\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE22\",\n" +
                    "        \"index\": \"23\",\n" +
                    "        \"lanes\": \"51\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet22\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"108\",\n" +
                    "            \"out-multicast-pkts\": \"31\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"14526\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE12\",\n" +
                    "        \"index\": \"13\",\n" +
                    "        \"lanes\": \"29\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet12\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE30\",\n" +
                    "        \"index\": \"31\",\n" +
                    "        \"lanes\": \"59\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet30\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE66\",\n" +
                    "        \"index\": \"53\",\n" +
                    "        \"lanes\": \"111\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet66\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE50\",\n" +
                    "        \"index\": \"49\",\n" +
                    "        \"lanes\": \"99\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"up\",\n" +
                    "        \"name\": \"Ethernet50\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"108\",\n" +
                    "            \"out-multicast-pkts\": \"8773\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"3000\",\n" +
                    "            \"out-octets\": \"2578322\",\n" +
                    "            \"in-octets\": \"7269715\",\n" +
                    "            \"in-multicast-pkts\": \"25760\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"3843\",\n" +
                    "            \"in-unicast-pkts\": \"3000\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE3\",\n" +
                    "        \"index\": \"4\",\n" +
                    "        \"lanes\": \"16\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet3\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE43\",\n" +
                    "        \"index\": \"44\",\n" +
                    "        \"lanes\": \"72\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet43\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE63\",\n" +
                    "        \"index\": \"52\",\n" +
                    "        \"lanes\": \"108\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet63\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE6\",\n" +
                    "        \"index\": \"7\",\n" +
                    "        \"lanes\": \"23\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"up\",\n" +
                    "        \"name\": \"Ethernet6\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"108\",\n" +
                    "            \"out-multicast-pkts\": \"8773\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"2356796\",\n" +
                    "            \"in-octets\": \"2542738\",\n" +
                    "            \"in-multicast-pkts\": \"8775\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"10\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE70\",\n" +
                    "        \"index\": \"54\",\n" +
                    "        \"lanes\": \"79\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet70\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE69\",\n" +
                    "        \"index\": \"54\",\n" +
                    "        \"lanes\": \"78\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet69\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE0\",\n" +
                    "        \"index\": \"1\",\n" +
                    "        \"lanes\": \"13\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet0\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"lanes\": \"0\"\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE56\",\n" +
                    "        \"index\": \"51\",\n" +
                    "        \"lanes\": \"81\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet56\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE9\",\n" +
                    "        \"index\": \"10\",\n" +
                    "        \"lanes\": \"26\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet9\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE13\",\n" +
                    "        \"index\": \"14\",\n" +
                    "        \"lanes\": \"30\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet13\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE18\",\n" +
                    "        \"index\": \"19\",\n" +
                    "        \"lanes\": \"47\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet18\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"108\",\n" +
                    "            \"out-multicast-pkts\": \"31\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"14526\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE4\",\n" +
                    "        \"index\": \"5\",\n" +
                    "        \"lanes\": \"21\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet4\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE24\",\n" +
                    "        \"index\": \"25\",\n" +
                    "        \"lanes\": \"53\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet24\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE57\",\n" +
                    "        \"index\": \"51\",\n" +
                    "        \"lanes\": \"82\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet57\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE36\",\n" +
                    "        \"index\": \"37\",\n" +
                    "        \"lanes\": \"65\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet36\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE48\",\n" +
                    "        \"index\": \"49\",\n" +
                    "        \"lanes\": \"97\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"up\",\n" +
                    "        \"name\": \"Ethernet48\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"108\",\n" +
                    "            \"out-multicast-pkts\": \"8784\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"11736\",\n" +
                    "            \"out-unicast-pkts\": \"15000\",\n" +
                    "            \"out-octets\": \"3335796\",\n" +
                    "            \"in-octets\": \"5644004\",\n" +
                    "            \"in-multicast-pkts\": \"18342\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"40\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE25\",\n" +
                    "        \"index\": \"26\",\n" +
                    "        \"lanes\": \"54\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet25\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE26\",\n" +
                    "        \"index\": \"27\",\n" +
                    "        \"lanes\": \"55\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet26\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE62\",\n" +
                    "        \"index\": \"52\",\n" +
                    "        \"lanes\": \"107\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet62\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE42\",\n" +
                    "        \"index\": \"43\",\n" +
                    "        \"lanes\": \"71\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet42\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE33\",\n" +
                    "        \"index\": \"34\",\n" +
                    "        \"lanes\": \"62\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet33\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE44\",\n" +
                    "        \"index\": \"45\",\n" +
                    "        \"lanes\": \"73\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet44\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE10\",\n" +
                    "        \"index\": \"11\",\n" +
                    "        \"lanes\": \"27\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet10\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE64\",\n" +
                    "        \"index\": \"53\",\n" +
                    "        \"lanes\": \"109\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet64\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE19\",\n" +
                    "        \"index\": \"20\",\n" +
                    "        \"lanes\": \"48\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet19\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE14\",\n" +
                    "        \"index\": \"15\",\n" +
                    "        \"lanes\": \"31\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet14\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE41\",\n" +
                    "        \"index\": \"42\",\n" +
                    "        \"lanes\": \"70\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet41\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE32\",\n" +
                    "        \"index\": \"33\",\n" +
                    "        \"lanes\": \"61\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet32\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE60\",\n" +
                    "        \"index\": \"52\",\n" +
                    "        \"lanes\": \"105\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet60\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE39\",\n" +
                    "        \"index\": \"40\",\n" +
                    "        \"lanes\": \"68\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet39\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE1\",\n" +
                    "        \"index\": \"2\",\n" +
                    "        \"lanes\": \"14\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet1\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE59\",\n" +
                    "        \"index\": \"51\",\n" +
                    "        \"lanes\": \"84\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet59\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    },\n" +
                    "    {\n" +
                    "        \"admin_status\": \"up\",\n" +
                    "        \"alias\": \"tenGigE40\",\n" +
                    "        \"index\": \"41\",\n" +
                    "        \"lanes\": \"69\",\n" +
                    "        \"mtu\": \"9100\",\n" +
                    "        \"speed\": \"10000\",\n" +
                    "        \"description\": \"\",\n" +
                    "        \"oper_status\": \"down\",\n" +
                    "        \"name\": \"Ethernet40\",\n" +
                    "        \"counters\": {\n" +
                    "            \"in-unknown-protos\": \"0\",\n" +
                    "            \"out-broadcast-pkts\": \"0\",\n" +
                    "            \"out-multicast-pkts\": \"0\",\n" +
                    "            \"out-discards\": \"0\",\n" +
                    "            \"in-broadcast-pkts\": \"0\",\n" +
                    "            \"out-unicast-pkts\": \"0\",\n" +
                    "            \"out-octets\": \"0\",\n" +
                    "            \"in-octets\": \"0\",\n" +
                    "            \"in-multicast-pkts\": \"0\",\n" +
                    "            \"in-errors\": \"0\",\n" +
                    "            \"in-discards\": \"0\",\n" +
                    "            \"in-unicast-pkts\": \"0\",\n" +
                    "            \"out-errors\": \"0\"\n" +
                    "        }\n" +
                    "    }\n" +
                    "]";

            if (interfaceStr != null && !interfaceStr.isBlank()) {
                sonicInterfaceDTOList = convertStringToDTOList(interfaceStr);
            }
            String lldpStr = restTemplate.getForObject("http://" + device.getDeviceId() + ":8090/lldp",
                    String.class);

            if (lldpStr != null && !lldpStr.isBlank()) {
                lldpList = new JSONObject(lldpStr).getJSONObject("lldp").getJSONObject("interfaces").getJSONArray("interface");

                for (int i = 0; i < lldpList.length(); i++) {
                    JSONObject lldpObj = lldpList.getJSONObject(i);
                    sonicLLDPResponseDTOList.add(new SonicLLDPResponseDTO(lldpObj));
                }
            }

            device.setInterfaces(sonicInterfaceDTOList);
            device.setLldp(sonicLLDPResponseDTOList);
            deviceRepository.save(device);
            LOGGER.info("Updated device: " + device.getDeviceId());

            updateInterfaces(lldpList, device);

        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    public static List<SonicInterfaceResponseDTO> convertStringToDTOList(String jsonString) {
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(jsonString, new TypeReference<List<SonicInterfaceResponseDTO>>() {});
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    private void updateInterfaces(JSONArray interfaces, DevicesEntity device) {
        List<InterfacesEntity> interfacesList = new ArrayList<>();
        List<InterfaceEdgeEntity> interfaceEdgeList = new ArrayList<>();
        InterfacesEntity interfaceFrom;
        String deviceId = device.getDeviceId();

        Optional<InterfacesEntity> interfacesOptional = interfacesRepository.findByDeviceId(deviceId);
        interfaceFrom = interfacesOptional.orElseGet(InterfacesEntity::new);
        interfaceFrom.setFromLinkName(deviceId);
        interfaceFrom.setOsVersion(device.getOsVersion());
        interfaceFrom.setToLinkName(deviceId);
        interfaceFrom.setDeviceId(deviceId);
        interfaceFrom.setDirection("from");
        interfaceFrom.setHostname(deviceId);
        interfaceFrom.setStatus("Active");
        interfaceFrom.setIpAddress(deviceId);
        interfaceFrom = interfacesRepository.save(interfaceFrom);

//        interfacesList.add(interfaceFrom);

        List<InterfacesEntity> existingInterfaces = interfacesRepository.findByHostname(deviceId);

        List<InterfaceEdgeEntity> existingInterfaceEdges = interfaceEdgeRepository.findByFrom(interfaceFrom.getArangoId());

        for (int i = 0; i < interfaces.length(); i++) {
            JSONObject interfaceNode = interfaces.getJSONObject(i);
            JSONArray neighbors = interfaceNode.getJSONObject("neighbors").getJSONArray("neighbor");
            for (int j = 0; j < neighbors.length(); j++) {
                InterfaceEdgeEntity interfaceEdge;
                InterfacesEntity interfaceEntity;

                JSONObject state = neighbors.getJSONObject(j).getJSONObject("state");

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
