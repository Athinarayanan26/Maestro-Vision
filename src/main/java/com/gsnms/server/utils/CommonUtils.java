package com.gsnms.server.utils;

import com.gsnms.server.dto.DevicePingStatusDTO;
import com.gsnms.server.dto.MIBResponseDTO;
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

import java.io.IOException;
import java.net.InetAddress;
import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;

public class CommonUtils {

    private static String port = "161";

    private static int snmpVersion = SnmpConstants.version2c;

    private static String community = "public";

    private static final Logger LOGGER = LoggerFactory.getLogger(CommonUtils.class);

    public static Boolean isValidOS(String os) {
        List<String> validOSVersions = new ArrayList<>();
        validOSVersions.add("sonic");
        validOSVersions.add("ocnos");
        validOSVersions.add("goldstone");
        return validOSVersions.contains(os);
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

    public static DevicePingStatusDTO getIpPing(String address) throws IOException{
        InetAddress inetAddress = InetAddress.getByName(address);
        long BeforeTime = System.currentTimeMillis();
        Boolean innet=inetAddress.isReachable(5000);
        long AfterTime = System.currentTimeMillis();
        Long TimeDifference = AfterTime - BeforeTime;
        System.out.println(TimeDifference);
        String value= innet ? "Host is reachable" : "Not Reachable";
        DevicePingStatusDTO networkLatencyDTO= new DevicePingStatusDTO();
        networkLatencyDTO.setStatus(value);
        networkLatencyDTO.setTimeout(String.valueOf(TimeDifference));
        return networkLatencyDTO;
    }

    private static String getOSVersion(String address) throws IOException {
        MIBResponseDTO mibResponseDTO = new MIBResponseDTO();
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
                    mibResponseDTO.setOid(responsePDU.getVariableBindings().get(0).getOid().toString());
                    mibResponseDTO.setValue(responsePDU.getVariableBindings().get(0).getVariable().toString());
                    mibResponseDTO.setType(responsePDU.getVariableBindings().get(0).getVariable().getSyntaxString());
                    if (mibResponseDTO.getValue().contains("SONiC"))
                        return "sonic";
                    else if (mibResponseDTO.getValue().contains("OcNOS"))
                        return "ocnos";
                    else if (mibResponseDTO.getValue().contains("Goldstone") || mibResponseDTO.getValue().contains("OpenNetworkLinux"))
                        return "goldstone";
                } else {
                    LOGGER.error("Error: Request Failed");
                    LOGGER.error("Error Status = " + errorStatus);
                    LOGGER.error("Error Index = " + errorIndex);
                    LOGGER.error("Error Status Text = " + errorStatusText);
                    return "inActive";
                }
            } else {
                LOGGER.error("Error: Response PDU is null");
            }
        } else {
            LOGGER.error("Error: Agent Timeout... ");
        }
        return "inActive";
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

}
