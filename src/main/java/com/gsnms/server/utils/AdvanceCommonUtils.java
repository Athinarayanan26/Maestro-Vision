package com.gsnms.server.utils;

import com.arangodb.velocypack.deps.com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.ServerApplication;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDeviceDTO;
import com.gsnms.server.entity.*;
import com.gsnms.server.entity.advance.AdvanceDeviceEntity;
import com.gsnms.server.repository.advance.AdvanceDeviceRepository;
import com.gsnms.server.repository.IpDraftRepository;
import com.gsnms.server.repository.UsersRepository;
import com.gsnms.server.service.common.CommonService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.net.InetAddress;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AdvanceCommonUtils {

    @Autowired
    private ServerApplication serverApplication;

    private static final Logger LOGGER = LoggerFactory.getLogger(AdvanceCommonUtils.class);
    private final String baseUrl = "https://10.200.10.11:2020/rest/v1";
    @Autowired
    private CommonService commonService;
    @Autowired
    private AdvanceDeviceRepository advanceDeviceRepository;
    @Autowired
    private IpDraftRepository ipDraftRepository;
    @Autowired
    private UsersRepository usersRepository;
    @Autowired
    private RestTemplate restTemplate;
    //private RestTemplate restTemplate;
    private HttpHeaders headers;

    public AdvanceCommonUtils() {
        this.restTemplate = new RestTemplate();
        this.headers = new HttpHeaders();
    }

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

    public String convertToString(Object value) {
        if (value instanceof String) {
            return (String) value;
        } else if (value instanceof Long || value instanceof Integer) {
            return String.valueOf(value);
        } else if (value != null) {
            return value.toString();
        }
        else {
            return "";
        }
    }

    public String convertToValue(Object value) {
        if (value instanceof String) {
            return (String) value;
        }  else if (value != null) {
            return value.toString();
        }
        else {
            return "sow";
        }
    }

    public Boolean getBooleanFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        if (value instanceof Boolean) {
            return (Boolean) value;
        } else if (value instanceof String) {
            // Convert String to Boolean, e.g., "true" or "false"
            return Boolean.parseBoolean((String) value);
        } else if (value instanceof Number) {
            // Convert numeric values, e.g., 0 or 1, to Boolean
            return ((Number) value).intValue() != 0;
        }
        // Return false if not set or unable to determine
        return false;
    }

    public Integer convertToInt(Object value) {

        if (value instanceof String) {
            try {
                return Integer.parseInt((String) value);
            } catch (NumberFormatException e) {
                System.err.println("Error converting to Integer: " + value);
                return 0;
            }
        } else if (value instanceof Integer) {
            return (Integer) value;
        }
        else if (value instanceof Number) {
            // This handles other number types like Long, Double, BigDecimal, etc.
            return ((Number) value).intValue();
        }
        return 0;
    }


    public void updateAdvanceDeviceDetails(AdvanceDeviceDTO advanceDeviceDTO) {
        try {
            AdvanceCommonUtils example = new AdvanceCommonUtils();

            if (advanceDeviceDTO.getStartIp() != null && advanceDeviceDTO.getEndIp() != null) {
                // Capturing alarms
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_RANGE_ALARM_DESC + " Range:" + advanceDeviceDTO.getStartIp() + " - " + advanceDeviceDTO.getEndIp(), AppUtils.DEVICE_RANGE_ALARM_TYPE, null, "In progress", "200"," ");
            }

            List<String> inputDeviceIps = getIpAddressList(advanceDeviceDTO.getIpAddress(), advanceDeviceDTO.getStartIp(), advanceDeviceDTO.getEndIp());
            List<String> existingDeviceIps = advanceDeviceRepository.findByDeviceIdIn(inputDeviceIps).stream().map(AdvanceDeviceEntity::getDeviceId).collect(Collectors.toList());
            List<String> newDeviceIps = inputDeviceIps.stream().filter(ip -> !existingDeviceIps.contains(ip)).collect(Collectors.toList());
            List<AdvanceDeviceEntity> newDevices = new ArrayList<>();

            if (advanceDeviceDTO.getStartIp() != null) {
                ipDraftRepository.save(IpDraftEntity.mapFromDeviceDTO(advanceDeviceDTO));
            }
            newDeviceIps.forEach(newDeviceIp -> {
                AdvanceDeviceEntity device = new AdvanceDeviceEntity();
                device.setDeviceId(newDeviceIp);
                //condition.., device ip
                device.setUsername(advanceDeviceDTO.getUsername());
                device.setPassword(advanceDeviceDTO.getPassword());
                device.setOsVersion("OCTEONTX");
                device.setStatus("Reachable");
                newDevices.add(device);
            });

            Iterable<AdvanceDeviceEntity> savedDevices = advanceDeviceRepository.saveAll(newDevices);

            savedDevices.forEach(device -> {
                // Capturing alarms
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_ALARM_DESC, AppUtils.DEVICE_ALARM_TYPE, device.getDeviceId(), device.getStatus(), device.getStatus().equalsIgnoreCase("Reachable") ? "200" : "400", device.getStatus());
            });
            advanceDeviceRepository.saveAll(savedDevices);

        } catch (Exception ex) {
            LOGGER.error(ex.getMessage());
        }

    }

//    public String getUserLogin(String device) {
//        try {
//            ServerApplication.disableSSLVerification();
//            Optional<AdvanceDeviceEntity> devicesEntityOptional = advanceDeviceRepository.findByDeviceId(device);
//            AdvanceDeviceEntity advanceDeviceEntity;
//            if (devicesEntityOptional.isPresent()) {
//                advanceDeviceEntity = devicesEntityOptional.get();
//                return restTemplate.postForObject("https://" + device + ":2020/rest/v1/login?username=" + advanceDeviceEntity.getUsername() + "&password=" + advanceDeviceEntity.getPassword(), null, String.class);
//            }
//        } catch (Exception e) {
//            System.out.println("device details"+device);
//            LOGGER.error("Error while getting Login into device: " + device, e);
//              return ResponseEntity.ok(new BaseResponseDTO("Unauthorized", 500));
//
//        }
//    }

    public String getUserLogin(String device) {
        try {
            ServerApplication.disableSSLVerification();
            Optional<AdvanceDeviceEntity> devicesEntityOptional = advanceDeviceRepository.findByDeviceId(device);
            if (devicesEntityOptional.isPresent()) {
                AdvanceDeviceEntity advanceDeviceEntity = devicesEntityOptional.get();
                return restTemplate.postForObject(
                        "https://" + device + ":2020/rest/v1/login?username=" + advanceDeviceEntity.getUsername() + "&password=" + advanceDeviceEntity.getPassword(),
                        null,
                        String.class
                );
            }
        } catch (Exception e) {
            System.out.println("Device details: " + device);
            LOGGER.error("Error while getting Login into device: " + device, e);
            try {
                // Create a JSON response in string format
                ObjectMapper objectMapper = new ObjectMapper();
                BaseResponseDTO responseDTO = new BaseResponseDTO("Unauthorized", 500);
                return objectMapper.writeValueAsString(responseDTO);
            } catch (com.fasterxml.jackson.core.JsonProcessingException jsonEx) {
                LOGGER.error("Error serializing response DTO", jsonEx);
                return "{\"message\":\"Unauthorized\",\"statusCode\":500}"; // Fallback string
            }
        }
        return "{\"message\":\"Device not found\",\"statusCode\":404}";
    }



    public String getUserLogout(String device) {
        try {
            ServerApplication.disableSSLVerification();
            Optional<AdvanceDeviceEntity> devicesEntityOptional = advanceDeviceRepository.findByDeviceId(device);
            AdvanceDeviceEntity advanceDeviceEntity;
            if (devicesEntityOptional.isPresent()) {
                advanceDeviceEntity = devicesEntityOptional.get();
                return restTemplate.postForObject("https://" + device + ":2020/rest/v1/logout?username=" + advanceDeviceEntity.getUsername() + "&password=" + advanceDeviceEntity.getPassword(), null, String.class);
            }
        } catch (Exception e) {
            LOGGER.error("Error while getting Login into device: " + device, e);

        }

        return device;
    }
}
