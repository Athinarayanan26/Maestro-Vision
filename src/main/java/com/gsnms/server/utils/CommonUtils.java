package com.gsnms.server.utils;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.DeviceDTO;
import com.gsnms.server.dto.NetConfRequestDTO;
import com.gsnms.server.dto.SystemVersionDTO;
import com.gsnms.server.entity.DeviceLicenseEntity;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.entity.IpDraftEntity;
import com.gsnms.server.entity.PollingIntervalEntity;
import com.gsnms.server.repository.DeviceLicenseRepository;
import com.gsnms.server.repository.DeviceRepository;
import com.gsnms.server.repository.IpDraftRepository;
import com.gsnms.server.repository.PollingIntervalRepository;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.service.device.DeviceService;
import net.juniper.netconf.Device;
import net.juniper.netconf.NetconfException;
import net.juniper.netconf.XML;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.snmp4j.CommunityTarget;
import org.snmp4j.PDU;
import org.snmp4j.Snmp;
import org.snmp4j.TransportMapping;
import org.snmp4j.event.ResponseEvent;
import org.snmp4j.mp.SnmpConstants;
import org.snmp4j.smi.*;
import org.snmp4j.transport.DefaultUdpTransportMapping;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.scheduling.annotation.Async;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.net.InetAddress;
import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;
import java.util.stream.Collectors;

import static com.gsnms.server.service.PacketBroker.PacketBrokerServiceImpl.toJsonString;

@Service
public class CommonUtils {

    private static String port = "161";

    private static int snmpVersion = SnmpConstants.version2c;

    private static String community = "public";

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private CommonService commonService;

    @Autowired
    private IpDraftRepository ipDraftRepository;

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private PollingIntervalRepository pollingIntervalRepository;

    @Autowired
    private DeviceService deviceService;

    @Autowired
    private DeviceLicenseRepository deviceLicenseRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(CommonUtils.class);

    public static List<String> getIpAddressList(String singleIp, String startIp, String endIp) throws IOException {
        if (singleIp != null && !singleIp.equals("")) {
            return Collections.singletonList(singleIp);
        } else {
            List<String> ipAddressList = new ArrayList<>();
            InetAddress startAddress = InetAddress.getByName(startIp);
            InetAddress endAddress = InetAddress.getByName(endIp);
            long start = ipToLong(startAddress.getAddress());
            long end = ipToLong(endAddress.getAddress());
            for (long i = start; i <= end; i++) {
                ipAddressList.add(longToIp(i));
            }
            return ipAddressList;
        }
    }

    public static Map<String, String> getOSVersions(List<String> addresses) throws IOException {
        List<CompletableFuture<Map<String, String>>> futures = new ArrayList<>();
        addresses.forEach(address -> futures.add(CompletableFuture.supplyAsync(() -> {
            try {
                Map<String, String> ipAddressMap = new HashMap<>();
                ipAddressMap.put(address, getOSVersion(address));
                return ipAddressMap;
            } catch (IOException e) {
                return new HashMap<>();
            }
        })));

        CompletableFuture<Void> allFutures = CompletableFuture.allOf(
                futures.toArray(new CompletableFuture[0]));
        allFutures.join();
        Map<String, String> results = new HashMap<>();
        for (CompletableFuture<Map<String, String>> future : futures) {
            try {
                results.putAll(future.get());
            } catch (InterruptedException | ExecutionException e) {
                e.printStackTrace();
            }
        }
        return results;
    }

    private static String getOSVersion(String address) throws IOException {
        TransportMapping transport = new DefaultUdpTransportMapping();
        transport.listen();
        CommunityTarget comTarget = getCommunityTarget(address);
        PDU pdu = getPDU();
        Snmp snmp = new Snmp(transport);
        ResponseEvent response = snmp.send(pdu, comTarget);
        snmp.close();
        transport.close();
        if (response != null) {
            PDU responsePDU = response.getResponse();
            if (responsePDU != null) {
                int errorStatus = responsePDU.getErrorStatus();
                int errorIndex = responsePDU.getErrorIndex();
                String errorStatusText = responsePDU.getErrorStatusText();
                if (errorStatus == PDU.noError) {
                    String value = responsePDU.getVariableBindings().get(0).getVariable().toString();
                    if (value.contains("SONiC"))
                        return "sonic";
                } else {
                    LOGGER.error("Error: Request Failed");
                    LOGGER.error("Error Status = " + errorStatus);
                    LOGGER.error("Error Index = " + errorIndex);
                    LOGGER.error("Error Status Text = " + errorStatusText);
                    return "Unknown";
                }
            } else {
                LOGGER.error("Error: Response PDU is null");
            }
        } else {
            LOGGER.error("Error: Agent Timeout... ");
        }
        return "Unknown";
    }

    private static CommunityTarget getCommunityTarget(String address) {
        CommunityTarget comTarget = new CommunityTarget();
        comTarget.setCommunity(new OctetString(community));
        comTarget.setVersion(snmpVersion);
        comTarget.setAddress(new UdpAddress(address + "/" + port));
        comTarget.setRetries(2);
        comTarget.setTimeout(1000);
        return comTarget;
    }

    private static PDU getPDU() {
        PDU pdu = new PDU();
        pdu.setType(PDU.GET);
        pdu.setMaxRepetitions(10);
        pdu.setRequestID(new Integer32(1));
        pdu.add(new VariableBinding(new OID(".1.3.6.1.2.1.1.1.0")));
        return pdu;
    }

    private static long ipToLong(byte[] ipAddress) {
        long result = 0;
        for (byte b : ipAddress) {
            result <<= 8;
            result |= b & 0xFF;
        }
        return result;
    }

    public static String longToIp(long ip) {
        StringBuilder sb = new StringBuilder(15);
        for (int i = 0; i < 4; i++) {
            sb.insert(0, Long.toString(ip & 0xff));
            if (i < 3) {
                sb.insert(0, '.');
            }
            ip >>= 8;
        }
        return sb.toString();
    }

    public static SystemVersionDTO convertStringToSystemVersionDTO(String jsonString) {
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(jsonString, new TypeReference<SystemVersionDTO>() {
            });
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    @Async
    public void updateDeviceDetails(DeviceDTO deviceDTO) throws IOException {
        try {
            if (deviceDTO.getStartIp() != null && deviceDTO.getEndIp() != null) {
                // Capturing alarms
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_RANGE_ALARM_DESC + " Range:" + deviceDTO.getStartIp() + " - " + deviceDTO.getEndIp(), AppUtils.DEVICE_RANGE_ALARM_TYPE, null, "In progress", "200");
            }

            List<String> inputDeviceIps = getIpAddressList(deviceDTO.getIpAddress(), deviceDTO.getStartIp(), deviceDTO.getEndIp());
            List<String> existingDeviceIps = deviceRepository.findByDeviceIdIn(inputDeviceIps).stream().map(DevicesEntity::getDeviceId).collect(Collectors.toList());
            List<String> newDeviceIps = inputDeviceIps.stream().filter(ip -> !existingDeviceIps.contains(ip)).collect(Collectors.toList());
            List<DevicesEntity> newDevices = new ArrayList<>();
            Map<String, String> osVersionsMap = getOSVersions(newDeviceIps);
            if (deviceDTO.getStartIp() != null) {
                ipDraftRepository.save(IpDraftEntity.mapFromDeviceDTO(deviceDTO));
            }
            newDeviceIps.forEach(newDeviceIp -> {
                DevicesEntity device = new DevicesEntity();
                device.setDeviceId(newDeviceIp);
                device.setUsername(deviceDTO.getUsername());
                device.setPassword(deviceDTO.getPassword());
                device.setOsVersion(osVersionsMap.get(device.getDeviceId()));
                device.setStatus(osVersionsMap.get(device.getDeviceId()).equals("Unknown") ? "Not Reachable" : "Reachable");
                newDevices.add(device);
            });

            Iterable<DevicesEntity> savedDevices = deviceRepository.saveAll(newDevices);

            savedDevices.forEach(device -> {
                if (device.getOsVersion().equalsIgnoreCase("goldstone")) {
                    NetConfRequestDTO netconfProcessRequestDTO = createNetconfRequest(device, AppUtils.PROCESS_CMDTEXT);
                    String processInfoStr = getConfiguration(netconfProcessRequestDTO).toString();

                    JSONObject processInfoObj = org.json.XML.toJSONObject(processInfoStr);

                    if (processInfoObj.has("rpc-reply")) {
                        device.setSoftwareVersion(processInfoObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("system").getJSONObject("state").get("software-version").toString());
                    }
                } else if (device.getOsVersion().equalsIgnoreCase("sonic")) {
                    String systemStr = restTemplate.getForObject("http://" + device.getDeviceId() + ":9898/version",
                            String.class);
                    if (systemStr != null && !systemStr.isBlank()) {
                        JSONObject systemVersionObj = new JSONObject(systemStr);
                        String softwareVersion = systemVersionObj.has("hardware_detail") ? systemVersionObj.getJSONObject("hardware_detail").getString("sonic_version") : "";
                        device.setSoftwareVersion(softwareVersion);
                    }
                }

                // Capturing alarms
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_ALARM_DESC, AppUtils.DEVICE_ALARM_TYPE, device.getDeviceId(), device.getStatus(), device.getStatus().equalsIgnoreCase("Reachable") ? "200" : "400", device.getStatus());
            });
            deviceRepository.saveAll(savedDevices);

            if (deviceDTO.getLicenseKey() != null && !deviceDTO.getLicenseKey().isEmpty()) {
                // Update license key for new devices
                updateLicenseKey(deviceDTO.getLicenseKey(), newDevices);
            }
            List<PollingIntervalEntity> pollingIntervalEntityList = (List<PollingIntervalEntity>) pollingIntervalRepository.findAll();
            if (!pollingIntervalEntityList.isEmpty()) {
                PollingIntervalEntity pollingIntervalEntity = pollingIntervalEntityList.get(0);
                if (pollingIntervalEntity.getDevicePollingInterval() != null)
                    updateSysLogsWithDevice(pollingIntervalEntity.getSyslogId(), newDevices);
            }
        } catch (Exception ex) {
            LOGGER.error(ex.getMessage());
        }
    }

    private void updateLicenseKey(String licenseKey, List<DevicesEntity> newDevices) {
        newDevices.forEach(devicesEntity -> {
            if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
                Map<String, String> map = new HashMap<>();
                map.put("license", licenseKey);
                String url = "http://" + devicesEntity.getDeviceId() + ":9898/license";
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);
                HttpEntity<String> entity = new HttpEntity<>(toJsonString(map), headers);
                ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
                String status = response.getBody();
                DeviceLicenseEntity deviceLicenseEntity = new DeviceLicenseEntity();
                deviceLicenseEntity.setDeviceId(devicesEntity.getDeviceId());
                deviceLicenseEntity.setLicenseKey(licenseKey);
                if (!status.contains("errval")) {
                    deviceLicenseEntity.setIsVerified(true);
                    deviceLicenseEntity.setStatus("License key verified successfully");
                } else {
                    deviceLicenseEntity.setIsVerified(false);
                    deviceLicenseEntity.setStatus("License key not verified");
                }
                deviceLicenseRepository.save(deviceLicenseEntity);
            }
        });
    }

    public static StringBuilder getConfiguration(NetConfRequestDTO request) {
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

    private static NetConfRequestDTO createNetconfRequest(DevicesEntity device, String cmdText) {
        NetConfRequestDTO netConfRequestDTO = new NetConfRequestDTO();
        netConfRequestDTO.setHost(device.getDeviceId());
        netConfRequestDTO.setUser(device.getUsername());
        netConfRequestDTO.setPassword(device.getPassword());
        netConfRequestDTO.setCommand(AppUtils.EXECMD);
        netConfRequestDTO.setCommandText(cmdText);
        return netConfRequestDTO;
    }

    private static String executeThroughNetConf(NetConfRequestDTO request) {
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

    private static Device connectDevice(NetConfRequestDTO request) throws NetconfException {
        return Device.builder()
                .hostName(request.getHost())
                .userName(request.getUser())
                .password(request.getPassword())
                .keyBasedAuthentication(false)
                .strictHostKeyChecking(false)
                .build();
    }

    public static String getStringFromNumericValue(String value) {
        String result = "";
        if (value != null && !value.isEmpty()) {
            if (value.contains(".")) {
                result = value.substring(0, value.indexOf("."));
            } else {
                result = value;
            }
        }
        return result;
    }

    @Async
    public void updateSysLogsWithDevice(String syslogId, List<DevicesEntity> devicesEntityList) {
        Map<String, String> map = new HashMap<>();
        map.put("server_ip", syslogId);
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(map), headers);
        for (DevicesEntity devicesEntity : devicesEntityList) {
            if (devicesEntity.getDeviceId() != null) {
                String url = "http://" + devicesEntity.getDeviceId() + ":9898/syslog_server";
                restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
            }
        }
    }
}
