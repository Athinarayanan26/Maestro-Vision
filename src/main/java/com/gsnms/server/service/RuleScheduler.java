package com.gsnms.server.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.service.device.DeviceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class RuleScheduler {

    @Autowired
    private DeviceService deviceService;

    @Autowired
    private RestTemplate restTemplate;

    //@Scheduled(cron = "0 */1 * ? * *")
    public void updateDeviceOSVersions() throws IOException, InterruptedException {
        //deviceService.syncDevices();
        int success = 0, failure = 0;

        for (int i = 200; i <= 300; i++) {
            String url = "http://172.27.1.157:8090/rules/500/" + i;
            Map<String, Object> map = new HashMap<>();

            map.put("action", "permit");
            map.put("ttl", "21");
            map.put("ipdst", "10.1.1.1/24");
            map.put("protocol", String.valueOf(i));
            map.put("counters", "0");
            map.put("priority", "20");
            map.put("stats", "disabled");
            map.put("srcmac", "Aa:00:21:0c:24:CC");
            map.put("destmac", "Aa:00:31:0c:23:CC");
            map.put("ethertype", "0x0806");
            map.put("ipsrc", "10.1.1.1/24");
            map.put("srcipv6", "3333:0db8:85a3:0000:0000:8a2e:0370:1111");
            map.put("smask", "aaaa:bbbb:cccc:dddd:eeee:ffff:ffff:ffff");
            map.put("dstipv6", "3333:0db8:85a3:0000:0000:8a8a:0370:2222");
            map.put("dmask", "ffff:ffff:ffff:ffff:dddd:cccc:bbbb:aaaa");
            map.put("src_l4port", "5555");
            map.put("dst_l4port", "4444");
            map.put("outervlan", "200");
            map.put("innervlan", "300");


            // Thread.sleep(500);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<String> entity = new HttpEntity<>(toJsonString(map), headers);
            ResponseEntity<String> response;
            response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
            String status = response.getBody();
            if (!status.contains("errval")) {
                success++;
            } else {
                failure++;
            }
        }
        System.out.println("Success: " + success + " Failure: " + failure);
    }

    public static String toJsonString(Map<String, Object> map) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            return objectMapper.writeValueAsString(map);
        } catch (JsonProcessingException e) {
            e.printStackTrace();
            return null;
        }
    }

}
