package com.gsnms.server.utils;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.repository.DeviceLicenseRepository;
import com.gsnms.server.repository.DeviceRepository;
import com.gsnms.server.repository.IpDraftRepository;
import com.gsnms.server.repository.PollingIntervalRepository;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.service.device.DeviceService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.snmp4j.mp.SnmpConstants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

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
            return null;
        }
    }
}
