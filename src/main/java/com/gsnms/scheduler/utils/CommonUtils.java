package com.gsnms.scheduler.utils;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.scheduler.dto.DevicePingStatusDTO;

import java.io.IOException;
import java.net.InetAddress;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;

public class CommonUtils {

    public static Map<String, DevicePingStatusDTO> getPingStatus(List<String> addresses) throws IOException {
        List<CompletableFuture<Map<String, DevicePingStatusDTO>>> futures = new ArrayList<>();
        addresses.forEach(address -> futures.add(CompletableFuture.supplyAsync(() -> {
            try {
                Map<String, DevicePingStatusDTO> ipAddressMap = new HashMap<String, DevicePingStatusDTO>();
                ipAddressMap.put(address, getIpPing(address));
                return ipAddressMap;
            } catch (IOException e) {
                return new HashMap<>();
            }
        })));

        CompletableFuture<Void> allFutures = CompletableFuture.allOf(
                futures.toArray(new CompletableFuture[0]));
        allFutures.join();
        Map<String, DevicePingStatusDTO> results = new HashMap<>();
        for (CompletableFuture<Map<String, DevicePingStatusDTO>> future : futures) {
            try {
                results.putAll(future.get());
            } catch (InterruptedException | ExecutionException e) {
                e.printStackTrace();
            }
        }
        return results;
    }

    public static DevicePingStatusDTO getIpPing(String address) throws IOException {
        InetAddress inetAddress = InetAddress.getByName(address);
        long BeforeTime = System.currentTimeMillis();
        Boolean innet = inetAddress.isReachable(5000);
        long AfterTime = System.currentTimeMillis();
        Long TimeDifference = AfterTime - BeforeTime;
        String value = innet ? "Reachable" : "Not Reachable";
        DevicePingStatusDTO networkLatencyDTO = new DevicePingStatusDTO();
        networkLatencyDTO.setStatus(value);
        networkLatencyDTO.setPingDelay(innet ? String.valueOf(TimeDifference) : null);
        return networkLatencyDTO;
    }

    public static Boolean isValidOS(String os) {
        List<String> validOSVersions = new ArrayList<>();
        validOSVersions.add("sonic");
        validOSVersions.add("ocnos");
        validOSVersions.add("goldstone");
        return validOSVersions.contains(os);
    }

    public static boolean isNumeric(String str) {
        try {
            Integer.parseInt(str);
            return true;
        } catch(NumberFormatException e){
            return false;
        }
    }

    public static String toJsonString(Map<String, String> map) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            return objectMapper.writeValueAsString(map);
        } catch (JsonProcessingException e) {
            e.printStackTrace();
            return null;
        }
    }
}
