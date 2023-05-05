package com.gsnms.scheduler.service;

import com.gsnms.scheduler.dto.DeviceInterfaceDTO;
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
public class DeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private InterfacesRepository interfacesRepository;

    @Autowired
    private InterfaceEdgeRepository interfaceEdgeRepository;

    @Autowired
    private RestTemplate restTemplate;

    private static final Logger LOGGER = LoggerFactory.getLogger(DeviceService.class);

    @Async
    public void updateSonicDevice(DevicesEntity device) {
        try {

            JSONObject jsonObject = new JSONObject("{\n" +
                    "    \"lldp\": {\n" +
                    "        \"state\": {\n" +
                    "            \"enabled\": \"true\",\n" +
                    "            \"system-name\": \"sonic\",\n" +
                    "            \"system-description\": \"SONiC Software Version: SONiC.master.0-b9eca233f - HwSku: Accton-AS5712-54X - Distribution: Debian 11.6 - Kernel: 5.10.0-18-2-amd64\",\n" +
                    "            \"chassis-id\": \"04:f8:f8:81:da:8c\",\n" +
                    "            \"chassis-id-type\": \"MAC_ADDRESS\"\n" +
                    "        },\n" +
                    "        \"interfaces\": {\n" +
                    "            \"interface\": [\n" +
                    "                {\n" +
                    "                    \"name\": \"eth0\",\n" +
                    "                    \"neighbors\": {\n" +
                    "                        \"neighbor\": [\n" +
                    "                            {\n" +
                    "                                \"id\": 1,\n" +
                    "                                \"capabilities\": {\n" +
                    "                                    \"capability\": [\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"OTHER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"OTHER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"REPEATER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"REPEATER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"MAC_BRIDGE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"MAC_BRIDGE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"WLAN_ACCESS_POINT\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"WLAN_ACCESS_POINT\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"ROUTER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"ROUTER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"TELEPHONE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"TELEPHONE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"DOCSIS_CABLE_DEVICE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"DOCSIS_CABLE_DEVICE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"STATION_ONLY\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"STATION_ONLY\"\n" +
                    "                                            }\n" +
                    "                                        }\n" +
                    "                                    ]\n" +
                    "                                },\n" +
                    "                                \"state\": {\n" +
                    "                                    \"id\": 1,\n" +
                    "                                    \"management-address\": \"240.127.1.1\",\n" +
                    "                                    \"port-description\": \"eth0\",\n" +
                    "                                    \"ttl\": \"120\",\n" +
                    "                                    \"age\": \"0 day, 03:12:01\",\n" +
                    "                                    \"port-id\": \"14:44:8f:bc:a3:c8\",\n" +
                    "                                    \"port-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"chassis-id\": \"14:44:8f:bc:a3:c8\",\n" +
                    "                                    \"chassis-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"system-description\": \"SONiC Software Version: SONiC.master.0-5741a145e - HwSku: Accton-AS5835-54X - Distribution: Debian 11.6 - Kernel: 5.10.0-18-2-amd64\",\n" +
                    "                                    \"system-name\": \"sonic\"\n" +
                    "                                }\n" +
                    "                            }\n" +
                    "                        ]\n" +
                    "                    }\n" +
                    "                },\n" +
                    "                {\n" +
                    "                    \"name\": \"eth0\",\n" +
                    "                    \"neighbors\": {\n" +
                    "                        \"neighbor\": [\n" +
                    "                            {\n" +
                    "                                \"id\": 2,\n" +
                    "                                \"capabilities\": {\n" +
                    "                                    \"capability\": [\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"OTHER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"OTHER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"REPEATER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"REPEATER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"MAC_BRIDGE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"MAC_BRIDGE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"WLAN_ACCESS_POINT\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"WLAN_ACCESS_POINT\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"ROUTER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"ROUTER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"TELEPHONE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"TELEPHONE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"DOCSIS_CABLE_DEVICE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"DOCSIS_CABLE_DEVICE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"STATION_ONLY\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"STATION_ONLY\"\n" +
                    "                                            }\n" +
                    "                                        }\n" +
                    "                                    ]\n" +
                    "                                },\n" +
                    "                                \"state\": {\n" +
                    "                                    \"id\": 2,\n" +
                    "                                    \"management-address\": \"240.127.1.1\",\n" +
                    "                                    \"port-description\": \"eth0\",\n" +
                    "                                    \"ttl\": \"120\",\n" +
                    "                                    \"age\": \"0 day, 03:12:01\",\n" +
                    "                                    \"port-id\": \"14:44:8f:bc:a2:c8\",\n" +
                    "                                    \"port-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"chassis-id\": \"14:44:8f:bc:a2:c8\",\n" +
                    "                                    \"chassis-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"system-description\": \"SONiC Software Version: SONiC.master.0-5741a145e - HwSku: Accton-AS5835-54X - Distribution: Debian 11.6 - Kernel: 5.10.0-18-2-amd64\",\n" +
                    "                                    \"system-name\": \"sonic\"\n" +
                    "                                }\n" +
                    "                            }\n" +
                    "                        ]\n" +
                    "                    }\n" +
                    "                },\n" +
                    "                {\n" +
                    "                    \"name\": \"eth0\",\n" +
                    "                    \"neighbors\": {\n" +
                    "                        \"neighbor\": [\n" +
                    "                            {\n" +
                    "                                \"id\": 4,\n" +
                    "                                \"capabilities\": {\n" +
                    "                                    \"capability\": [\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"OTHER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"OTHER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"REPEATER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"REPEATER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"MAC_BRIDGE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"MAC_BRIDGE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"WLAN_ACCESS_POINT\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"WLAN_ACCESS_POINT\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"ROUTER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"ROUTER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"TELEPHONE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"TELEPHONE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"DOCSIS_CABLE_DEVICE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"DOCSIS_CABLE_DEVICE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"STATION_ONLY\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"STATION_ONLY\"\n" +
                    "                                            }\n" +
                    "                                        }\n" +
                    "                                    ]\n" +
                    "                                },\n" +
                    "                                \"state\": {\n" +
                    "                                    \"id\": 4,\n" +
                    "                                    \"management-address\": \"192.168.122.180\",\n" +
                    "                                    \"port-description\": \"enp7s0\",\n" +
                    "                                    \"ttl\": \"120\",\n" +
                    "                                    \"age\": \"0 day, 03:11:42\",\n" +
                    "                                    \"port-id\": \"52:54:00:21:dc:b2\",\n" +
                    "                                    \"port-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"chassis-id\": \"52:54:00:3e:e9:c1\",\n" +
                    "                                    \"chassis-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"system-description\": \"Ubuntu 20.04.5 LTS Linux 5.15.0-58-generic #64~20.04.1-Ubuntu SMP Fri Jan 6 16:42:31 UTC 2023 x86_64\",\n" +
                    "                                    \"system-name\": \"SONIC-UMF\"\n" +
                    "                                }\n" +
                    "                            }\n" +
                    "                        ]\n" +
                    "                    }\n" +
                    "                },\n" +
                    "                {\n" +
                    "                    \"name\": \"eth0\",\n" +
                    "                    \"neighbors\": {\n" +
                    "                        \"neighbor\": [\n" +
                    "                            {\n" +
                    "                                \"id\": 3,\n" +
                    "                                \"capabilities\": {\n" +
                    "                                    \"capability\": [\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"OTHER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"OTHER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"REPEATER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"REPEATER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"MAC_BRIDGE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"MAC_BRIDGE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"WLAN_ACCESS_POINT\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"WLAN_ACCESS_POINT\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"ROUTER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"ROUTER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"TELEPHONE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"TELEPHONE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"DOCSIS_CABLE_DEVICE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"DOCSIS_CABLE_DEVICE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"STATION_ONLY\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"STATION_ONLY\"\n" +
                    "                                            }\n" +
                    "                                        }\n" +
                    "                                    ]\n" +
                    "                                },\n" +
                    "                                \"state\": {\n" +
                    "                                    \"id\": 3,\n" +
                    "                                    \"management-address\": \"172.26.1.128\",\n" +
                    "                                    \"port-description\": \"eth0\",\n" +
                    "                                    \"ttl\": \"120\",\n" +
                    "                                    \"age\": \"0 day, 02:06:58\",\n" +
                    "                                    \"port-id\": \"68:21:5f:9c:fc:7b\",\n" +
                    "                                    \"port-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"chassis-id\": \"68:21:5f:9c:fc:7b\",\n" +
                    "                                    \"chassis-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"system-description\": \"SONiC Software Version: SONiC.master.0-5741a145e - HwSku: Accton-AS5712-54X - Distribution: Debian 11.6 - Kernel: 5.10.0-18-2-amd64\",\n" +
                    "                                    \"system-name\": \"sonic\"\n" +
                    "                                }\n" +
                    "                            }\n" +
                    "                        ]\n" +
                    "                    }\n" +
                    "                },\n" +
                    "                {\n" +
                    "                    \"name\": \"eth0\",\n" +
                    "                    \"neighbors\": {\n" +
                    "                        \"neighbor\": [\n" +
                    "                            {\n" +
                    "                                \"id\": 7,\n" +
                    "                                \"capabilities\": {\n" +
                    "                                    \"capability\": [\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"OTHER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"OTHER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"REPEATER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"REPEATER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"MAC_BRIDGE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"MAC_BRIDGE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"WLAN_ACCESS_POINT\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"WLAN_ACCESS_POINT\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"ROUTER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"ROUTER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"TELEPHONE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"TELEPHONE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"DOCSIS_CABLE_DEVICE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"DOCSIS_CABLE_DEVICE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"STATION_ONLY\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"STATION_ONLY\"\n" +
                    "                                            }\n" +
                    "                                        }\n" +
                    "                                    ]\n" +
                    "                                },\n" +
                    "                                \"state\": {\n" +
                    "                                    \"id\": 7,\n" +
                    "                                    \"management-address\": \"172.26.1.131\",\n" +
                    "                                    \"port-description\": \"eth0\",\n" +
                    "                                    \"ttl\": \"120\",\n" +
                    "                                    \"age\": \"0 day, 00:54:43\",\n" +
                    "                                    \"port-id\": \"a8:2b:b5:17:d2:58\",\n" +
                    "                                    \"port-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"chassis-id\": \"a8:2b:b5:17:d2:58\",\n" +
                    "                                    \"chassis-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"system-description\": \"Debian GNU/Linux 10 (buster) Linux 5.4.40-OpenNetworkLinux #1 SMP Thu Sep 22 04:32:08 UTC 2022 x86_64\",\n" +
                    "                                    \"system-name\": \"localhost\"\n" +
                    "                                }\n" +
                    "                            }\n" +
                    "                        ]\n" +
                    "                    }\n" +
                    "                },\n" +
                    "                {\n" +
                    "                    \"name\": \"Ethernet2\",\n" +
                    "                    \"neighbors\": {\n" +
                    "                        \"neighbor\": [\n" +
                    "                            {\n" +
                    "                                \"id\": 1,\n" +
                    "                                \"capabilities\": {\n" +
                    "                                    \"capability\": [\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"OTHER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"OTHER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"REPEATER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"REPEATER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"MAC_BRIDGE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"MAC_BRIDGE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"WLAN_ACCESS_POINT\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"WLAN_ACCESS_POINT\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"ROUTER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"ROUTER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"TELEPHONE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"TELEPHONE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"DOCSIS_CABLE_DEVICE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"DOCSIS_CABLE_DEVICE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"STATION_ONLY\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"STATION_ONLY\"\n" +
                    "                                            }\n" +
                    "                                        }\n" +
                    "                                    ]\n" +
                    "                                },\n" +
                    "                                \"state\": {\n" +
                    "                                    \"id\": 1,\n" +
                    "                                    \"management-address\": \"240.127.1.1\",\n" +
                    "                                    \"port-description\": \"Ethernet2\",\n" +
                    "                                    \"ttl\": \"120\",\n" +
                    "                                    \"age\": \"0 day, 03:11:13\",\n" +
                    "                                    \"port-id\": \"tenGigE3\",\n" +
                    "                                    \"port-id-type\": \"LOCAL\",\n" +
                    "                                    \"chassis-id\": \"14:44:8f:bc:a3:c8\",\n" +
                    "                                    \"chassis-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"system-description\": \"SONiC Software Version: SONiC.master.0-5741a145e - HwSku: Accton-AS5835-54X - Distribution: Debian 11.6 - Kernel: 5.10.0-18-2-amd64\",\n" +
                    "                                    \"system-name\": \"sonic\"\n" +
                    "                                }\n" +
                    "                            }\n" +
                    "                        ]\n" +
                    "                    }\n" +
                    "                },\n" +
                    "                {\n" +
                    "                    \"name\": \"Ethernet4\",\n" +
                    "                    \"neighbors\": {\n" +
                    "                        \"neighbor\": [\n" +
                    "                            {\n" +
                    "                                \"id\": 2,\n" +
                    "                                \"capabilities\": {\n" +
                    "                                    \"capability\": [\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"OTHER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"OTHER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"REPEATER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"REPEATER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"MAC_BRIDGE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"MAC_BRIDGE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"WLAN_ACCESS_POINT\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"WLAN_ACCESS_POINT\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"ROUTER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"ROUTER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"TELEPHONE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"TELEPHONE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"DOCSIS_CABLE_DEVICE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"DOCSIS_CABLE_DEVICE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"STATION_ONLY\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"STATION_ONLY\"\n" +
                    "                                            }\n" +
                    "                                        }\n" +
                    "                                    ]\n" +
                    "                                },\n" +
                    "                                \"state\": {\n" +
                    "                                    \"id\": 2,\n" +
                    "                                    \"management-address\": \"240.127.1.1\",\n" +
                    "                                    \"port-description\": \"Ethernet4\",\n" +
                    "                                    \"ttl\": \"120\",\n" +
                    "                                    \"age\": \"0 day, 03:11:12\",\n" +
                    "                                    \"port-id\": \"tenGigE5\",\n" +
                    "                                    \"port-id-type\": \"LOCAL\",\n" +
                    "                                    \"chassis-id\": \"14:44:8f:bc:a2:c8\",\n" +
                    "                                    \"chassis-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"system-description\": \"SONiC Software Version: SONiC.master.0-5741a145e - HwSku: Accton-AS5835-54X - Distribution: Debian 11.6 - Kernel: 5.10.0-18-2-amd64\",\n" +
                    "                                    \"system-name\": \"sonic\"\n" +
                    "                                }\n" +
                    "                            }\n" +
                    "                        ]\n" +
                    "                    }\n" +
                    "                },\n" +
                    "                {\n" +
                    "                    \"name\": \"Ethernet48\",\n" +
                    "                    \"neighbors\": {\n" +
                    "                        \"neighbor\": [\n" +
                    "                            {\n" +
                    "                                \"id\": 3,\n" +
                    "                                \"capabilities\": {\n" +
                    "                                    \"capability\": [\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"OTHER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"OTHER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"REPEATER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"REPEATER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"MAC_BRIDGE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"MAC_BRIDGE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"WLAN_ACCESS_POINT\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"WLAN_ACCESS_POINT\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"ROUTER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"ROUTER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"TELEPHONE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"TELEPHONE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"DOCSIS_CABLE_DEVICE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"DOCSIS_CABLE_DEVICE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"STATION_ONLY\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"STATION_ONLY\"\n" +
                    "                                            }\n" +
                    "                                        }\n" +
                    "                                    ]\n" +
                    "                                },\n" +
                    "                                \"state\": {\n" +
                    "                                    \"id\": 3,\n" +
                    "                                    \"management-address\": \"172.26.1.130\",\n" +
                    "                                    \"port-description\": \"Ethernet48\",\n" +
                    "                                    \"ttl\": \"120\",\n" +
                    "                                    \"age\": \"0 day, 02:06:09\",\n" +
                    "                                    \"port-id\": \"tenGigE48\",\n" +
                    "                                    \"port-id-type\": \"LOCAL\",\n" +
                    "                                    \"chassis-id\": \"68:21:5f:9c:fc:7b\",\n" +
                    "                                    \"chassis-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"system-description\": \"SONiC Software Version: SONiC.master.0-5741a145e - HwSku: Accton-AS5712-54X - Distribution: Debian 11.6 - Kernel: 5.10.0-18-2-amd64\",\n" +
                    "                                    \"system-name\": \"sonic\"\n" +
                    "                                }\n" +
                    "                            }\n" +
                    "                        ]\n" +
                    "                    }\n" +
                    "                },\n" +
                    "                {\n" +
                    "                    \"name\": \"Ethernet49\",\n" +
                    "                    \"neighbors\": {\n" +
                    "                        \"neighbor\": [\n" +
                    "                            {\n" +
                    "                                \"id\": 3,\n" +
                    "                                \"capabilities\": {\n" +
                    "                                    \"capability\": [\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"OTHER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"OTHER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"REPEATER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"REPEATER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"MAC_BRIDGE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"MAC_BRIDGE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"WLAN_ACCESS_POINT\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"WLAN_ACCESS_POINT\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"ROUTER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"ROUTER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"TELEPHONE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"TELEPHONE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"DOCSIS_CABLE_DEVICE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"DOCSIS_CABLE_DEVICE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"STATION_ONLY\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"STATION_ONLY\"\n" +
                    "                                            }\n" +
                    "                                        }\n" +
                    "                                    ]\n" +
                    "                                },\n" +
                    "                                \"state\": {\n" +
                    "                                    \"id\": 3,\n" +
                    "                                    \"management-address\": \"172.26.1.128\",\n" +
                    "                                    \"port-description\": \"Ethernet49\",\n" +
                    "                                    \"ttl\": \"120\",\n" +
                    "                                    \"age\": \"0 day, 02:06:09\",\n" +
                    "                                    \"port-id\": \"tenGigE49\",\n" +
                    "                                    \"port-id-type\": \"LOCAL\",\n" +
                    "                                    \"chassis-id\": \"68:21:5f:9c:fc:7b\",\n" +
                    "                                    \"chassis-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"system-description\": \"SONiC Software Version: SONiC.master.0-5741a145e - HwSku: Accton-AS5712-54X - Distribution: Debian 11.6 - Kernel: 5.10.0-18-2-amd64\",\n" +
                    "                                    \"system-name\": \"sonic\"\n" +
                    "                                }\n" +
                    "                            }\n" +
                    "                        ]\n" +
                    "                    }\n" +
                    "                },\n" +
                    "                {\n" +
                    "                    \"name\": \"Ethernet50\",\n" +
                    "                    \"neighbors\": {\n" +
                    "                        \"neighbor\": [\n" +
                    "                            {\n" +
                    "                                \"id\": 3,\n" +
                    "                                \"capabilities\": {\n" +
                    "                                    \"capability\": [\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"OTHER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"OTHER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"REPEATER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"REPEATER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"MAC_BRIDGE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"MAC_BRIDGE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"WLAN_ACCESS_POINT\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"WLAN_ACCESS_POINT\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"ROUTER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"ROUTER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"TELEPHONE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"TELEPHONE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"DOCSIS_CABLE_DEVICE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"DOCSIS_CABLE_DEVICE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"STATION_ONLY\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"STATION_ONLY\"\n" +
                    "                                            }\n" +
                    "                                        }\n" +
                    "                                    ]\n" +
                    "                                },\n" +
                    "                                \"state\": {\n" +
                    "                                    \"id\": 3,\n" +
                    "                                    \"management-address\": \"172.26.1.127\",\n" +
                    "                                    \"port-description\": \"Ethernet50\",\n" +
                    "                                    \"ttl\": \"120\",\n" +
                    "                                    \"age\": \"0 day, 02:06:09\",\n" +
                    "                                    \"port-id\": \"tenGigE50\",\n" +
                    "                                    \"port-id-type\": \"LOCAL\",\n" +
                    "                                    \"chassis-id\": \"68:21:5f:9c:fc:7b\",\n" +
                    "                                    \"chassis-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"system-description\": \"SONiC Software Version: SONiC.master.0-5741a145e - HwSku: Accton-AS5712-54X - Distribution: Debian 11.6 - Kernel: 5.10.0-18-2-amd64\",\n" +
                    "                                    \"system-name\": \"sonic\"\n" +
                    "                                }\n" +
                    "                            }\n" +
                    "                        ]\n" +
                    "                    }\n" +
                    "                },\n" +
                    "                {\n" +
                    "                    \"name\": \"Ethernet51\",\n" +
                    "                    \"neighbors\": {\n" +
                    "                        \"neighbor\": [\n" +
                    "                            {\n" +
                    "                                \"id\": 3,\n" +
                    "                                \"capabilities\": {\n" +
                    "                                    \"capability\": [\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"OTHER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"OTHER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"REPEATER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"REPEATER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"MAC_BRIDGE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"MAC_BRIDGE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"WLAN_ACCESS_POINT\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"WLAN_ACCESS_POINT\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"ROUTER\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": true,\n" +
                    "                                                \"name\": \"ROUTER\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"TELEPHONE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"TELEPHONE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"DOCSIS_CABLE_DEVICE\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"DOCSIS_CABLE_DEVICE\"\n" +
                    "                                            }\n" +
                    "                                        },\n" +
                    "                                        {\n" +
                    "                                            \"name\": \"STATION_ONLY\",\n" +
                    "                                            \"state\": {\n" +
                    "                                                \"enabled\": false,\n" +
                    "                                                \"name\": \"STATION_ONLY\"\n" +
                    "                                            }\n" +
                    "                                        }\n" +
                    "                                    ]\n" +
                    "                                },\n" +
                    "                                \"state\": {\n" +
                    "                                    \"id\": 3,\n" +
                    "                                    \"management-address\": \"172.26.1.127\",\n" +
                    "                                    \"port-description\": \"Ethernet51\",\n" +
                    "                                    \"ttl\": \"120\",\n" +
                    "                                    \"age\": \"0 day, 02:06:09\",\n" +
                    "                                    \"port-id\": \"tenGigE51\",\n" +
                    "                                    \"port-id-type\": \"LOCAL\",\n" +
                    "                                    \"chassis-id\": \"68:21:5f:9c:fc:7b\",\n" +
                    "                                    \"chassis-id-type\": \"MAC_ADDRESS\",\n" +
                    "                                    \"system-description\": \"SONiC Software Version: SONiC.master.0-5741a145e - HwSku: Accton-AS5712-54X - Distribution: Debian 11.6 - Kernel: 5.10.0-18-2-amd64\",\n" +
                    "                                    \"system-name\": \"sonic\"\n" +
                    "                                }\n" +
                    "                            }\n" +
                    "                        ]\n" +
                    "                    }\n" +
                    "                }\n" +
                    "            ]\n" +
                    "        }\n" +
                    "    }\n" +
                    "}");
            String interfaceStr = restTemplate.getForObject("https://" + device.getDeviceId() + "/restconf/data/openconfig-interfaces:interfaces",
            		String.class);
            
            JSONObject interfaceObj = new JSONObject(interfaceStr);
            System.out.println(interfaceObj);
            JSONArray interfaceList = interfaceObj.getJSONObject("openconfig-interfaces:interfaces").getJSONArray("interface");
            List<DeviceInterfaceDTO> deviceInterfaceDTOList = new ArrayList<>();
            
            for (int i = 0; i < interfaceList.length(); i++) {
            	JSONObject interfaceObj1 = interfaceList.getJSONObject(i);
            	if (interfaceObj1.has("openconfig-if-ethernet:ethernet")) 
            		deviceInterfaceDTOList.add(new DeviceInterfaceDTO(interfaceObj1.get("name").toString(), interfaceObj1.getJSONObject("openconfig-if-ethernet:ethernet").getJSONObject("config").get("port-speed").toString(), interfaceObj1.getJSONObject("state").get("oper-status").toString()));
            }
            String lldpStr = restTemplate.getForObject("http://" + device.getDeviceId() + ":8090/lldp",
                    String.class);

            JSONArray lldpList = new JSONObject(lldpStr).getJSONObject("lldp").getJSONObject("interfaces").getJSONArray("interface");

//            JSONArray lldpList = jsonObject.getJSONObject("lldp").getJSONObject("interfaces").getJSONArray("interface");

          //  if (device != null && !device.getInterfaces().equals(lldpList) || !lldpList.similar(device.getLldp())) {
                device.setInterfaces(deviceInterfaceDTOList);
                device.setLldp(jsonObject.toMap());
                device.setInterfaceResult(interfaceObj.toString());
                deviceRepository.save(device);
                LOGGER.info("Updated device: " + device.getDeviceId());

               updateInterfaces(lldpList, device);

         //   }
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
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
