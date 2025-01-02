package com.gsnms.scheduler.service;

import com.arangodb.ArangoDB;
import com.arangodb.entity.BaseDocument;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.scheduler.dto.DevicePingStatusDTO;
import com.gsnms.scheduler.entity.advancePacketBroker.*;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.repository.advancePacketBroker.*;
import com.gsnms.scheduler.service.connection.DeviceGetCallConnection;
import org.apache.commons.compress.compressors.gzip.GzipCompressorInputStream;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.*;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.*;

import org.apache.commons.compress.archivers.tar.TarArchiveEntry;
import org.apache.commons.compress.archivers.tar.TarArchiveInputStream;
import java.util.Map;
import java.util.zip.GZIPInputStream;

import com.arangodb.ArangoCollection;

import static com.gsnms.scheduler.utils.CommonUtils.getIpPing;

@Service
public class AdvancePacketBrokerService {

    private static final Logger LOGGER = LoggerFactory.getLogger(AdvancePacketBrokerService.class);
    @Autowired
    private RestTemplate restTemplate;
    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    @Autowired
    private DeviceGetCallConnection deviceGetCall;

    @Autowired
    private NetFlowRepository netFlowRepository;

    @Autowired
    private SFlowRepository sFlowRepository;

    @Autowired
    private FlowRegexRepository flowRegexRepository;

    @Autowired
    private TcpReassRepository tcpReassRepository;

    @Autowired
    private ElagRepository elagRepository;

    @Autowired
    private HttpRepository httpRepository;

    @Autowired
    private Gtpv2Repository gtpv2Repository;

    @Autowired
    private SipRepository sipRepository;

    @Autowired
    private IpReassRepository ipReassRepository;

    @Autowired
    private TcpipStackRepository tcpipStackRepository;

    @Autowired
    private SysDebugRepository sysDebugRepository;

    @Autowired
    private GreRepository greRepository;

    @Autowired
    private LicenseRepository licenseRepository;

    @Autowired
    private IngressGroupRepository ingressGroupRepository;

    @Autowired
    private SystemRepository systemRepository;

    @Autowired
    private InterfaceRepository interfaceRepository;

    @Autowired
    private AclRepository aclRepository;

    @Autowired
    private SnmpRepository snmpRepository;

    @Autowired
    private TcpEncapRepository tcpEncapRepository;

    @Autowired
    private ActionsRepository actionsRepository;

    @Autowired
    private HwDpdkRepository hwDpdkRepository;

    @Autowired
    private DnsRepository dnsRepository;

    @Autowired
    private Rule2actionRepository ruleRepository;

    @Autowired
    private SfTmRepository sfTmRepository;

    @Autowired
    private FlowRepository flowRepository;

    @Autowired
    private SyslogRepository syslogRepository;

    @Autowired
    private LogRepository logRepository;

    @Autowired
    private InterfaceStatsRepository interfaceStatisticsRepository;

    @Autowired
    private SystemStatisticsRepository systemStatisticsRepository;

    @Autowired
    private LldpRepository lldpRepository;
    @Async
    public void updateDeviceStatistic(String deviceId) {
        try {
            deviceGetCall.getUserLogin(deviceId);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public String updateDeviceStatus(String deviceId) {
        try {
            if (advancePBDeviceRepository == null) {
                System.out.println("Repository is not initialized");
                return null;
            }

            Optional<AdvancePBDeviceEntity> devicesEntityOptional = advancePBDeviceRepository.findByDeviceId(deviceId);
            DevicePingStatusDTO pingStatus = getIpPing(deviceId);
            if (devicesEntityOptional.isPresent()) {
                AdvancePBDeviceEntity advanceDeviceEntity = devicesEntityOptional.get();
                advanceDeviceEntity.setStatus(pingStatus.getStatus());
                advancePBDeviceRepository.save(advanceDeviceEntity);
            }
            return pingStatus.getStatus();
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
        return null;
    }


    @Async
    public void updateNetflow(String deviceId) {
        try {
            Optional<NetflowEntity> existingNetflowOpt = netFlowRepository.findByDeviceId(deviceId);
            NetflowEntity netflow;
            if (existingNetflowOpt.isPresent()) {
                netflow = existingNetflowOpt.get();
            } else {
                netflow = new NetflowEntity();
                netflow.setDeviceId(deviceId);
            }

            //Netflow
            JSONObject netflowConfigNode = deviceGetCall.invokeREST(deviceId, "netflow/config");
            netflow.setConfig(netflowConfigNode.toMap());
            JSONObject netflowStatNode = deviceGetCall.invokeREST(deviceId, "netflow/stat");
            netflow.setStat(netflowStatNode.toMap());
            netFlowRepository.save(netflow);
            System.out.println("Netflow Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateFlowRegex(String deviceId) {
        //FlowRegex
        try {
            Optional<FlowRegexEntity> existingFlowRegexOpt = flowRegexRepository.findByDeviceId(deviceId);
            FlowRegexEntity flowRegex;
            if (existingFlowRegexOpt.isPresent()) {
                flowRegex = existingFlowRegexOpt.get();
            } else {
                flowRegex = new FlowRegexEntity();
                flowRegex.setDeviceId(deviceId);
            }

            JSONObject flowRegexConfigNode = deviceGetCall.invokeREST(deviceId, "flow_regex/config");
            flowRegex.setConfig(flowRegexConfigNode.toMap());
            JSONObject flowRegexStatNode = deviceGetCall.invokeREST(deviceId, "flow_regex/stat");
            flowRegex.setStat(flowRegexStatNode.toMap());
            flowRegexRepository.save(flowRegex);
            System.out.println("Flow Regex Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateTcpReass(String deviceId) {
        //tcpReass
        try {
            Optional<TcpReassEntity> existingTcpReassOpt = tcpReassRepository.findByDeviceId(deviceId);
            TcpReassEntity tcpReass;
            if (existingTcpReassOpt.isPresent()) {
                tcpReass = existingTcpReassOpt.get();
            } else {
                tcpReass = new TcpReassEntity();
                tcpReass.setDeviceId(deviceId);
            }

            JSONObject tcpReassConfigNode = deviceGetCall.invokeREST(deviceId, "tcp_reass/config");
            tcpReass.setConfig(tcpReassConfigNode.toMap());
            JSONObject tcpReassStatNode = deviceGetCall.invokeREST(deviceId, "tcp_reass/stat");
            tcpReass.setStat(tcpReassStatNode.toMap());
            tcpReassRepository.save(tcpReass);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateHttp(String deviceId) {
        //http
        try {
            Optional<HttpEntity> existingHttpOpt = httpRepository.findByDeviceId(deviceId);
            HttpEntity http;
            if (existingHttpOpt.isPresent()) {
                http = existingHttpOpt.get();
            } else {
                http = new HttpEntity();
                http.setDeviceId(deviceId);
            }

            JSONObject httpConfigNode = deviceGetCall.invokeREST(deviceId, "http/config");
            http.setConfig(httpConfigNode.toMap());
            JSONObject httpStatNode = deviceGetCall.invokeREST(deviceId, "http/stat");
            http.setStat(httpStatNode.toMap());
            httpRepository.save(http);
            System.out.println("HTTP Data saved successfully");

        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateGtpv2(String deviceId) {
        //gtpv2
        try {
            Optional<Gtpv2Entity> existingGtpv2Opt = gtpv2Repository.findByDeviceId(deviceId);
            Gtpv2Entity gtpv2;
            if (existingGtpv2Opt.isPresent()) {
                gtpv2 = existingGtpv2Opt.get();
            } else {
                gtpv2 = new Gtpv2Entity();
                gtpv2.setDeviceId(deviceId);
            }

            JSONObject gtpv2ConfigNode = deviceGetCall.invokeREST(deviceId, "gtpv2/config");

            gtpv2.setConfig(gtpv2ConfigNode.toMap());
            JSONObject gtpv2StatNode = deviceGetCall.invokeREST(deviceId, "gtpv2/stat");
            gtpv2.setStat(gtpv2StatNode.toMap());
            gtpv2Repository.save(gtpv2);
            System.out.println("gtpv2 Data saved successfully");

        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateSip(String deviceId) {
        //sip
        try {
            Optional<SipEntity> existingSipOpt = sipRepository.findByDeviceId(deviceId);
            SipEntity sip;
            if (existingSipOpt.isPresent()) {
                sip = existingSipOpt.get();
            } else {
                sip = new SipEntity();
                sip.setDeviceId(deviceId);
            }

            JSONObject sipConfigNode = deviceGetCall.invokeREST(deviceId, "sip/config");
            sip.setConfig(sipConfigNode.toMap());
            JSONObject sipStatNode = deviceGetCall.invokeREST(deviceId, "sip/stat");
            sip.setStat(sipStatNode.toMap());
            sipRepository.save(sip);
            System.out.println("SIP Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateIpReass(String deviceId) {
        //ipReass
        try {
            Optional<IpReassEntity> existingIpReassOpt = ipReassRepository.findByDeviceId(deviceId);
            IpReassEntity ipReass;
            if (existingIpReassOpt.isPresent()) {
                ipReass = existingIpReassOpt.get();
            } else {
                ipReass = new IpReassEntity();
                ipReass.setDeviceId(deviceId);
            }

            JSONObject ipReassStatNode = deviceGetCall.invokeREST(deviceId, "ip_reass/stat");
            ipReass.setStat(ipReassStatNode.toMap());
            ipReassRepository.save(ipReass);
            System.out.println("ipReass Data saved successfully");

        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateSysDebug(String deviceId) {
        //sys_debug
        try {
            Optional<SysDebugEntity> existingSysDebugOpt = sysDebugRepository.findByDeviceId(deviceId);
            SysDebugEntity sysDebug;
            if (existingSysDebugOpt.isPresent()) {
                sysDebug = existingSysDebugOpt.get();
            } else {
                sysDebug = new SysDebugEntity();
                sysDebug.setDeviceId(deviceId);
            }

            JSONObject sysDebugMemcheckNode = deviceGetCall.invokeREST(deviceId, "debug/mem_check");
            sysDebug.setMemcheck(sysDebugMemcheckNode.toMap());
            sysDebugRepository.save(sysDebug);
            System.out.println("SysDebug Data saved successfully");

        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateGre(String deviceId) {
        //gre
        try {
            Optional<GreEntity> existingGreOpt = greRepository.findByDeviceId(deviceId);
            GreEntity gre;
            if (existingGreOpt.isPresent()) {
                gre = existingGreOpt.get();
            } else {
                gre = new GreEntity();
                gre.setDeviceId(deviceId);
            }

            JSONObject greConfigNode = deviceGetCall.invokeREST(deviceId, "gre/config");
            gre.setConfig(greConfigNode.toMap());
            greRepository.save(gre);
            System.out.println("Gre Data saved successfully");

        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateLicense(String deviceId) {
        try {
            // Retrieve the existing license or create a new one
            Optional<LicenseEntity> existingLicenseOpt = licenseRepository.findByDeviceId(deviceId);
            LicenseEntity license;
            if (existingLicenseOpt.isPresent()) {
                license = existingLicenseOpt.get();
            } else {
                license = new LicenseEntity();
                license.setDeviceId(deviceId);
            }

            // Fetch the JSON response from the "license" endpoint
            JSONObject licenseListNode = deviceGetCall.invokeREST(deviceId, "license");

            if (licenseListNode != null) {
                license.setList(licenseListNode.toMap());
            } else {
                LOGGER.warn("No JSON license data returned for deviceId: " + deviceId);
            }

            // Fetch the raw text response from the "license_raw_txt" endpoint
            String licenseRawText = deviceGetCall.invokeRESTRaw(deviceId, "license_raw_txt");

            //LOGGER.info("Fetched raw license text: " + licenseRawText);

            if (licenseRawText != null && !licenseRawText.isEmpty()) {
                // Parse the raw text into a map
                Map<String, String> parsedLicense = parseLicenseRawText(licenseRawText);
                LOGGER.info("Parsed license raw text: " + parsedLicense);

                // Set the parsed raw text data
                license.setRawLicense(parsedLicense);
            } else {
                LOGGER.warn("No raw license text found for deviceId: " + deviceId);
            }

            // Save the updated license entity
            licenseRepository.save(license);
            System.out.println("License Data saved successfully");
//            LOGGER.info("License entity updated and saved for deviceId: " + deviceId);

        } catch (Exception e) {
            LOGGER.error("Error updating license for deviceId: " + deviceId + ", " + e.getMessage(), e);
        }
    }

    // Helper method to parse the raw license text
    private Map<String, String> parseLicenseRawText(String rawText) {
        Map<String, String> licenseMap = new HashMap<>();

        if (rawText != null && !rawText.isEmpty()) {
            // Split the text by lines
            String[] lines = rawText.split("\n");

            // Iterate over each line and split into key-value pairs by '='
            for (String line : lines) {
                if (line.contains("=")) {
                    String[] keyValue = line.split("=", 2); // Split by the first '='
                    if (keyValue.length == 2) {
                        licenseMap.put(keyValue[0].trim(), keyValue[1].trim());
                    }
                }
            }
        } else {
            LOGGER.warn("Empty or null raw license text passed to parseLicenseRawText.");
        }

        return licenseMap;
    }

//    @Async
//    public void updateSystem(String deviceId) {
//        try {
//            // Step 1: Fetch and store additional system info first
//            fetchAndStoreAdditionalSystemInfo(deviceId);
//
//            // Step 2: Fetch and process the system/config tar file at the end
//            fetchAndProcessSystemConfig(deviceId);
//
//        } catch (Exception e) {
//            LOGGER.error("Error updating system configuration for device: " + deviceId, e);
//        }
//    }
//
//    private void fetchAndStoreAdditionalSystemInfo(String deviceId) {
//        try {
//            Optional<SystemEntity> existingSystemOpt = systemRepository.findByDeviceId(deviceId);
//            SystemEntity system = existingSystemOpt.orElseGet(() -> {
//                SystemEntity newSystem = new SystemEntity();
//                newSystem.setDeviceId(deviceId);
//                return newSystem;
//            });
//
//            JSONObject systemInfoNode = deviceGetCall.invokeREST(deviceId, "system/info");
//            system.setInfo(systemInfoNode.toMap());
//
//            JSONObject systemSlotNode = deviceGetCall.invokeREST(deviceId, "system/slot");
//            system.setSlot(systemSlotNode.toMap());
//
//            JSONObject systemSystemstatusNode = deviceGetCall.invokeREST(deviceId, "system/status");
//            system.setSystemstatus(systemSystemstatusNode.toMap());
//            updateSystemStat(deviceId, systemSystemstatusNode.toMap());
//
//            JSONObject systemSfcfgNode = deviceGetCall.invokeREST(deviceId, "system/sfcfg");
//            system.setSfcfg(systemSfcfgNode.toMap());
//
//            JSONObject systemSfrestmemNode = deviceGetCall.invokeREST(deviceId, "system/sfrestmem");
//            system.setSfrestmem(systemSfrestmemNode.toMap());
//
//            JSONObject systemSysmodeNode = deviceGetCall.invokeREST(deviceId, "system/sysmode");
//            system.setSysmode(systemSysmodeNode.toMap());
//
//            JSONObject systemConfigStatusNode = deviceGetCall.invokeREST(deviceId, "system/config/status");
//            system.setSystemConfigStatus(systemConfigStatusNode.toMap());
//
//            JSONObject systemFusionNosNode = deviceGetCall.invokeREST(deviceId, "system/fusionnos");
//            system.setFusionNos(systemFusionNosNode.toMap());
//
//            systemRepository.save(system);
//            System.out.println("======= Saved =======");
//
//        } catch (Exception e) {
//            LOGGER.error("Error while fetching and storing additional system information for device: " + deviceId, e);
//        }
//    }
//
//    private void fetchAndProcessSystemConfig(String deviceId) throws IOException {
//        // Fetch the tar file from system/config API as byte array
//        byte[] tarFileBytes = deviceGetCall.invokeRESTByte(deviceId, "system/config");
//        System.out.println("Fetching data from https://" + deviceId + ":2020/rest/v1/system/config");
//
//        if (tarFileBytes == null || tarFileBytes.length == 0) {
//            throw new RuntimeException("Failed to fetch the system config tar file.");
//        }
//
//        // Save the tar file temporarily to a local path
//        Path tempTarFilePath = Files.createTempFile("system_config_", ".tar.gz");
//        Files.write(tempTarFilePath, tarFileBytes);
//
//        // Extract and categorize the content of the tar file
//        Map<String, Map<String, String>> parsedFilesContent = extractTarFile(tempTarFilePath.toFile());
//
//        // Remove temporary tar file after processing
//        Files.deleteIfExists(tempTarFilePath);
//
//        // Store the parsed data into the database
//        storeParsedConfigData(deviceId, parsedFilesContent);
//    }
//
//
//        // Method to extract the contents of a tar file and categorize them dynamically
//    private Map<String, Map<String, String>> extractTarFile(File tarFile) throws IOException {
//        Map<String, Map<String, String>> categorizedData = new HashMap<>();
//
//        try (FileInputStream fis = new FileInputStream(tarFile);
//             BufferedInputStream bis = new BufferedInputStream(fis);
//             GzipCompressorInputStream gis = new GzipCompressorInputStream(bis);
//             TarArchiveInputStream tis = new TarArchiveInputStream(gis)) {
//
//            TarArchiveEntry entry;
//            while ((entry = tis.getNextTarEntry()) != null) {
//                if (entry.isDirectory()) continue; // Skip directories
//
//                // Read file content
//                ByteArrayOutputStream baos = new ByteArrayOutputStream();
//                byte[] buffer = new byte[4096];
//                int len;
//                while ((len = tis.read(buffer)) != -1) {
//                    baos.write(buffer, 0, len);
//                }
//                String content = baos.toString("UTF-8");
//
//                // Determine the category dynamically based on the file's path
//                String category = getCategoryFromPath(entry.getName());
//                categorizedData
//                        .computeIfAbsent(category, k -> new HashMap<>())
//                        .put(entry.getName(), content);
//            }
//        }
//
//        return categorizedData;
//    }
//
//    // Helper method to determine the category based on file path or name
//    private String getCategoryFromPath(String filePath) {
//        String[] pathParts = filePath.split("/");
//        if (pathParts.length > 2) {
//            return pathParts[1];
//        }
//        return "unknown";
//    }
//
//    private void storeParsedConfigData(String deviceId, Map<String, Map<String, String>> parsedData) {
//        Optional<SystemEntity> existingSysOpt = systemRepository.findByDeviceId(deviceId);
//        SystemEntity systems;
//        if (existingSysOpt.isPresent()) {
//            systems = existingSysOpt.get();
//        } else {
//            systems = new SystemEntity();
//            systems.setDeviceId(deviceId);
//        }
//
//        // Store the parsed data under the 'sys_conf' field
//        Map<String, Object> sysConfMap = new HashMap<>();
//        sysConfMap.put("sys_conf", parsedData);
//        systems.setConfig(sysConfMap);
//
//        // Save the data to the database
//        systemRepository.save(systems);
//        System.out.println("======= Saved tar =======");
//    }


        @Async
    public void updateSystem(String deviceId) {
        try {
                Optional<SystemEntity> existingSystemOpt = systemRepository.findByDeviceId(deviceId);
                SystemEntity system;
                if (existingSystemOpt.isPresent()) {
                    system = existingSystemOpt.get();
                } else {
                    system = new SystemEntity();
                    system.setDeviceId(deviceId);
                }

                // Fetch additional system info and store it in the system entity
                JSONObject systemInfoNode = deviceGetCall.invokeREST(deviceId, "system/info");
                system.setInfo(systemInfoNode.toMap());
                systemRepository.save(system);
                System.out.println("System Info Data saved successfully");

                JSONObject systemSlotNode = deviceGetCall.invokeREST(deviceId, "system/slot");
                system.setSlot(systemSlotNode.toMap());
                JSONObject systemSystemstatusNode = deviceGetCall.invokeREST(deviceId, "system/status");
                system.setSystemstatus(systemSystemstatusNode.toMap());
                updateSystemStat(deviceId, systemSystemstatusNode.toMap());
                JSONObject systemSfcfgNode = deviceGetCall.invokeREST(deviceId, "system/sfcfg");
                system.setSfcfg(systemSfcfgNode.toMap());
                JSONObject systemSfrestmemNode = deviceGetCall.invokeREST(deviceId, "system/sfrestmem");
                system.setSfrestmem(systemSfrestmemNode.toMap());
                JSONObject systemSysmodeNode = deviceGetCall.invokeREST(deviceId, "system/sysmode");
                system.setSysmode(systemSysmodeNode.toMap());
                JSONObject systemConfigStatusNode = deviceGetCall.invokeREST(deviceId, "system/config/status");
                system.setSystemConfigStatus(systemConfigStatusNode.toMap());
                JSONObject systemFusionNosNode = deviceGetCall.invokeREST(deviceId, "system/fusionnos");
                system.setFusionNos(systemFusionNosNode.toMap());
                JSONObject systemSyncDropNode = deviceGetCall.invokeREST(deviceId, "system/sync_drop");
                system.setSyncdrop(systemSyncDropNode.toMap());

                // Save the updated system info to the database
                systemRepository.save(system);
                System.out.println("System Other Data saved successfully");

        } catch (Exception e) {
                LOGGER.error("Error while fetching and storing additional system information for device: " + deviceId, e);
        }

        try {
            // Fetch the tar file from system/config API as byte array
            byte[] tarFileBytes = deviceGetCall.invokeRESTByte(deviceId, "system/config");
            System.out.println("fetching data from https://" + deviceId +":2020/rest/v1/system/config");
            if (tarFileBytes == null || tarFileBytes.length == 0) {
                throw new RuntimeException("Failed to fetch the system config tar file.");
            }

            // Save the tar file temporarily to a local path
            Path tempTarFilePath = Files.createTempFile("system_config_", ".tar.gz");
            Files.write(tempTarFilePath, tarFileBytes);

            // Extract and categorize the content of the tar file
            Map<String, Map<String, String>> parsedFilesContent = extractTarFile(tempTarFilePath.toFile());

            // Remove temporary tar file after processing
            Files.deleteIfExists(tempTarFilePath);

            // Store the parsed data into the database
            storeParsedConfigData(deviceId, parsedFilesContent);

        } catch (Exception e) {
            LOGGER.error("Error updating system configuration for device: " + deviceId, e);
        }
    }

    // Method to extract the contents of a tar file and categorize them dynamically
    private Map<String, Map<String, String>> extractTarFile(File tarFile) throws IOException {
        Map<String, Map<String, String>> categorizedData = new HashMap<>();

        try (FileInputStream fis = new FileInputStream(tarFile);
             BufferedInputStream bis = new BufferedInputStream(fis);
             GzipCompressorInputStream gis = new GzipCompressorInputStream(bis);
             TarArchiveInputStream tis = new TarArchiveInputStream(gis)) {

            TarArchiveEntry entry;
            while ((entry = tis.getNextTarEntry()) != null) {
                if (entry.isDirectory()) continue; // Skip directories

                // Read file content
                ByteArrayOutputStream baos = new ByteArrayOutputStream();
                byte[] buffer = new byte[4096];
                int len;
                while ((len = tis.read(buffer)) != -1) {
                    baos.write(buffer, 0, len);
                }
                String content = baos.toString("UTF-8");

                // Determine the category dynamically based on the file's path
                String category = getCategoryFromPath(entry.getName());
                categorizedData
                        .computeIfAbsent(category, k -> new HashMap<>())
                        .put(entry.getName(), content);
            }
        }

        return categorizedData;
    }

    // Helper method to determine the category based on file path or name
    private String getCategoryFromPath(String filePath) {
        String[] pathParts = filePath.split("/");
        if (pathParts.length > 2) {
            return pathParts[1];
        }
        return "unknown";
    }

    // Method to save parsed config data into ArangoDB with dynamic sys_conf categorization
    private void storeParsedConfigData(String deviceId, Map<String, Map<String, String>> parsedData) {
        Optional<SystemEntity> existingSysOpt = systemRepository.findByDeviceId(deviceId);
        SystemEntity systems;
        if (existingSysOpt.isPresent()) {
            systems = existingSysOpt.get();
        } else {
            systems = new SystemEntity();
            systems.setDeviceId(deviceId);
        }

        // Store the parsed data under the 'sys_conf' field
        Map<String, Object> sysConfMap = new HashMap<>();
        sysConfMap.put("sys_conf", parsedData);
        systems.setConfig(sysConfMap);

        // Save the data to the database
        System.out.println("System Config Data saved successfully");
        systemRepository.save(systems);
    }

    public void updateSystemStat(String deviceId, Map<String, Object> systemStats) {

        SystemStatisticsEntity stat = new SystemStatisticsEntity();
        Instant now = Instant.now(); // Get the current timestamp

        stat.setDeviceId(deviceId);
        stat.setSystems(systemStats);
        stat.setTimestamp(now);

        systemStatisticsRepository.save(stat);
        systemStatisticsRepository.deleteByTimestampBefore(now.minus(1, ChronoUnit.HOURS)); // Delete older data

    }

    @Async
    public void updateSflow(String deviceId) {
        // Sflow
        try {
            Optional<SflowEntity> existingSflowOpt = sFlowRepository.findByDeviceId(deviceId);
            SflowEntity sflow;
            if (existingSflowOpt.isPresent()) {
                sflow = existingSflowOpt.get();
            } else {
                sflow = new SflowEntity();
                sflow.setDeviceId(deviceId);
            }

            JSONObject sflowStatNode = deviceGetCall.invokeREST(deviceId, "sflow/stat");
            sflow.setStat(sflowStatNode.toMap());
            sFlowRepository.save(sflow);
            System.out.println("Sflow Stat Data saved successfully");

            sflow = existingSflowOpt.get();
            JSONObject sflowConfigObj = deviceGetCall.invokeREST(deviceId, "sflow/config");
            JSONObject sflowConfigNode = sflowConfigObj;

            String substring = "/sflow/config/";
            List<String> extractedValues = new ArrayList<>();

            for (String key : sflowConfigObj.keySet()) {
                if (sflowConfigObj.get(key) instanceof String) {
                    String value = sflowConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject sflowConfigIntf = deviceGetCall.invokeREST(deviceId, "sflow/config/" + extractedValue);
                        merge(sflowConfigNode, sflowConfigIntf);
                    }
                }
            }
            sflow.setConfig(sflowConfigNode.toMap());

            sFlowRepository.save(sflow);
            System.out.println("Sflow Config Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateElag(String deviceId) {
        // Elag
        try {
            Optional<ElagEntity> existingElagOpt = elagRepository.findByDeviceId(deviceId);
            ElagEntity elag;
            if (existingElagOpt.isPresent()) {
                elag = existingElagOpt.get();
            } else {
                elag = new ElagEntity();
                elag.setDeviceId(deviceId);
            }

            JSONObject elagStatNode = deviceGetCall.invokeREST(deviceId, "elag/stat");
            elag.setStat(elagStatNode.toMap());
            elagRepository.save(elag);
            System.out.println("Elag Stat saved successfully");

            elag = existingElagOpt.get();
            JSONObject elagConfigObj = deviceGetCall.invokeREST(deviceId, "elag/config");
            JSONObject elagConfigNode = elagConfigObj;

            String substring = "/elag/config/";
            List<String> extractedValues = new ArrayList<>();
            for (String key : elagConfigObj.keySet()) {
                if (elagConfigObj.get(key) instanceof String) {
                    String value = elagConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject elagConfigIntf = deviceGetCall.invokeREST(deviceId, "elag/config/" + extractedValue);
                        merge(elagConfigNode, elagConfigIntf);
                    }
                }
            }
            elag.setConfig(elagConfigNode.toMap());



            elagRepository.save(elag);
            System.out.println("Elag Config Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateTcpipStack(String deviceId) {
        // Tcpipstack
        try {
            Optional<TcpipStackEntity> existingTcpipStackOpt = tcpipStackRepository.findByDeviceId(deviceId);
            TcpipStackEntity tcpipStack;
            if (existingTcpipStackOpt.isPresent()) {
                tcpipStack = existingTcpipStackOpt.get();
            } else {
                tcpipStack = new TcpipStackEntity();
                tcpipStack.setDeviceId(deviceId);
            }

            JSONObject tcpipStackConfigObj = deviceGetCall.invokeREST(deviceId, "tcpip_stack/config");
            JSONObject tcpipStackConfigNode = tcpipStackConfigObj;

            String substring = "/tcpip_stack/config/";
            List<String> extractedValues = new ArrayList<>();

            for (String key : tcpipStackConfigObj.keySet()) {
                if (tcpipStackConfigObj.get(key) instanceof String) {
                    String value = tcpipStackConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject tcpipStackConfigIntf = deviceGetCall.invokeREST(deviceId, "tcpip_stack/config/" + extractedValue);
                        merge(tcpipStackConfigNode, tcpipStackConfigIntf);
                    }
                }
            }
            tcpipStack.setConfig(tcpipStackConfigNode.toMap());

            JSONObject tcpipStackCommonNode = deviceGetCall.invokeREST(deviceId, "tcpip_stack/common");

            tcpipStack.setCommon(tcpipStackCommonNode.toMap());

            JSONObject tcpipStackGlobalcfgNode = deviceGetCall.invokeREST(deviceId, "tcpip_stack/globalcfg");
            tcpipStack.setGlobalcfg(tcpipStackGlobalcfgNode.toMap());
            tcpipStackRepository.save(tcpipStack);
            System.out.println("Tcp Ip Stack Data saved successfully");

        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateIngressGroup(String deviceId) {
        // ingress_group
        try {
            Optional<IngressGroupEntity> existingIngressGroupOpt = ingressGroupRepository.findByDeviceId(deviceId);
            IngressGroupEntity ingressGroup;
            if (existingIngressGroupOpt.isPresent()) {
                ingressGroup = existingIngressGroupOpt.get();
            } else {
                ingressGroup = new IngressGroupEntity();
                ingressGroup.setDeviceId(deviceId);
            }

            JSONObject ingressGroupStatNode = deviceGetCall.invokeREST(deviceId, "ingress_group/stat");

            updateIngressStat(deviceId, ingressGroupStatNode.toMap());

            ingressGroup.setStat(ingressGroupStatNode.toMap());

            JSONObject ingressGroupStatusNode = deviceGetCall.invokeREST(deviceId, "ingress_group/status");

            ingressGroup.setGroupstatus(ingressGroupStatusNode.toMap());

            ingressGroupRepository.save(ingressGroup);
            System.out.println("Ingress Group Stat and Status Data updated successfully");

            ingressGroup = existingIngressGroupOpt.get();
            JSONObject ingressGroupConfigObj = deviceGetCall.invokeREST(deviceId, "ingress_group/config");
            JSONObject ingressGroupConfigNode = ingressGroupConfigObj;

            String substring = "/ingress_group/config/";
            List<String> extractedValues = new ArrayList<>();
            for (String key : ingressGroupConfigObj.keySet()) {
                if (ingressGroupConfigObj.get(key) instanceof String) {
                    String value = ingressGroupConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject ingressGroupConfigIntf = deviceGetCall.invokeREST(deviceId, "ingress_group/config/" + extractedValue);
                        merge(ingressGroupConfigNode, ingressGroupConfigIntf);
                    }
                }
            }
            ingressGroup.setConfig(ingressGroupConfigNode.toMap());

            ingressGroupRepository.save(ingressGroup);
            System.out.println("Ingress Group Config Data saved successfully");


        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateInterfaces(String deviceId) {

        // Interfaces
        try {
            Optional<InterfacesEntity> existingInterfacesOpt = interfaceRepository.findByDeviceId(deviceId);
            InterfacesEntity interfaces;
            if (existingInterfacesOpt.isPresent()) {
                interfaces = existingInterfacesOpt.get();
            } else {
                interfaces = new InterfacesEntity();
                interfaces.setDeviceId(deviceId);
            }

            JSONObject interfacesIntfconfigNode = deviceGetCall.invokeREST(deviceId, "interfaces/intf_config");
            interfaces.setIntfconfig(interfacesIntfconfigNode.toMap());

            JSONObject interfacesIntfinfoNode = deviceGetCall.invokeREST(deviceId, "interfaces/intf_info");
            interfaces.setIntfinfo(interfacesIntfinfoNode.toMap());

            interfaceRepository.save(interfaces);
            System.out.println("Interface config and Info Data updated successfully");

            interfaces = existingInterfacesOpt.get();

            /*
            JSONObject interfacesConfigObj = deviceGetCall.invokeREST(deviceId, "interfaces/config");
            JSONObject interfacesConfigNode = interfacesConfigObj;

            String substring = "/interfaces/config/";
            List<String> extractedValues = new ArrayList<>();

            for (String key : interfacesConfigObj.keySet()) {
                if (interfacesConfigObj.get(key) instanceof String) {
                    String value = interfacesConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject interfacesConfigIntf = deviceGetCall.invokeREST(deviceId, "interfaces/config/" + extractedValue);
                        merge(interfacesConfigNode, interfacesConfigIntf);
                    }
                }
            }
            interfaces.setConfig(interfacesConfigNode.toMap());

            JSONObject interfacesStatNode = deviceGetCall.invokeREST(deviceId, "interfaces/stat");
            interfaces.setStat(interfacesStatNode.toMap());
            updateInterfaceStat(deviceId, interfacesStatNode.toMap());

            JSONObject interfacesStatusNode = deviceGetCall.invokeREST(deviceId, "interfaces/status");
            interfaces.setInterfacestatus(interfacesStatusNode.toMap());

             */

            JSONObject interfacesPhystatNode = deviceGetCall.invokeREST(deviceId, "interfaces/phy_stat");
            interfaces.setPhyStat(interfacesPhystatNode.toMap());

            JSONObject phyConfigObj = deviceGetCall.invokeREST(deviceId, "interfaces/phy_config");
            JSONObject phyConfigNode = phyConfigObj;

            String substring = "/interfaces/phy_config/";
            List<String> extractedValues = new ArrayList<>();
            for (String key : phyConfigObj.keySet()) {
                if (phyConfigObj.get(key) instanceof String) {
                    String value = phyConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject phyConfigIntf = deviceGetCall.invokeREST(deviceId, "interfaces/phy_config/" + extractedValue);
                        phyConfigNode.put(extractedValue, phyConfigIntf);
                    }
                }
            }
            interfaces.setPhyConfig(phyConfigNode.toMap());

//            JSONObject pcapConfigObj = deviceGetCall.invokeREST(deviceId, "interfaces/pcap_config");
//            JSONObject pcapConfigNode = new JSONObject(pcapConfigObj.toString());
//
//            String pcap_substring = "/interfaces/pcap_config/";
//            List<String> pcap_extractedValues = new ArrayList<>();
//
//            for (String key_pcap : pcapConfigObj.keySet()) {
//                Object valueObj = pcapConfigObj.get(key_pcap);
//
//                if (valueObj instanceof String) {
//                    String value = (String) valueObj;
//                    int index_pcap = value.indexOf(pcap_substring);
//                    if (index_pcap != -1) {
//                        String pcap_extractedValue = value.substring(index_pcap + pcap_substring.length());
//                        pcap_extractedValues.add(pcap_extractedValue);
//                            JSONObject pcapConfigIntf = deviceGetCall.invokeREST(deviceId, "interfaces/pcap_config/" + pcap_extractedValue);
//                            pcapConfigNode.put(pcap_extractedValue, pcapConfigIntf);
//                    }
//                }
//            }
//            interfaces.setPcapConfig(pcapConfigNode.toMap());

            JSONObject pcapStatusObj = deviceGetCall.invokeREST(deviceId, "interfaces/pcap_status");
            JSONObject pcapStatusNode = new JSONObject(pcapStatusObj.toString());

            String pcapstatus_substring = "/interfaces/pcap_status/";
            List<String> pcapstatus_extractedValues = new ArrayList<>();

            for (String key_pcap : pcapStatusObj.keySet()) {
                Object valueObj = pcapStatusObj.get(key_pcap);

                if (valueObj instanceof String) {
                    String value = (String) valueObj;
                    int index_pcapstatus = value.indexOf(pcapstatus_substring);
                    if (index_pcapstatus != -1) {
                        String pcapstatus_extractedValue = value.substring(index_pcapstatus + pcapstatus_substring.length());
                        pcapstatus_extractedValues.add(pcapstatus_extractedValue);
                        JSONObject pcapConfigIntf = deviceGetCall.invokeREST(deviceId, "interfaces/pcap_status/" + pcapstatus_extractedValue);
                        pcapStatusNode.put(pcapstatus_extractedValue, pcapConfigIntf);
                    }
                }
            }
            interfaces.setPcapStatus(pcapStatusNode.toMap());

            interfaceRepository.save(interfaces);
            System.out.println("Interface pcap status, phy config and stats updated successfully");

        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }



    public void updateIngressStat(String deviceId, Map<String, Object> interfaceStats) {

        InterfaceStatisticsEntity stat = new InterfaceStatisticsEntity();
        Instant now = Instant.now(); // Get the current timestamp

        stat.setDeviceId(deviceId);
        stat.setInterfaces(interfaceStats);
        stat.setTimestamp(now);

        interfaceStatisticsRepository.save(stat);
        System.out.println("Ingress Group Historical data saved successfully");
        interfaceStatisticsRepository.deleteByTimestampBefore(now.minus(1, ChronoUnit.HOURS)); // Delete older data
    }


    // Function to add "/rest/v1/" prefix to link values in the JSON object
    private JSONObject addRestV1Prefix(JSONObject jsonObject) {
        // Iterate over the keys in the JSONObject
        for (String key : jsonObject.keySet()) {
            Object value = jsonObject.get(key);

            // Check if the value is a string that resembles a URL and add "/rest/v1/" if missing
            if (value instanceof String && !((String) value).startsWith("/rest/v1/")) {
                jsonObject.put(key, "/rest/v1" + value);
            }
        }
        return jsonObject;
    }

    @Async
    public void updateSnmp(String deviceId) {
        // snmp
        try {
            Optional<SnmpEntity> existingSnmpOpt = snmpRepository.findByDeviceId(deviceId);
            SnmpEntity snmp;
            if (existingSnmpOpt.isPresent()) {
                snmp = existingSnmpOpt.get();
            } else {
                snmp = new SnmpEntity();
                snmp.setDeviceId(deviceId);
            }

            // Process SNMP Community
            try {
                JSONObject snmpCommunityObj = deviceGetCall.invokeREST(deviceId, "snmp/community");
                if (snmpCommunityObj != null) {
                    JSONObject snmpCommunityNode = addRestV1Prefix(snmpCommunityObj);
                    String communitySubstring = "/snmp/community/";
                    List<String> extractedCommunityValues = new ArrayList<>();

                    for (String key : snmpCommunityObj.keySet()) {
                        if (snmpCommunityObj.get(key) instanceof String) {
                            String value = snmpCommunityObj.getString(key);
                            int index = value.indexOf(communitySubstring);
                            if (index != -1) {
                                String extractedValue = value.substring(index + communitySubstring.length());
                                extractedCommunityValues.add(extractedValue);
                                JSONObject snmpCommunityIntf = deviceGetCall.invokeREST(deviceId, "snmp/community/" + extractedValue);
                                //merge(snmpCommunityNode, snmpCommunityIntf);
                                snmpCommunityNode.put(extractedValue, snmpCommunityIntf);
                            }
                        }
                    }
                    snmp.setCommunity(snmpCommunityNode.toMap());
                } else {
                    LOGGER.warn("SNMP Community data is null for device: " + deviceId);
                    snmp.setCommunity(new HashMap<>());  // Set an empty map or default value if null
                }
            } catch (Exception e) {
                LOGGER.error("Error processing SNMP Community data: " + e.getMessage(), e);
            }


            // Process SNMP Config
            try {
                JSONObject snmpConfigNode = deviceGetCall.invokeREST(deviceId, "snmp/config");
                if (snmpConfigNode != null) {
                    snmp.setConfig(snmpConfigNode.toMap());
                } else {
                    LOGGER.warn("SNMP Config data is null for device: " + deviceId);
                }
            } catch (Exception e) {
                LOGGER.error("Error processing SNMP Config data: " + e.getMessage(), e);
            }

            // Process SNMP Informs
            try {
                JSONObject snmpInformsObj = deviceGetCall.invokeREST(deviceId, "snmp/informs");
                if (snmpInformsObj != null) {
                    JSONObject snmpInformsNode = addRestV1Prefix(snmpInformsObj);
                    String informsSubstring = "/snmp/informs/";
                    List<String> extractedInformsValues = new ArrayList<>();

                    for (String key : snmpInformsObj.keySet()) {
                        if (snmpInformsObj.get(key) instanceof String) {
                            String value_informs = snmpInformsObj.getString(key);
                            int index = value_informs.indexOf(informsSubstring);
                            if (index != -1) {
                                String extractedValue_informs = value_informs.substring(index + informsSubstring.length());
                                extractedInformsValues.add(extractedValue_informs);
                                JSONObject snmpInformsIntf = deviceGetCall.invokeREST(deviceId, "snmp/informs/" + extractedValue_informs);
                                snmpInformsNode.put(extractedValue_informs, snmpInformsIntf);
                            }
                        }
                    }
                    snmp.setInforms(snmpInformsNode.toMap());
                } else {
                    LOGGER.warn("SNMP Informs data is null for device: " + deviceId);
                }
            } catch (Exception e) {
                LOGGER.error("Error processing SNMP Informs data: " + e.getMessage(), e);
            }
//
            // Process SNMP Traps
            try {
                JSONObject snmpTrapsObj = deviceGetCall.invokeREST(deviceId, "snmp/traps");
                if (snmpTrapsObj != null) {
                    JSONObject snmpTrapsNode = addRestV1Prefix(snmpTrapsObj);
                    String trapsSubstring = "/snmp/traps/";
                    List<String> extractedTrapsValues = new ArrayList<>();

                    for (String key : snmpTrapsObj.keySet()) {
                        if (snmpTrapsObj.get(key) instanceof String) {
                            String value_traps = snmpTrapsObj.getString(key);
                            int index = value_traps.indexOf(trapsSubstring);
                            if (index != -1) {
                                String extractedValue_traps = value_traps.substring(index + trapsSubstring.length());
                                extractedTrapsValues.add(extractedValue_traps);
                                JSONObject snmpTrapsIntf = deviceGetCall.invokeREST(deviceId, "snmp/traps/" + extractedValue_traps);
                                snmpTrapsNode.put(extractedValue_traps, snmpTrapsIntf);
                            }
                        }
                    }
                    snmp.setTraps(snmpTrapsNode.toMap());
                } else {
                    LOGGER.warn("SNMP Traps data is null for device: " + deviceId);
                }
            } catch (Exception e) {
                LOGGER.error("Error processing SNMP Traps data: " + e.getMessage(), e);
            }

            // Process SNMP USM User
            try {
                JSONObject snmpUsmuserObj = deviceGetCall.invokeREST(deviceId, "snmp/usm_user");
                if (snmpUsmuserObj != null) {
                    JSONObject snmpUsmuserNode = addRestV1Prefix(snmpUsmuserObj);
                    String usmuserSubstring = "/snmp/usm_user/";
                    List<String> extractedUsmuserValues = new ArrayList<>();

                    for (String key : snmpUsmuserObj.keySet()) {
                        if (snmpUsmuserObj.get(key) instanceof String) {
                            String value_usmuser = snmpUsmuserObj.getString(key);
                            int index = value_usmuser.indexOf(usmuserSubstring);
                            if (index != -1) {
                                String extractedValue_usmuser = value_usmuser.substring(index + usmuserSubstring.length());
                                extractedUsmuserValues.add(extractedValue_usmuser);
                                JSONObject snmpUsmuserIntf = deviceGetCall.invokeREST(deviceId, "snmp/usm_user/" + extractedValue_usmuser);
                                snmpUsmuserNode.put(extractedValue_usmuser, snmpUsmuserIntf);
                            }
                        }
                    }
                    snmp.setUsmuser(snmpUsmuserNode.toMap());
                } else {
                    LOGGER.warn("SNMP USM User data is null for device: " + deviceId);
                }
            } catch (Exception e) {
                LOGGER.error("Error processing SNMP USM User data: " + e.getMessage(), e);
            }

            // Save SNMP data to the repository
            snmpRepository.save(snmp);
            System.out.println("SNMP data saved successfully.");
        } catch (Exception e) {
            LOGGER.error("Error updating SNMP data for device: " + deviceId, e);
        }
    }

    private final Object lock = new Object();

    @Async
    public void updateAcl(String deviceId) {
        synchronized (lock) {
            // acl
            try {
                Optional<AclEntity> existingAclOpt = aclRepository.findByDeviceId(deviceId);
                AclEntity acl;
                if (existingAclOpt.isPresent()) {
                    acl = existingAclOpt.get();
                } else {
                    acl = new AclEntity();
                    acl.setDeviceId(deviceId);
                }


                JSONObject aclSyncNode = deviceGetCall.invokeREST(deviceId, "acl/sync");
                acl.setSync(aclSyncNode.toMap());
                aclRepository.save(acl);
                System.out.println("ACl Sync Data saved successfully");

                acl = existingAclOpt.get();
                JSONObject aclCommonNode = deviceGetCall.invokeREST(deviceId, "acl/common");
                acl.setCommon(aclCommonNode.toMap());

                JSONObject aclRuleGroupObj = deviceGetCall.invokeREST(deviceId, "acl/config");
                Set<String> processedKeys = new HashSet<>();
                Map<String, Map<String, Object>> ruleGroupMap = new HashMap<>();

                for (String groupKey : aclRuleGroupObj.keySet()) {
                    if (processedKeys.contains(groupKey)) {
                        continue; // Skip already processed groups
                    }

                    processedKeys.add(groupKey); // Mark group as processed

                    try {
                        String groupNumber = groupKey.replaceAll("\\D+", "");

                        if (groupNumber.isEmpty()) {
                            continue;
                        }

                        // Construct URLs for fetching group details
                        String aclPriorityUrl = "acl/config?group=" + groupNumber + "&depth=1&keys=priority";
                        String aclMatchUrl = "acl/config?group=" + groupNumber + "&depth=1&keys=match_mode";

                        // Fetch ACL configuration for the specific group
                        JSONObject aclPriorityIntf = deviceGetCall.invokeRESTnew(deviceId, aclPriorityUrl);
                        JSONObject aclMatchIntf = deviceGetCall.invokeRESTnew(deviceId, aclMatchUrl);

                        // Create a map to hold both priority and match_mode under the same group key
                        Map<String, Object> groupData = new HashMap<>();

                        if (aclPriorityIntf != null && !aclPriorityIntf.isEmpty()) {
                            Map<String, Object> priorityMap = aclPriorityIntf.toMap();
                            groupData.put("priority", priorityMap.get(groupKey)); // Extract priority data
                        }

                        if (aclMatchIntf != null && !aclMatchIntf.isEmpty()) {
                            Map<String, Object> matchModeMap = aclMatchIntf.toMap();
                            groupData.put("match_mode", matchModeMap.get(groupKey)); // Extract match_mode data
                        }

                        // Store the group data using the group key
                        ruleGroupMap.put(groupKey, groupData);

                    } catch (Exception e) {
                        LOGGER.error("Error while getting acl/config?group=" + groupKey + " for device: " + deviceId, e);
                    }
                }

                // Set the accumulated rule groups to the ACL entity
                acl.setRuleGroup(ruleGroupMap);
                aclRepository.save(acl);
                System.out.println("Acl Common and Rule Group Data saved successfully");
            } catch (Exception e) {
                LOGGER.error(e.getMessage(), e);
            }
        }
    }

    private final ConcurrentMap<String, Boolean> deviceProcessingMap = new ConcurrentHashMap<>();

    @Async
    public void updateAclConfig(String deviceId) {
        synchronized (lock) {
            if (deviceProcessingMap.putIfAbsent(deviceId, Boolean.TRUE) != null) {
                return; // Exit the method as it's already being processed
            }

            try {
                Optional<AclEntity> existingAclOpt = aclRepository.findByDeviceId(deviceId);
                AclEntity acl = existingAclOpt.orElseGet(() -> {
                    AclEntity newAcl = new AclEntity();
                    newAcl.setDeviceId(deviceId);
                    return newAcl;
                });

            JSONObject aclConfigObj = deviceGetCall.invokeRESTnew(deviceId, "acl/config");
                String substring = "/acl/config/";
                Set<String> processedKeys = new HashSet<>();

                JSONObject groupNodesave = new JSONObject(); // Initialize once here to store all merged data

                for (String key : aclConfigObj.keySet()) {
                    if (processedKeys.contains(key)) {
                        continue;
                    }

                    String value = aclConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        processedKeys.add(key);

                        try {
                            JSONObject aclConfigIntf = deviceGetCall.invokeRESTnew(deviceId, "acl/config/" + key);
                            processAndSaveAclConfig(aclConfigIntf, key, deviceId, acl, groupNodesave);
                        } catch (Exception e) {
                            LOGGER.error("Error processing ACL config for key: " + key, e);
                        }
                    }
                }

            } catch (Exception e) {
                LOGGER.error("Error updating ACL config for device: " + deviceId, e);
            } finally {
                // Remove deviceId from map after processing is complete
                deviceProcessingMap.remove(deviceId);
            }
        }
    }

    private void processAndSaveAclConfig(JSONObject aclConfigIntf, String key, String deviceId, AclEntity acl, JSONObject groupNodesave) {

        JSONObject groupRulesJson = new JSONObject();
        List<JSONObject> trimmedResponsesList = new ArrayList<>();

        for (String groupKey : aclConfigIntf.keySet()) {

            JSONObject groupNode = aclConfigIntf.getJSONObject(groupKey);

            // Store the empty group directly in groupNodesave if no rules are found
            if (groupNode.isEmpty()) {
                LOGGER.info("Empty groupNode for key: " + groupKey + ", storing as empty.");
                groupNodesave.put(groupKey, new JSONObject()); // Store as an empty JSON object
            } else {
                // Process the group if it has rules
                for (String nestedKeygroup : groupNode.keySet()) {
                    String nestedKey = nestedKeygroup;
                    String endpoint = "acl/config/" + key + "/" + nestedKey;
                    JSONObject apiResponse = deviceGetCall.invokeRESTnew(deviceId, endpoint);

                    if (apiResponse == null || apiResponse.isEmpty()) {
                        LOGGER.warn("Received empty response for key: " + nestedKey + " at endpoint: " + endpoint);
                        JSONObject emptyResponse = new JSONObject();
                        emptyResponse.put(nestedKey, JSONObject.NULL); // Store as a null value
                        groupRulesJson.put(nestedKey, emptyResponse);
                    } else {
                        if (apiResponse.has(groupKey)) {
                            JSONObject trimmedResponse = apiResponse.getJSONObject(groupKey);  // Extract the nested content
                            trimmedResponsesList.add(trimmedResponse);
                        }
                    }
                }

                // Create a nested object structure and add it to groupRulesJson
                for (JSONObject trimmedResponse : trimmedResponsesList) {
                    for (String nestedKey : trimmedResponse.keySet()) {
                        groupRulesJson.put(nestedKey, trimmedResponse.get(nestedKey));
                    }
                }
                groupNodesave.put(groupKey, groupRulesJson);
            }

            // Save data in the DB, whether empty or not
            if (!groupNodesave.isEmpty()) {
                ObjectMapper objectMapper = new ObjectMapper();
                Map<String, Object> configMap;

                if (acl.getConfig() != null) {
                    // Convert entity to Map using Jackson
                    configMap = objectMapper.convertValue(acl.getConfig(), Map.class);
                } else {
                    configMap = new HashMap<>();
                }
                JSONObject jsonObject = new JSONObject(configMap);
                mergeAcl(jsonObject, groupNodesave);
                acl.setConfig(jsonObject.toMap());

                try {
                    aclRepository.save(acl);
                    System.out.println("ACL Config saved successfully");
                } catch (Exception e) {
                    LOGGER.error("Error saving AclEntity: ", e);
                }
            }
        }
    }

    private void mergeAcl(JSONObject target, JSONObject source) {
        for (String key : source.keySet()) {
            if (target.has(key) && target.get(key) instanceof JSONObject && source.get(key) instanceof JSONObject) {
                // Merge nested objects
                JSONObject targetNested = target.getJSONObject(key);
                JSONObject sourceNested = source.getJSONObject(key);
                mergeAcl(targetNested, sourceNested); // Recursive call for nested merge
            } else {
                // Directly put if key doesn't exist or is not an object
                target.put(key, source.get(key));
            }
        }
    }

    @Async
    public void updateTcpEncap(String deviceId) {
        // tcp encap
        try {
            Optional<TcpEncapEntity> existingTcpEncapOpt = tcpEncapRepository.findByDeviceId(deviceId);
            TcpEncapEntity tcpEncap;
            if (existingTcpEncapOpt.isPresent()) {
                tcpEncap = existingTcpEncapOpt.get();
            } else {
                tcpEncap = new TcpEncapEntity();
                tcpEncap.setDeviceId(deviceId);
            }

            JSONObject tcpEncapConfigServersNode = deviceGetCall.invokeREST(deviceId, "tcp_encap/config/servers");

            tcpEncap.setConfig_servers(tcpEncapConfigServersNode.toMap());

            JSONObject tcpEncapConfigIntfNode = deviceGetCall.invokeREST(deviceId, "tcp_encap/config/intf");
            tcpEncap.setConfig_intf(tcpEncapConfigIntfNode.toMap());

            JSONObject tcpEncapStatServersNode = deviceGetCall.invokeREST(deviceId, "tcp_encap/stat/servers");
            tcpEncap.setStat_servers(tcpEncapStatServersNode.toMap());

            JSONObject tcpEncapStatIntfNode = deviceGetCall.invokeREST(deviceId, "tcp_encap/stat/intf");
            tcpEncap.setStat_intf(tcpEncapStatIntfNode.toMap());

            JSONObject tcpEncapCommonNode = deviceGetCall.invokeREST(deviceId, "tcp_encap/common");
            tcpEncap.setCommon(tcpEncapCommonNode.toMap());

            tcpEncapRepository.save(tcpEncap);
            System.out.println("Tcp Encap Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateActions(String deviceId) {
        // actions
        try {
            Optional<ActionsEntity> existingActionsOpt = actionsRepository.findByDeviceId(deviceId);
            ActionsEntity actions;
            if (existingActionsOpt.isPresent()) {
                actions = existingActionsOpt.get();
            } else {
                actions = new ActionsEntity();
                actions.setDeviceId(deviceId);
            }

            JSONObject actionsConfigObj = deviceGetCall.invokeREST(deviceId, "actions");
            JSONObject actionsConfigNode = actionsConfigObj;

            String substring = "actions/";
            List<String> extractedValues = new ArrayList<>();
            for (String key : actionsConfigObj.keySet()) {
                if (actionsConfigObj.get(key) instanceof String) {
                    String value = actionsConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject actionsConfigIntf = deviceGetCall.invokeREST(deviceId, "actions/" + extractedValue);
                        merge(actionsConfigNode, actionsConfigIntf);
                    }
                }
            }
            actions.setConfig(actionsConfigNode.toMap());
            // Save the updated entity back to the repository
            actionsRepository.save(actions);
            System.out.println("Actions Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateHwDpdk(String deviceId) {
        // hw dpdk
        try {
            Optional<HwDpdkEntity> existingHwDpdkOpt = hwDpdkRepository.findByDeviceId(deviceId);
            HwDpdkEntity hwDpdk;
            if (existingHwDpdkOpt.isPresent()) {
                hwDpdk = existingHwDpdkOpt.get();
            } else {
                hwDpdk = new HwDpdkEntity();
                hwDpdk.setDeviceId(deviceId);
            }

            JSONObject hwDpdkStatNode = deviceGetCall.invokeREST(deviceId, "hw_dpdk/stat");
            hwDpdk.setStat(hwDpdkStatNode.toMap());

            hwDpdkRepository.save(hwDpdk);
            System.out.println("HwDpDk Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateSyslog(String deviceId) {
        // syslog
        try {
            Optional<SyslogEntity> existingSyslogOpt = syslogRepository.findByDeviceId(deviceId);
            SyslogEntity syslog;
            if (existingSyslogOpt.isPresent()) {
                syslog = existingSyslogOpt.get();
            } else {
                syslog = new SyslogEntity();
                syslog.setDeviceId(deviceId);
            }

            JSONObject syslogConfigNode = deviceGetCall.invokeREST(deviceId, "sfrsyslog/config");
            syslog.setConfig(syslogConfigNode.toMap());

            syslogRepository.save(syslog);
            System.out.println("Syslog Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }


    @Async
    public void updateDns(String deviceId) {
        try {
            Optional<DnsEntity> existingDnsOpt = dnsRepository.findByDeviceId(deviceId);
            DnsEntity dns;
            if (existingDnsOpt.isPresent()) {
                dns = existingDnsOpt.get();
            } else {
                dns = new DnsEntity();
                dns.setDeviceId(deviceId);
            }

            JSONObject dnsConfigAgingtimeNode = deviceGetCall.invokeREST(deviceId, "video_ip_manage/config/aging_time");
            dns.setConfig_agingtime(dnsConfigAgingtimeNode.toMap());

            JSONObject dnsConfigDomainNode = deviceGetCall.invokeREST(deviceId, "video_ip_manage/config/domain");
            dns.setConfig_domain(dnsConfigDomainNode.toMap());

            JSONObject dnsSyncNode = deviceGetCall.invokeREST(deviceId, "video_ip_manage/sync");
            dns.setSync(dnsSyncNode.toMap());

            dnsRepository.save(dns);
            System.out.println("DNS Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateRule2Action(String deviceId) {
        try {
            Optional<Rule2actionEntity> existingRuleOpt = ruleRepository.findByDeviceId(deviceId);
            Rule2actionEntity rule;
            if (existingRuleOpt.isPresent()) {
                rule = existingRuleOpt.get();
            } else {
                rule = new Rule2actionEntity();
                rule.setDeviceId(deviceId);
            }

            JSONObject ruleConfigNode = deviceGetCall.invokeREST(deviceId, "rule2action/config");
            rule.setConfig(ruleConfigNode.toMap());

            ruleRepository.save(rule);
            System.out.println("Rule2Action Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateSfTm(String deviceId) {
        try {
            Optional<SfTmEntity> existingSfTmOpt = sfTmRepository.findByDeviceId(deviceId);
            SfTmEntity sfTm;
            if (existingSfTmOpt.isPresent()) {
                sfTm = existingSfTmOpt.get();
            } else {
                sfTm = new SfTmEntity();
                sfTm.setDeviceId(deviceId);
            }

            JSONObject sfTmCommonNode = deviceGetCall.invokeREST(deviceId, "sf_tm/common");
            sfTm.setCommon(sfTmCommonNode.toMap());

            sfTmRepository.save(sfTm);
            System.out.println("Sftm Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateFlow(String deviceId) {
        // flow
        try {
            Optional<FlowEntity> existingFlowOpt = flowRepository.findByDeviceId(deviceId);
            FlowEntity flow;
            if (existingFlowOpt.isPresent()) {
                flow = existingFlowOpt.get();
            } else {
                flow = new FlowEntity();
                flow.setDeviceId(deviceId);
            }

            JSONObject flowConfigNode = deviceGetCall.invokeREST(deviceId, "flow/config");
            flow.setConfig(flowConfigNode.toMap());

            flowRepository.save(flow);
            System.out.println("Flow Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    private static JSONObject merge(JSONObject mainObject, JSONObject updateObject) {
        for (String key : updateObject.keySet()) {
            mainObject.put(key, updateObject.get(key));
        }
            return mainObject;
        }

    @Async
    public void updateLldp(String deviceId) {
        // lldp
        try {
            Optional<LldpEntity> existingLldpOpt = lldpRepository.findByDeviceId(deviceId);
            LldpEntity lldp;
            if (existingLldpOpt.isPresent()) {
                lldp = existingLldpOpt.get();
            } else {
                lldp = new LldpEntity();
                lldp.setDeviceId(deviceId);
            }

            JSONObject lldpConfigNode = deviceGetCall.invokeREST(deviceId, "lldp/config");
            lldp.setConfig(lldpConfigNode.toMap());

            JSONObject lldpStatNode = deviceGetCall.invokeREST(deviceId, "lldp/stat");
            lldp.setStat(lldpStatNode.toMap());

            lldpRepository.save(lldp);
            System.out.println("Lldp Data saved successfully");
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }
}
