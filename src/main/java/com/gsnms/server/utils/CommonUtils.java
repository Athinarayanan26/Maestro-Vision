package com.gsnms.server.utils;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.DeviceDTO;
import com.gsnms.server.entity.*;
import com.gsnms.server.repository.*;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.service.device.DeviceService;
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

    @Autowired
    private UsersRepository usersRepository;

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

    private static long ipToLong(byte[] ipAddress) {
        long result = 0;
        for (byte b : ipAddress) {
            result <<= 8;
            result |= b & 0xFF;
        }
        return result;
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

    public static String toJsonString(Map<String, String> map) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            return objectMapper.writeValueAsString(map);
        } catch (JsonProcessingException e) {
            LOGGER.error(e.getMessage());
            return null;
        }
    }

    public static Long convertStringToLong(String speed) {
        try {
            long speedLongValue = Long.parseLong(speed);
            return speedLongValue;
        } catch (NumberFormatException e) {
            return 0L;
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
//          Map<String, String> osVersionsMap = getOSVersions(newDeviceIps);
            if (deviceDTO.getStartIp() != null) {
                ipDraftRepository.save(IpDraftEntity.mapFromDeviceDTO(deviceDTO));
            }
            newDeviceIps.forEach(newDeviceIp -> {
                DevicesEntity device = new DevicesEntity();
                device.setDeviceId(newDeviceIp);
                //condition.., device ip
                device.setUsername(deviceDTO.getUsername());
                device.setPassword(deviceDTO.getPassword());
                if (deviceDTO.getOsVersionName().equalsIgnoreCase("sonic")) {
                    device.setOsVersion("sonic");
                    device.setStatus("Reachable");
                } else if (deviceDTO.getOsVersionName().equalsIgnoreCase("advancePB")) {
                    device.setOsVersion("advancePB");
                    device.setStatus("Reachable");
                }
                //device.setOsVersion(deviceDTO.getOsVersionName());
                device.setStatus("Reachable");
                newDevices.add(device);
            });

            Iterable<DevicesEntity> savedDevices = deviceRepository.saveAll(newDevices);

            savedDevices.forEach(device -> {
                UsersEntity usersEntity = new UsersEntity();
                usersEntity.setUsername("admin");
                usersEntity.setRoles(Arrays.asList(RoleEnum.ROLE_ADMIN));
                usersEntity.setDeviceId(device.getDeviceId());
                usersRepository.save(usersEntity);

                if (device.getOsVersion().equalsIgnoreCase("sonic")) {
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

    @Async
    public void doSetMgmtIpAPICall(String url, HttpEntity<String> entity) {
        try {
            restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
        } catch (Exception e) {
            LOGGER.error(e.getMessage());
        }
    }

    @Async
    public void rebootDevice(String deviceId) {
        HashMap map = new HashMap<>();
        map.put("configsave", "true");
        String url = "http://" + deviceId + ":9898/reboot";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(map), headers);
        restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
    }
}
