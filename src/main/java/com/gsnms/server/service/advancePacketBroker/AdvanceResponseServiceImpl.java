package com.gsnms.server.service.advancePacketBroker;


import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.PropertyNamingStrategies;
import com.gsnms.server.dto.DeviceIfRequestDTO;
import com.gsnms.server.dto.InterfaceStatisticsDTO;
import com.gsnms.server.dto.advancePacketBroker.APBSearchDTO;
import com.gsnms.server.dto.advanceResponse.GreConfigDTO;
import com.gsnms.server.dto.advanceResponse.IpReassStatDTO;

import com.gsnms.server.dto.advanceResponse.acl.*;

import com.gsnms.server.dto.advanceResponse.actions.ActionsConfigDTO;
import com.gsnms.server.dto.advanceResponse.actions.ActionsConfigListDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsConfigAgeDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsConfigDomainDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsSyncDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagStatDTO;
import com.gsnms.server.dto.advanceResponse.flowRegex.FlowRegexConfigDTO;
import com.gsnms.server.dto.advanceResponse.flowRegex.FlowRegexStatDTO;
import com.gsnms.server.dto.advanceResponse.flows.*;
import com.gsnms.server.dto.advanceResponse.gtpv.Gtpv2ConfigDTO;
import com.gsnms.server.dto.advanceResponse.gtpv.Gtpv2StatDTO;
import com.gsnms.server.dto.advanceResponse.http.HttpConfigDTO;
import com.gsnms.server.dto.advanceResponse.http.HttpStatDTO;
import com.gsnms.server.dto.advanceResponse.hwDpdk.HwDpdkStatDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressStatDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressStatusDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressIngressConfigDTO;
import com.gsnms.server.dto.advanceResponse.interfaces.*;
import com.gsnms.server.dto.advanceResponse.license.LicenseAllDTO;
import com.gsnms.server.dto.advanceResponse.license.LicenseRawTextDTO;
import com.gsnms.server.dto.advanceResponse.lldp.*;
import com.gsnms.server.dto.advanceResponse.memcheck.MemCheckDTO;
import com.gsnms.server.dto.advanceResponse.rule2action.Rule2ActionConfigDTO;
import com.gsnms.server.dto.advanceResponse.sip.SipConfigDTO;
import com.gsnms.server.dto.advanceResponse.sip.SipStatDTO;
import com.gsnms.server.dto.advanceResponse.snmp.*;
import com.gsnms.server.dto.advanceResponse.syslog.SyslogConfigDTO;
import com.gsnms.server.dto.advanceResponse.system.*;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassStatDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.*;
import com.gsnms.server.dto.advanceResponse.tcpip.TcpIpCommonDTO;
import com.gsnms.server.dto.advanceResponse.tcpip.TcpIpConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcpip.TcpIpGlobalCfgDTO;
import com.gsnms.server.dto.advanceResponse.sftm.SftmCommonDTO;
import com.gsnms.server.entity.LldpEntity;
import com.gsnms.server.entity.advance.*;
import com.gsnms.server.repository.advance.*;
import com.gsnms.server.utils.AdvanceCommonUtils;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.lang.reflect.Field;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Service
public class AdvanceResponseServiceImpl implements AdvanceResponseService {
    public static final Logger LOGGER = LoggerFactory.getLogger(AdvanceResponseServiceImpl.class);

    @Autowired
    NetflowRepository netflowRepository;

    @Autowired
    SflowRepository sflowRepository;

    @Autowired
    SystemRepository systemRepository;

    @Autowired
    TcpReassRepository tcpReassRepository;

    @Autowired
    FlowRepository flowRepository;

    @Autowired
    TcpipStackRepository tcpipStackRepository;

    @Autowired
    Gtpv2Repository gtpv2Repository;

    @Autowired
    ElagRepository elagRepository;

    @Autowired
    InterfaceRepository interfaceRepository;

    @Autowired
    FlowRegexRepository flowRegexRepository;

    @Autowired
    HttpRepository httpRepository;

    @Autowired
    HwDpdkRepository hwDpdkRepository;

    @Autowired
    SysDebugRepository sysDebugRepository;

    @Autowired
    SipRepository sipRepository;

    @Autowired
    IpReassRepository ipReassRepository;

    @Autowired
    GreRepository greRepository;

    @Autowired
    LicenseRepository licenseRepository;

    @Autowired
    AclRepository aclRepository;

    @Autowired
    AclConfigRepository aclConfigRepository;

    @Autowired
    SnmpRepository snmpRepository;

    @Autowired
    TcpEncapRepository tcpEncapRepository;

    @Autowired
    DnsRepository dnsRepository;

    @Autowired
    ActionsRepository actionsRepository;

    @Autowired
    RuleToActionRepository ruleToActionRepository;

    @Autowired
    IngressRepository ingressRepository;

    @Autowired
    SftmRepository sftmRepository;

    @Autowired
    SfrsyslogRepository sfrsyslogRepository;

    @Autowired
    InterfaceStatsRepository interfaceStatsRepository;

    @Autowired
    SystemStatsRepository systemStatsRepository;

    @Autowired
    AdvLldpRepository lldpRepository;

    @Autowired
    AdvanceCommonUtils advanceCommonUtils;

    @Autowired
    private AdvanceDeviceRepository advanceDeviceRepository;

    @Override
    public ResponseEntity<Object> getNetflowConfig(String deviceId) {
        try {
            NetflowEntity netflowEntity = netflowRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) netflowEntity.getConfig();
            NetflowConfigDTO netflowConfigDTO = new NetflowConfigDTO(mapDataObj);
            return ResponseEntity.ok(netflowConfigDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Netflow Config to JSON", e);
        }
        return null;
    }

    @Override
    public ResponseEntity<Object> getNetflowStat(String deviceId) {
        try {
            NetflowEntity netflowEntity = netflowRepository.findByDeviceId(deviceId).get();
            Map<String, Object> netflowMap = (Map<String, Object>) netflowEntity.getStat();
            NetflowStatDTO netflowDTO = new NetflowStatDTO(netflowMap);
            return ResponseEntity.ok(netflowDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Netflow Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage()); // Return error response
        }
    }

    @Override
    public ResponseEntity<Object> getSflowConfig(String deviceId) {
        try {
            SflowEntity sflowEntity = sflowRepository.findByDeviceId(deviceId).get();
            Map<String, Object> sflowMap = (Map<String, Object>) sflowEntity.getConfig();
            SflowConfigDTO sflowConfigDTO = new SflowConfigDTO(sflowMap);
            return ResponseEntity.ok(sflowConfigDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Sflow Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSflowStat(String deviceId) {
        try {
            SflowEntity sflowEntity = sflowRepository.findByDeviceId(deviceId).get();
            Map<String, Object> sflowMap = (Map<String, Object>) sflowEntity.getStat();
            SflowStatDTO sflowConfigDTO = new SflowStatDTO(sflowMap);
            return ResponseEntity.ok(sflowConfigDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Sflow Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemInfo(String deviceId) {
        try {
            SystemEntity systemEntity = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> systemMap = (Map<String, Object>) systemEntity.getInfo();
            SystemInfoDTO systemInfoDTO = new SystemInfoDTO(systemMap);
            return ResponseEntity.ok(systemInfoDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting System Info to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemFusionnos(String deviceId) {
        try {
            SystemEntity system = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getFusionNos();
            SystemFusionNosDTO systemDTO = new SystemFusionNosDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemStatus(String deviceId) {
        try {
            SystemEntity systemEntity = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> systemMap = (Map<String, Object>) systemEntity.getSystemstatus();
            SystemStatusDTO systemInfoDTO = new SystemStatusDTO(systemMap);
            return ResponseEntity.ok(systemInfoDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting System Status to JSON", e);
//            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());

        }
        return null;
    }

    @Override
    public ResponseEntity<Object> getSystemStatusWithFilter(DeviceIfRequestDTO deviceIfRequestDTO) {
        try {
            Iterable<SystemStatEntity> systemStatisticsEntityIterable;
            List<SystemStatusDTO> systemStatDTOList = new ArrayList<>();
            Instant instant = Instant.now();

            // Fetch data based on filter
            if (deviceIfRequestDTO.getFilterBy() != null) {
                systemStatisticsEntityIterable = systemStatsRepository.findByDeviceIdAndTimestampBetween(
                        deviceIfRequestDTO.getDeviceId(), instant, instant.minus(deviceIfRequestDTO.getFilterBy(), ChronoUnit.MINUTES));
            } else {
                systemStatisticsEntityIterable = systemStatsRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId());
            }

            for (SystemStatEntity entity : systemStatisticsEntityIterable) {
                Map<String, Object> dynamicMap = (Map<String, Object>) entity.getSystems();
                systemStatDTOList.add(new SystemStatusDTO(dynamicMap, entity.getTimestamp()));
            }
            return ResponseEntity.ok(systemStatDTOList);
        } catch (Exception e) {
            LOGGER.error("Error converting System Stat(Historical) to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getInterfaceConfig(String deviceId) {
        try {
            InterfaceEntity interfaceEntity = interfaceRepository.findByDeviceId(deviceId).get();
            Map<String, Object> dynamicMap = (Map<String, Object>) interfaceEntity.getConfig();
            InterfaceConfigDTO interfaceConfigDTO = new InterfaceConfigDTO(dynamicMap);
            return ResponseEntity.ok(interfaceConfigDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Interface Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }


    @Override
    public ResponseEntity<Object> getInterfaceintfConfig(String deviceId, String id) {
        try {
            JSONObject jsonObject = advanceCommonUtils.invokeREST(deviceId, "interfaces/intf_config/" + id);
            JSONObject jsonObject_phy = advanceCommonUtils.invokeREST(deviceId, "interfaces/phy_config/" + id);

            // Check if JSON objects are not null before processing
            if (jsonObject == null || jsonObject_phy == null) {
                LOGGER.error("Failed to retrieve interface configuration for device: " + deviceId + " and Interface ID: " + id);
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Interface configuration not found for device " + deviceId);
            }

            // Convert JSONObject to Map<String, Object>
            Map<String, Object> configMap = new HashMap<>();
            try {
                configMap.putAll(jsonObject.toMap());
                configMap.putAll(jsonObject_phy.toMap());
            } catch (Exception e) {
                LOGGER.error("Error converting JSONObject to Map for device: " + deviceId + " and Interface ID: " + id, e);
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
            }

            // Pass the combined map into the DTO constructor
            InterfaceIntfConfigListDTO interfacecfgDTO = new InterfaceIntfConfigListDTO(configMap);
            return ResponseEntity.ok(interfacecfgDTO);
        } catch (Exception e) {
            LOGGER.error("Error while fetching Interface config : " + id + "for device: " + deviceId, e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getInterfaceintfInfo(String deviceId) {
        try {
            InterfaceEntity interfaceEntity = interfaceRepository.findByDeviceId(deviceId).get();
            Map<String, Object> dynamicMap = (Map<String, Object>) interfaceEntity.getIntfinfo();

            InterfaceIntfInfoDTO interfaceConfigDTO = new InterfaceIntfInfoDTO(dynamicMap);
            return ResponseEntity.ok(interfaceConfigDTO);

        } catch (Exception e) {
            LOGGER.error("Error converting interface inftconfig to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getInterfaceStat(String deviceId) {
        try {
            InterfaceEntity interfaceEntity = interfaceRepository.findByDeviceId(deviceId).get();
            Map<String, Object> dynamicMap = (Map<String, Object>) interfaceEntity.getStat();

            InterfaceStatDTO interfaceDTO = new InterfaceStatDTO(dynamicMap);
            return ResponseEntity.ok(interfaceDTO);

        } catch (Exception e) {
            LOGGER.error("Error converting Interface Stats to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getInterfacePhyStat(String deviceId) {
        try {
            InterfaceEntity interfaceEntity = interfaceRepository.findByDeviceId(deviceId).get();
            Map<String, Object> dynamicMap = (Map<String, Object>) interfaceEntity.getPhyStat();

            InterfacePhyStatDTO interfaceDTO = new InterfacePhyStatDTO(dynamicMap);
            return ResponseEntity.ok(interfaceDTO);

        } catch (Exception e) {
            LOGGER.error("Error converting InterfacePhyStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getInterfaceStatisticsWithFilter(DeviceIfRequestDTO deviceIfRequestDTO) {
        try {
            Iterable<InterfaceStatisticsEntity> interfaceStatisticsEntityIterable;
            List<InterfacePhyStatDTO> interfaceStatDTOList = new ArrayList<>();
            Instant instant = Instant.now();

            // Fetch data based on filter
            if (deviceIfRequestDTO.getFilterBy() != null) {
                interfaceStatisticsEntityIterable = interfaceStatsRepository.findByDeviceIdAndTimestampBetween(
                        deviceIfRequestDTO.getDeviceId(), instant, instant.minus(deviceIfRequestDTO.getFilterBy(), ChronoUnit.MINUTES));
            } else {
                interfaceStatisticsEntityIterable = interfaceStatsRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId());
            }

            for (InterfaceStatisticsEntity entity : interfaceStatisticsEntityIterable) {
                Map<String, Object> dynamicMap = (Map<String, Object>) entity.getInterfaces();
                interfaceStatDTOList.add(new InterfacePhyStatDTO(dynamicMap, entity.getTimestamp(), deviceIfRequestDTO.getName()));
            }

            return ResponseEntity.ok(interfaceStatDTOList);

        } catch (Exception e) {
            LOGGER.error("Error converting Interface Stat(Historical) to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getInterfaceStatus(String deviceId) {
        try {
            InterfaceEntity interfaceEntity = interfaceRepository.findByDeviceId(deviceId).get();
            Map<String, Object> dynamicMap = (Map<String, Object>) interfaceEntity.getInterfacestatus();
            InterfaceStatusDTO interfaceDTO = new InterfaceStatusDTO(dynamicMap);
            return ResponseEntity.ok(interfaceDTO);

        } catch (Exception e) {
            LOGGER.error("Error converting Interface Status to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    /*
        @Override
        public ResponseEntity<Object> getInterfacePhysicalInfo(String deviceId) {
            try {
                InterfaceEntity interfaceEntity = interfaceRepository.findByDeviceId(deviceId).get();
                Map<String, Object> dynamicMap = (Map<String, Object>) interfaceEntity.getPhyinfo();
    //            System.out.println("==================sflowMAP========= " + sflowMap);
                InterfacePhyInfoDTO interfaceDTO = new InterfacePhyInfoDTO(dynamicMap);
                return ResponseEntity.ok(interfaceDTO);
    //            System.out.println("==================sflowMAP========= " + sflowMap);

            } catch (Exception e) {
                LOGGER.error("Error converting InterfacePhysicalInfo to JSON", e);
                return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
            }
        }
    */
    @Override
    public ResponseEntity<Object> getSystemFrestMem(String deviceId) {
        try {
            SystemEntity system = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getSfrestmem();
            SystemSfrestMemDTO systemDTO = new SystemSfrestMemDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting SystemFrestMem to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemMode(String deviceId) {
        try {
            SystemEntity system = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getSysmode();
            SystemModeDTO systemDTO = new SystemModeDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting SystemMode to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemSlot(String deviceId) {
        try {
            SystemEntity system = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getSlot();
            SystemSlotDTO systemDTO = new SystemSlotDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting SystemSlot to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemSfcfg(String deviceId) {
        try {
            SystemEntity system = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getSfcfg();
            SystemSfcfgDTO systemDTO = new SystemSfcfgDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting System Sfcfg to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getTcpReassConfig(String deviceId) {
        try {
            TcpReassEntity tcpReassEntity = tcpReassRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) tcpReassEntity.getConfig();
            TcpReassConfigDTO systemDTO = new TcpReassConfigDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting TcpReass Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getTcpReassStat(String deviceId) {
        try {
            TcpReassEntity tcpReassEntity = tcpReassRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) tcpReassEntity.getStat();
            TcpReassStatDTO systemDTO = new TcpReassStatDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting TcpReass Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getFlowConfig(String deviceId) {
        try {
            FlowEntity flowEntity = flowRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) flowEntity.getConfig();
            FlowConfigDTO systemDTO = new FlowConfigDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Flow Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getTcpIpConfig(String deviceId) {
        try {
            TcpipStackEntity entity = tcpipStackRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig();
            TcpIpConfigDTO systemDTO = new TcpIpConfigDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting TcpIp Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getTcpIpCommon(String deviceId) {
        try {
            TcpipStackEntity entity = tcpipStackRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getCommon();
            TcpIpCommonDTO systemDTO = new TcpIpCommonDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting TcpIp Common to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getTcpIpGlobalCfg(String deviceId) {
        try {
            TcpipStackEntity entity = tcpipStackRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getGlobalcfg();
            TcpIpGlobalCfgDTO systemDTO = new TcpIpGlobalCfgDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting TcpIp GlobalCfg to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getGtpvConfig(String deviceId) {
        try {
            Gtpv2Entity entity = gtpv2Repository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig();
            Gtpv2ConfigDTO systemDTO = new Gtpv2ConfigDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Gtpv Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getGtpvStat(String deviceId) {
        try {
            Gtpv2Entity entity = gtpv2Repository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getStat();
            Gtpv2StatDTO systemDTO = new Gtpv2StatDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Gtpv Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getElagConfig(String deviceId) {
        try {
            ElagEntity entity = elagRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig();
            ElagConfigDTO systemDTO = new ElagConfigDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Elag Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getElagStat(String deviceId) {
        try {
            ElagEntity entity = elagRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getStat();
            ElagStatDTO systemDTO = new ElagStatDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Elag Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getFlowRegexConfig(String deviceId) {
        try {
            FlowRegexEntity entity = flowRegexRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig();
            FlowRegexConfigDTO systemDTO = new FlowRegexConfigDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting FlowRegex Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getFlowRegexStat(String deviceId) {
        try {
            FlowRegexEntity entity = flowRegexRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getStat();
            FlowRegexStatDTO systemDTO = new FlowRegexStatDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting FlowRegex Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getHttpConfig(String deviceId) {
        try {
            AdvanceHttpEntity entity = httpRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig();
            HttpConfigDTO systemDTO = new HttpConfigDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Http Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getHttpStat(String deviceId) {
        try {
            AdvanceHttpEntity entity = httpRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getStat();
            HttpStatDTO systemDTO = new HttpStatDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Http Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getHwdpdkStat(String deviceId) {
        try {
            HwDpdkEntity entity = hwDpdkRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getStat();
            HwDpdkStatDTO systemDTO = new HwDpdkStatDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Hwdpdk Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemDebug(String deviceId) {
        try {
            SysDebugEntity entity = sysDebugRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getMemcheck();
            MemCheckDTO memCheckDTO = new MemCheckDTO(mapDataObj);
            return ResponseEntity.ok(memCheckDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting System Debug to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSipConfig(String deviceId) {
        try {
            SipEntity entity = sipRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig();
            SipConfigDTO systemDTO = new SipConfigDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Sip Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSipStat(String deviceId) {
        try {
            SipEntity entity = sipRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getStat();
            SipStatDTO systemDTO = new SipStatDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Sip Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getIpReassStat(String deviceId) {
        try {
            IpReassEntity entity = ipReassRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getStat();
            IpReassStatDTO systemDTO = new IpReassStatDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting IpReass Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getGreConfig(String deviceId) {
        try {
            GreEntity entity = greRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig();
            GreConfigDTO systemDTO = new GreConfigDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Gre Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getAllLicense(String deviceId) {
        try {
//            String methodName = "getList";
//            LicenseEntity entity = new LicenseEntity();
//            SystemSfcfgDTO systemDTO = new SystemSfcfgDTO();
//            getFunction(entity,deviceId,methodName,systemDTO );
            LicenseEntity entity = licenseRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getList();
            LicenseAllDTO systemDTO = new LicenseAllDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting License to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }


    @Override
    public ResponseEntity<Object> getAclConfig(String deviceId) {
        try {
            AclEntity entity = aclRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig();
            AclConfigDTO aclDTO = new AclConfigDTO(mapDataObj);
            return ResponseEntity.ok(aclDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Acl Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getAclStat(String deviceId) {
        try {
            AclEntity entity = aclRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getStat();
            SystemSfcfgDTO systemDTO = new SystemSfcfgDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Acl Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getAclCommon(String deviceId) {
        try {
            AclEntity entity = aclRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getCommon();
            SystemSfcfgDTO systemDTO = new SystemSfcfgDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Acl Common to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getAclRuntime(String deviceId) { //need to check this
        try {
            AclEntity entity = aclRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getStat();
            SystemSfcfgDTO systemDTO = new SystemSfcfgDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Acl Runtime to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getAclSync(String deviceId) {
        try {
            AclEntity entity = aclRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getSync();
            AclSyncDTO systemDTO = new AclSyncDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting AclSync to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSnmpConfig(String deviceId) {
        try {
            SnmpEntity entity = snmpRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig();
            SnmpConfigDTO systemDTO = new SnmpConfigDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Snmp Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSnmpCommunity(String deviceId) {
        try {
            SnmpEntity entity = snmpRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getCommunity();
            SnmpCommunityDTO systemDTO = new SnmpCommunityDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Snmp Community to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSnmpInform(String deviceId) {
        try {
            SnmpEntity entity = snmpRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getInforms();
            SnmpInformDTO systemDTO = new SnmpInformDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Snmp Inform to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSnmpTrap(String deviceId) {
        try {
            SnmpEntity entity = snmpRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getTraps();
            SnmpTrapsDTO systemDTO = new SnmpTrapsDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Snmp Trap to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSnmpUsm(String deviceId) {
        try {
            SnmpEntity entity = snmpRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getUsmuser();
            SnmpUsmUserDTO systemDTO = new SnmpUsmUserDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Snmp Usm to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getTcpEncapConfigServers(String deviceId) {
        try {
            TcpEncapEntity entity = tcpEncapRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig_servers();
            TcpEncapConfigServerDTO systemDTO = new TcpEncapConfigServerDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting TcpEncap Config Servers to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getTcpEncapConfigIntf(String deviceId) {
        try {
            TcpEncapEntity entity = tcpEncapRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig_intf();
            TcpEncapConfigIntfDTO systemDTO = new TcpEncapConfigIntfDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting TcpEncap Config Intf to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }


    @Override
    public ResponseEntity<Object> getTcpEncapStatServer(String deviceId) {
        try {
            TcpEncapEntity entity = tcpEncapRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getStat_servers();
            TcpEncapStatServersDTO systemDTO = new TcpEncapStatServersDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting TcpEncap Stat Server to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getTcpEncapStatIntf(String deviceId) {
        try {
            TcpEncapEntity entity = tcpEncapRepository.findByDeviceId(deviceId)
                    .orElseThrow(() -> new RuntimeException("Device ID not found"));

            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getStat_intf();

            if (mapDataObj == null) {
                throw new NullPointerException("Stat_intf field is null for deviceId: " + deviceId);
            }

            // Log each key-value type in mapDataObj for debugging
            mapDataObj.forEach((key, value) -> {
                LOGGER.info("Key: " + key + ", Value Type: " + (value != null ? value.getClass().getName() : "null"));
            });

            TcpEncapStatServersDTO systemDTO = new TcpEncapStatServersDTO(mapDataObj);

            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting TcpEncapStatIntf data to JSON for deviceId: " + deviceId, e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getTcpEncapCommon(String deviceId) {
        try {
            TcpEncapEntity entity = tcpEncapRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getCommon();
            TcpEncapCommonDTO systemDTO = new TcpEncapCommonDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting TcpEncap Common to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getDnsConfigAge(String deviceId) {
        try {
            DnsEntity entity = dnsRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig_agingtime();
            DnsConfigAgeDTO systemDTO = new DnsConfigAgeDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Dns Config Age to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getDnsConfigDomain(String deviceId) {
        try {
            DnsEntity entity = dnsRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig_domain();
            DnsConfigDomainDTO systemDTO = new DnsConfigDomainDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Dns Config Domain to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getDnsSync(String deviceId) {
        try {
            DnsEntity entity = dnsRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getSync();
            DnsSyncDTO systemDTO = new DnsSyncDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Dns Sync to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getActionConfig(String deviceId) {
        try {
            ActionsEntity entity = actionsRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig();
            ActionsConfigDTO systemDTO = new ActionsConfigDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Action Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getRuleToActionConfig(String deviceId) {
        try {
            RuleToActionEntity entity = ruleToActionRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getConfig();
            // Sort mapDataObj by IG numeric values
            Map<String, Object> sortedMap = mapDataObj.entrySet()
                    .stream()
                    .sorted(Comparator.comparingInt(e -> Integer.parseInt(e.getKey().substring(2))))
                    .collect(LinkedHashMap::new, (m, e) -> m.put(e.getKey(), e.getValue()), Map::putAll);
            Rule2ActionConfigDTO systemDTO = new Rule2ActionConfigDTO(sortedMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting RuleToAction Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

  /*  @Override
    public ResponseEntity<Object> getSystemCfgSts(String deviceId) {
        System.out.println("====deviceId==="+deviceId);
        try {
            SystemEntity system = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getSfcfg();
            SystemStsCfgDTO systemDTO = new SystemStsCfgDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting SystemCfgSts to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }*/

    @Override
    public ResponseEntity<Object> getSystemCfgSts(String deviceId) {
        try {
            Optional<SystemEntity> systemEntityOpt = systemRepository.findByDeviceId(deviceId);
            if (!systemEntityOpt.isPresent()) {
                return ResponseEntity.status(404).body("System not found for deviceId: " + deviceId);
            }

            SystemEntity system = systemEntityOpt.get();
            Object sfcfgObj = system.getSystemConfigStatus();
            if (!(sfcfgObj instanceof Map)) {
                return ResponseEntity.status(500).body("Unexpected data structure for sfcfg");
            }

            Map<String, Object> stringObjectMap = (Map<String, Object>) sfcfgObj;
            SystemStsCfgDTO systemDTO = new SystemStsCfgDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting SystemCfgSts to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getIngressGroup(String deviceId) {
        try {
            IngressEntity system = ingressRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getConfig();
            IngressConfigDTO systemDTO = new IngressConfigDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Ingress Group to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getInterfacePcapStatus(String deviceId) {
        try {
            InterfaceEntity system = interfaceRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getPcapStatus();
            InterfacePcapStatusDTO systemDTO = new InterfacePcapStatusDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Interface Pcap Status to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getlldpconfig(String deviceId) {
        try {
            AdvlldpEntity lldp = lldpRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) lldp.getConfig();
            LldpConfigDTO systemDTO = new LldpConfigDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Lldp Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getLldpStats(String deviceId) {
        try {
            AdvlldpEntity lldp = lldpRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) lldp.getStat();
            LldpStatDTO lldpStatDTO = new LldpStatDTO(stringObjectMap);
            return ResponseEntity.ok(lldpStatDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Lldp Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemSyncdrop(String deviceId) {
        try {
            SystemEntity system = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getSyncdrop();
            SystemSyncDropDTO systemDTO = new SystemSyncDropDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting System Syncdrop to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getIngressGroupStat(String deviceId) {
        try {
            IngressEntity system = ingressRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getStat();
            IngressStatDTO systemDTO = new IngressStatDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting IngressGroup Stat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getIngressGroupStatus(String deviceId) {
        try {
            IngressEntity system = ingressRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getGroupstatus();
            IngressStatusDTO systemDTO = new IngressStatusDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting IngressGroup Status to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSftmCommon(String deviceId) {
        try {
            SftmEntity system = sftmRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getCommon();
            SftmCommonDTO systemDTO = new SftmCommonDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Sftm Common to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSfrSyslogConfig(String deviceId) {
        try {
            SfrsyslogEntity system = sfrsyslogRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getConfig();
            SyslogConfigDTO systemDTO = new SyslogConfigDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting SfrSyslog Config to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getAclConfigRuleMap(String deviceId) {
        try {

            AclEntity acl = aclRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) acl.getRuleGroup();
            AclConfigRuleMapDTO aclDTO = new AclConfigRuleMapDTO(stringObjectMap);
            return ResponseEntity.ok(aclDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting AclConfig RuleMap to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getAllLicenseRawTxt(String deviceId) {
        try {
            LicenseEntity entity = licenseRepository.findByDeviceId(deviceId).get();
            Map<String, Object> mapDataObj = (Map<String, Object>) entity.getList();
            LicenseRawTextDTO systemDTO = new LicenseRawTextDTO(mapDataObj);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting License RawTxt to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getInterfacePhyConfig(String deviceId) {
        try {
            InterfaceEntity interfaceEntity = interfaceRepository.findByDeviceId(deviceId).get();
            Map<String, Object> dynamicMap = (Map<String, Object>) interfaceEntity.getPhyConfig();
            InterfacePhyConfigDTO interfaceDTO = new InterfacePhyConfigDTO(dynamicMap);
            return ResponseEntity.ok(interfaceDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting Interface PhyConfig to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getIngressGroupById(String deviceId, String id) {
        try {
            // Fetch ruleToAction object from the DB
            RuleToActionEntity ruleToActionEntity = ruleToActionRepository.findByDeviceId(deviceId).orElse(null);
            if (ruleToActionEntity == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Rule to Action config not found.");
            }

            // Extract Rule 2 Action mapping from DB
            Map<String, Object> rule2actionObj = (Map<String, Object>) ruleToActionEntity.getConfig();

            // Invoke REST API to fetch ingress configuration
            JSONObject jsonObject = advanceCommonUtils.invokeREST(deviceId, "ingress_group/config/" + id);

            // Directly convert JSONObject to Map<String, Object>
            try {
                Map<String, Object> configMap = jsonObject.toMap();

                IngressConfigDTO ingressDTO = new IngressConfigDTO(configMap);

                // Fetch corresponding rule_to_action from DB based on Ingress ID (id)
                Map<String, Object> ruleToActionForId = new HashMap<>();
                if (rule2actionObj.containsKey(id)) {
                    Map<String, Object> ingressData = (Map<String, Object>) rule2actionObj.get(id);
                    if (ingressData.containsKey("ingress_config")) {
                        Map<String, Object> ingressConfigMap = (Map<String, Object>) ingressData.get("ingress_config");
                        if (ingressConfigMap.containsKey("rule_to_action")) {
                            ruleToActionForId = (Map<String, Object>) ingressConfigMap.get("rule_to_action");
                        }
                    }
                }

                // Assign rule_to_action inside ingress_config instead of as a separate field
                IngressConfigListDTO ingressConfigListDTO = ingressDTO.getIngressId().get(id);
                if (ingressConfigListDTO != null) {
                    IngressIngressConfigDTO ingressConfig = ingressConfigListDTO.getIngress_config();
                    if (ingressConfig != null) {
                        ingressConfig.setRule_to_action(ruleToActionForId);
                    }
                }
                return ResponseEntity.ok(ingressDTO);
            } catch (Exception e) {
                LOGGER.error("Error converting JSONObject to Map for device: " + deviceId + " and ingress ID: " + id, e);
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
            }
        } catch (Exception e) {
            LOGGER.error("Error while fetching action " + id + "for device: " + deviceId, e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }


    @Override
    public ResponseEntity<Object> getActionById(String deviceId, String id) {
        try {
            JSONObject jsonObject = advanceCommonUtils.invokeREST(deviceId, "actions/" + id);
            // Directly convert JSONObject to Map<String, Object>
            Map<String, Object> configMap;
            try {
                configMap = jsonObject.toMap();
                ActionsConfigDTO actionsDTO = new ActionsConfigDTO(configMap);
                return ResponseEntity.ok(actionsDTO);
            } catch (Exception e) {
                LOGGER.error("Error converting JSONObject to Map for device: " + deviceId + " and action ID: " + id, e);
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
            }
        } catch (Exception e) {
            LOGGER.error("Error while fetching action " + id + "for device: " + deviceId, e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getAclConfigByGroupRuleId(String deviceId, String groupId, String ruleId) {
        try {
            String endpoint = "acl/config/" + groupId + "/" + ruleId;
            JSONObject aclConfigObj = advanceCommonUtils.invokeREST(deviceId, endpoint);
            if (aclConfigObj != null && !aclConfigObj.isEmpty()) {
                Map<String, Object> configMap = aclConfigObj.toMap();
                AclConfigDTO aclConfigDTO = new AclConfigDTO(configMap);
                return ResponseEntity.ok(aclConfigDTO);
            } else {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Invalid Group/Rule ID");
            }
        } catch (Exception e) {
            LOGGER.error("Error updating ACL config Rule for device: " + deviceId + " and group:" + groupId, " rule:" + ruleId, e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getAclConfigByGroupRuleList(String deviceId, String groupId) {
        try {
            JSONObject aclConfigObj = advanceCommonUtils.invokeREST(deviceId, "acl/config/" + groupId);
            if (aclConfigObj != null && !aclConfigObj.isEmpty()) {
                Map<String, Object> configMap = aclConfigObj.toMap();
                AclConfigDTO aclConfigDTO = new AclConfigDTO(configMap);
                return ResponseEntity.ok(aclConfigDTO);
            } else {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Invalid Group ID");
            }
        } catch (Exception e) {
            LOGGER.error("Error updating ACL config Rule List for device: " + deviceId + " and group: " + groupId, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getAclStatByGroupId(String deviceId, String groupId) {
        try {
            String groupNumber = groupId.split("_")[1];
            String endpoint = "acl/single/stat?group=" + groupNumber + "&index=1-10000";
            JSONObject aclstatobj = advanceCommonUtils.invokeREST(deviceId, endpoint);

            if (aclstatobj == null) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Invalid Group ID");
            }

            if (aclstatobj.isEmpty()) {
                return ResponseEntity.ok(aclstatobj);
            }

            JSONObject groupObj = aclstatobj.getJSONObject(groupId);
            LinkedHashMap<String, Object> sorted = sortGroupWithSumLast(groupObj);
            return ResponseEntity.ok(sorted);
        } catch (Exception e) {
            LOGGER.error("Error updating ACL Stat for device: " + deviceId + " and group:" + groupId, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }


    public static LinkedHashMap<String, Object> sortGroupWithSumLast(JSONObject groupObj) {
        TreeMap<Integer, Integer> numericMap = new TreeMap<>();
        Integer sumValue = null;

        for (String key : groupObj.keySet()) {
            if ("sum".equals(key)) {
                sumValue = groupObj.getInt(key);
            } else {
                numericMap.put(Integer.parseInt(key), groupObj.getInt(key));
            }
        }

        LinkedHashMap<String, Object> orderedMap = new LinkedHashMap<>();
        for (Map.Entry<Integer, Integer> entry : numericMap.entrySet()) {
            orderedMap.put(String.valueOf(entry.getKey()), entry.getValue());
        }
        if (sumValue != null) {
            orderedMap.put("sum", sumValue);
        }

        return (orderedMap);
    }

    @Override
    public ResponseEntity<Object> getAclConfigByGroupId(String deviceId, String groupId) {
        try {
            JSONObject aclConfigObj = advanceCommonUtils.invokeREST(deviceId, "acl/config/" + groupId);
            // Process the specific group ID only
            JSONObject jsonObject = new JSONObject();
            if (aclConfigObj != null && !aclConfigObj.isEmpty()) {
                jsonObject = processAndSaveAclConfig(aclConfigObj, groupId, deviceId);
            } else {
                LOGGER.warn("Received empty ACL config for group: " + groupId + " and device: " + deviceId);
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Invalid Group ID");
            }
            try {
                Map<String, Object> configMap = jsonObject.toMap();
                AclConfigDTO aclConfigDTO = new AclConfigDTO(configMap);
                return ResponseEntity.ok(aclConfigDTO);
            } catch (Exception e) {
                LOGGER.error("Error converting JSONObject to Map for device: " + deviceId + " and groupID: " + groupId, e);
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
            }
        } catch (Exception e) {
            LOGGER.error("Error updating ACL config for device: " + deviceId + " and group: " + groupId, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    private JSONObject processAndSaveAclConfig(JSONObject aclConfigObj, String groupId, String deviceId) {
        JSONObject groupNodesave = new JSONObject();
        JSONObject groupRulesJson = new JSONObject();
        List<JSONObject> trimmedResponsesList = new ArrayList<>();

        for (String groupKey : aclConfigObj.keySet()) {
            JSONObject groupNode = aclConfigObj.getJSONObject(groupKey);
            // Store the empty group directly in groupNodesave if no rules are found
            if (groupNode.isEmpty()) {
                LOGGER.info("Empty groupNode for key: " + groupKey + ", storing as empty.");
                groupNodesave.put(groupKey, new JSONObject()); // Store as an empty JSON object
            } else {
                // Process the group if it has rules
                for (String nestedKeygroup : groupNode.keySet()) {
                    String nestedKey = nestedKeygroup;
                    String endpoint = "acl/config/" + groupId + "/" + nestedKey;
                    JSONObject apiResponse = advanceCommonUtils.invokeREST(deviceId, endpoint);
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
        }
        return groupNodesave;
    }

    @Override
    public ResponseEntity<Object> getActionList(String deviceId) {
        try {
            JSONObject jsonObject = advanceCommonUtils.invokeREST(deviceId, "actions");
            // Directly convert JSONObject to Map<String, Object>
            Map<String, Object> configMap;
            try {
                configMap = jsonObject.toMap();
                ActionsConfigDTO actionsDTO = new ActionsConfigDTO(configMap);
                return ResponseEntity.ok(actionsDTO);
            } catch (Exception e) {
                LOGGER.error("Error converting JSONObject to Map for device: " + deviceId + e);
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
            }
        } catch (Exception e) {
            LOGGER.error("Error while fetching action " + "for device: " + deviceId, e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getAclConfigRuleMapByGroupId(String deviceId, String groupId) {
        try {
            // Construct URLs for fetching group details
            String groupNumber = groupId.split("_")[1];
            String aclPriorityUrl = "acl/config?group=" + groupNumber + "&depth=1&keys=priority";
            String aclMatchUrl = "acl/config?group=" + groupNumber + "&depth=1&keys=match_mode";

            // Fetch ACL configuration for the specific group
            JSONObject aclPriorityIntf = advanceCommonUtils.invokeREST(deviceId, aclPriorityUrl);
            JSONObject aclMatchIntf = advanceCommonUtils.invokeREST(deviceId, aclMatchUrl);

            // Create a map to hold both priority and match_mode under the same group key
            Map<String, Object> groupData = new HashMap<>();

            if (aclPriorityIntf != null && !aclPriorityIntf.isEmpty()) {
                Map<String, Object> priorityMap = aclPriorityIntf.toMap();
                groupData.put("priority", ((Map<String, Object>) priorityMap.get(groupId)).get("priority")); // Extract priority data
            }

            if (aclMatchIntf != null && !aclMatchIntf.isEmpty()) {
                Map<String, Object> matchModeMap = aclMatchIntf.toMap();
                groupData.put("match_mode", ((Map<String, Object>) matchModeMap.get(groupId)).get("match_mode")); // Extract match_mode data
            }

            // Store the group data using the group key
            Map<String, Object> ruleGroupMap = new HashMap<>();
            ruleGroupMap.put(groupId, groupData);

            AclConfigRuleMapDTO aclDTO = new AclConfigRuleMapDTO(ruleGroupMap);
            return ResponseEntity.ok(aclDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting AclConfig RuleMap to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    public void updateAclConfig(JSONObject aclConfig, String deviceId) {
        try {
            Optional<AclEntity> existingAclOpt = aclRepository.findByDeviceId(deviceId);
            AclEntity acl = existingAclOpt.orElseGet(() -> {
                AclEntity newAcl = new AclEntity();
                newAcl.setDeviceId(deviceId);
                return newAcl;
            });
            acl.setConfig(aclConfig.toMap());

            if (advanceDeviceRepository.existsById(deviceId)) {
                aclRepository.save(acl);
                LOGGER.info("ACL Config saved for device: {}", deviceId);
            }
        } catch (Exception e) {
            LOGGER.error("Error updating ACL config for device: {}", deviceId, e);
        }
    }

    private void collectAllAclGroups(String deviceId) {
        JSONObject mergedAclConfig = new JSONObject();

        // Process groups 1-64 in parallel
        List<CompletableFuture<Void>> groupFutures = IntStream.rangeClosed(1, 64)
                .mapToObj(group -> CompletableFuture.runAsync(() -> {
                    try {
                        if (!advanceDeviceRepository.existsById(deviceId)) {
                            LOGGER.warn("Device ID deleted during ACL config processing: {}. Exiting.", deviceId);
                            return;
                        }

                        String aclEndpoint = String.format("acl/config?index=1-10000&group=%d&depth=2&type=query", group);
                        JSONObject groupConfig = advanceCommonUtils.invokeREST(deviceId, aclEndpoint);

                        if (groupConfig != null && !groupConfig.isEmpty()) {
                            synchronized (mergedAclConfig) {
                                mergeAcl(mergedAclConfig, groupConfig);
                            }
                            LOGGER.debug("Processed ACL group {} for device: {}", group, deviceId);
                        }

                    } catch (Exception e) {
                        LOGGER.error("Error processing ACL group {} for device: {}", group, deviceId, e);
                    }
                }))
                .collect(Collectors.toList());

        // Wait for all groups to complete
        CompletableFuture.allOf(groupFutures.toArray(new CompletableFuture[0])).join();
        updateAclConfig(mergedAclConfig, deviceId);
    }

    private void mergeAcl(JSONObject target, JSONObject source) {
        for (String key : source.keySet()) {
            if (target.has(key) && target.get(key) instanceof JSONObject && source.get(key) instanceof JSONObject) {
                // Merge nested objects
                JSONObject targetNested = target.getJSONObject(key);
                JSONObject sourceNested = source.getJSONObject(key);
                mergeAcl(targetNested, sourceNested); // Recursive merge
            } else {
                // Directly put if key doesn't exist or is not an object
                target.put(key, source.get(key));
            }
        }
    }

    public void updateActionsConfig(JSONObject actionsConfig, String deviceId) {
        try {
            ActionsEntity actions = actionsRepository.findByDeviceId(deviceId)
                    .orElseGet(() -> {
                        ActionsEntity newEntity = new ActionsEntity();
                        newEntity.setDeviceId(deviceId);
                        return newEntity;
                    });
            actions.setConfig(actionsConfig.toMap());
            if (advanceDeviceRepository.existsById(deviceId)) {
                actionsRepository.save(actions);
            }
        } catch (Exception e) {
            LOGGER.error("Error updating ACL config for device: {}", deviceId, e);
        }
    }

    public void collectAllActions(String deviceId) {
        try {
            JSONObject actionsConfigObj = advanceCommonUtils.invokeREST(deviceId, "actions");

            // Extract action values
            List<String> extractedValues = new ArrayList<>();
            for (String key : actionsConfigObj.keySet()) {
                if (actionsConfigObj.get(key) instanceof String) {
                    String value = actionsConfigObj.getString(key);
                    int index = value.indexOf("actions/");
                    if (index != -1) {
                        String extractedValue = value.substring(index + "actions/".length());
                        extractedValues.add(extractedValue);
                    }
                }
            }

            // Process individual actions in parallel
            extractedValues.parallelStream().forEach(extractedValue -> {
                try {
                    JSONObject actionConfig = advanceCommonUtils.invokeREST(deviceId, "actions/" + extractedValue);
                    synchronized (actionsConfigObj) {
                        for (String key : actionConfig.keySet()) {
                            actionsConfigObj.put(key, actionConfig.get(key));
                        }
                    }
                } catch (Exception e) {
                    LOGGER.error("Error fetching action '{}' for device: {}", extractedValue, deviceId, e);
                }
            });
            updateActionsConfig(actionsConfigObj, deviceId);
        } catch (Exception e) {
            LOGGER.error("Error collecting actions for device: {}", deviceId, e);
        }
    }

    public void updateIngressConfig(JSONObject igConfig, String deviceId) {
        Optional<IngressEntity> existingIngressGroupOpt = ingressRepository.findByDeviceId(deviceId);
        IngressEntity ingressGroup = existingIngressGroupOpt.orElseGet(() -> {
            IngressEntity newEntity = new IngressEntity();
            newEntity.setDeviceId(deviceId);
            return newEntity;
        });
        ingressGroup.setConfig(igConfig.toMap());
        if (advanceDeviceRepository.existsById(deviceId)) {
            ingressRepository.save(ingressGroup);
        }
    }

    public void collectAllIngressConfig(String deviceId) {
        try {
            JSONObject ingressConfigObj = advanceCommonUtils.invokeREST(deviceId, "interfaces/used_config");
            updateIngressConfig(ingressConfigObj, deviceId);
        } catch (Exception e) {
            LOGGER.error("Error collecting ingress config for device: {}", deviceId, e);
        }
    }

    public ResponseEntity<String> UpdateDeviceConfigurations() {
        try {
            List<AdvanceDeviceEntity> existingDevices = (List<AdvanceDeviceEntity>) advanceDeviceRepository.findAll();
            List<String> deviceIds = existingDevices.stream()
                    .map(AdvanceDeviceEntity::getDeviceId)
                    .collect(Collectors.toList());

            // Process devices in parallel
            deviceIds.parallelStream().forEach(deviceId -> {
                try {
                    collectAllAclGroups(deviceId); //ACL
                    collectAllActions(deviceId);   //Actions
                    collectAllIngressConfig(deviceId); //Ingress
                } catch (Exception e) {
                    LOGGER.error("Error collecting ACL config for device: {}", deviceId, e);
                }
            });
            return ResponseEntity.ok("Device Configuration updated (Octeontx)");

        } catch (Exception e) {
            LOGGER.error("Error during device configuration update", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Update failed");
        }
    }

    // Updated API function
    public ResponseEntity<Object> getSearch() {
        try {
            List<AdvanceDeviceEntity> existingDevices = (List<AdvanceDeviceEntity>) advanceDeviceRepository.findAll();

            // Process devices and collect results into APBSearchDTO list
            List<APBSearchDTO> searchResults = existingDevices.stream()
                    .map(device -> {
                        String deviceId = device.getDeviceId();
                        APBSearchDTO searchDTO = new APBSearchDTO();
                        searchDTO.setDeviceId(deviceId);

                        // Get ACL Config
                        try {
                            AclEntity aclEntity = aclRepository.findByDeviceId(deviceId).get();
                            Map<String, Object> mapDataObj = (Map<String, Object>) aclEntity.getConfig();
                            AclConfigDTO aclDTO = new AclConfigDTO(mapDataObj);
                            searchDTO.setAclConfig(aclDTO);
                        } catch (Exception e) {
                            LOGGER.error("Error converting Acl Config to DTO for device: " + deviceId, e);
                        }

                        // Get Actions Config
                        try {
                            ActionsEntity actionsEntity = actionsRepository.findByDeviceId(deviceId).get();
                            Map<String, Object> mapDataObj = (Map<String, Object>) actionsEntity.getConfig();
                            ActionsConfigDTO actionsDTO = new ActionsConfigDTO(mapDataObj);
                            searchDTO.setActionsConfig(actionsDTO);
                        } catch (Exception e) {
                            LOGGER.error("Error converting Action Config to DTO for device: " + deviceId, e);
                        }

                        // Get Ingress Config
                        try {
                            IngressEntity ingressEntity = ingressRepository.findByDeviceId(deviceId).get();
                            Map<String, Object> stringObjectMap = (Map<String, Object>) ingressEntity.getConfig();
                            IngressConfigDTO ingressDTO = new IngressConfigDTO(stringObjectMap);
                            searchDTO.setIngressConfig(ingressDTO);
                        } catch (Exception e) {
                            LOGGER.error("Error converting Ingress Config to DTO for device: " + deviceId, e);
                        }

                        return searchDTO;
                    })
                    .collect(Collectors.toList());

            return ResponseEntity.ok(searchResults);

        } catch (Exception e) {
            LOGGER.error("Error during device configuration retrieval", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to retrieve device configurations");
        }
    }

    @Override
    public ResponseEntity<Object> getAclStatByAction(String deviceId, String groupId, String actionId) {
        try {
            String groupNumber = groupId.split("_")[1];
            String endpoint = "acl/single/stat?group=" + groupNumber + "&index=1-10000";
            JSONObject aclstatobj = advanceCommonUtils.invokeREST(deviceId, endpoint);

            if (aclstatobj == null) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Invalid Group ID");
            }

            if (aclstatobj.isEmpty()) {
                return ResponseEntity.ok(aclstatobj);
            }

            JSONObject groupObj = aclstatobj.getJSONObject(groupId);
            LinkedHashMap<String, Object> sorted = sortGroupWithSumLast(groupObj);

            // Fetch ruleToAction object from the DB
            RuleToActionEntity ruleToActionEntity = ruleToActionRepository.findByDeviceId(deviceId).orElse(null);
            if (ruleToActionEntity == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Rule to Action config not found.");
            }

            // Extract Rule 2 Action mapping from DB
            Map<String, Object> rule2actionObj = (Map<String, Object>) ruleToActionEntity.getConfig();

            // Build action-to-rules mapping
            Map<String, List<String>> actionToRulesMap = buildActionToRulesMap(rule2actionObj, groupNumber);

            // Calculate cumulative stats for specific action
            Map<String, Object> actionStats = calculateSpecificActionStats(actionToRulesMap, sorted, actionId);

            return ResponseEntity.ok(actionStats);
        } catch (Exception e) {
            LOGGER.error("Error updating ACL Stat for device: " + deviceId + " and group:" + groupId, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    /**
     * Builds a map from action IDs to lists of rule IDs for the specified group
     */
    private Map<String, List<String>> buildActionToRulesMap(Map<String, Object> rule2actionObj, String groupNumber) {
        Map<String, List<String>> actionToRulesMap = new HashMap<>();

        try {
            String ingressGroup = "IG" + groupNumber;

            if (rule2actionObj.containsKey(ingressGroup)) {
                Map<String, Object> ingressConfig = (Map<String, Object>) rule2actionObj.get(ingressGroup);

                if (ingressConfig.containsKey("ingress_config")) {
                    Map<String, Object> configObj = (Map<String, Object>) ingressConfig.get("ingress_config");

                    if (configObj.containsKey("rule_to_action")) {
                        Map<String, Object> ruleToActionMap = (Map<String, Object>) configObj.get("rule_to_action");

                        // Iterate through rule_to_action mapping
                        for (Map.Entry<String, Object> entry : ruleToActionMap.entrySet()) {
                            String rule = entry.getKey();
                            String action = String.valueOf(entry.getValue());

                            // Add rule to the list of rules for this action
                            actionToRulesMap.computeIfAbsent(action, k -> new ArrayList<>()).add(rule);
                        }
                    }
                }
            }
        } catch (Exception e) {
            LOGGER.error("Error building action to rules map for group: " + groupNumber, e);
        }

        return actionToRulesMap;
    }

    /**
     * Calculates simple cumulative stats for a specific action ID
     */
    private Map<String, Object> calculateSpecificActionStats(Map<String, List<String>> actionToRulesMap,
                                                             LinkedHashMap<String, Object> aclStats,
                                                             String actionId) {
        Map<String, Object> result = new LinkedHashMap<>();

        try {
            // Check if the specific action exists in the mapping
            if (!actionToRulesMap.containsKey(actionId)) {
                result.put("error", "Action ID " + actionId + " not found");
                return result;
            }

            List<String> rules = actionToRulesMap.get(actionId);
            long cumulativeCount = 0;

            // Calculate cumulative sum for this action
            for (String rule : rules) {
                if (aclStats.containsKey(rule)) {
                    Object statValue = aclStats.get(rule);
                    if (statValue instanceof Number) {
                        cumulativeCount += ((Number) statValue).longValue();
                    }
                }
            }

            // Simple response for specific action
            result.put("action_id", actionId);
            result.put("rules", rules);
            result.put("acl_stats", cumulativeCount);

        } catch (Exception e) {
            LOGGER.error("Error calculating action stats for action: " + actionId, e);
            result.put("error", "Failed to calculate stats for action " + actionId);
        }

        return result;
    }
}