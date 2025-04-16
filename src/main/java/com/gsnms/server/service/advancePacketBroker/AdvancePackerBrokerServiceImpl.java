package com.gsnms.server.service.advancePacketBroker;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.ServerApplication;
import com.gsnms.server.dto.AlarmResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.DeviceListResponseDTO;
import com.gsnms.server.dto.PaginationDTO;
import com.gsnms.server.dto.advancePacketBroker.*;
import com.gsnms.server.dto.advancePacketBroker.interfaces.SetInterfaceConfigListDTO;
import com.gsnms.server.dto.advanceResponse.GreConfigDTO;
import com.gsnms.server.dto.advanceResponse.IpReassStatDTO;
import com.gsnms.server.dto.advanceResponse.SfrsyslogConfigDTO;
import com.gsnms.server.dto.advanceResponse.acl.AclConfigDTO;
import com.gsnms.server.dto.advanceResponse.acl.AclConfigRuleMapDTO;
import com.gsnms.server.dto.advanceResponse.actions.ActionsConfigDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsConfigAgeDTO;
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
//import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigDTO;


import com.gsnms.server.dto.advanceResponse.ingress.*;
import com.gsnms.server.dto.advanceResponse.interfaces.*;
import com.gsnms.server.dto.advanceResponse.license.LicenseAllDTO;
import com.gsnms.server.dto.advanceResponse.sip.SipConfigDTO;
import com.gsnms.server.dto.advanceResponse.snmp.*;
import com.gsnms.server.dto.advanceResponse.system.SystemModeDTO;
import com.gsnms.server.dto.advanceResponse.system.SystemSyncDropDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassStatDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.*;
import com.gsnms.server.dto.advanceResponse.tcpip.TcpIpConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcpip.TcpIpGlobalCfgDTO;
import com.gsnms.server.dto.advanceResponse.system.SystemSlotDTO;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.entity.advance.*;
import com.gsnms.server.repository.DeviceRepository;
import com.gsnms.server.repository.advance.*;
import com.gsnms.server.utils.*;
import org.apache.http.conn.HttpHostConnectException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.*;
import org.springframework.http.HttpEntity;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.util.*;
import java.util.stream.Collectors;

import static org.springframework.data.domain.Sort.by;

@Service
public class AdvancePackerBrokerServiceImpl implements AdvancePackerBrokerService {
    private static final Logger LOGGER = LoggerFactory.getLogger(AdvancePackerBrokerServiceImpl.class);
    @Autowired
    private AdvanceCommonUtils advanceCommonUtils;
    @Autowired
    private RestTemplate restTemplate;
    @Autowired
    private AdvanceDeviceRepository advanceDeviceRepository;
    @Autowired
    private DeviceRepository deviceRepository;
    @Autowired
    private NetflowRepository netflowRepository;
    @Autowired
    private SflowRepository sflowRepository;
    @Autowired
    private AdvanceAlarmRepository alarmRepository;
    @Autowired
    private ServerApplication serverApplication;
    @Autowired
    private MapRequestUtils mapRequestUtils;
    @Autowired
    private MapPostUtils mapPostUtils;
    @Autowired
    private MapPatchUtils mapPatchUtils;
    @Autowired
    private AdvanceUpdateDBUtils advanceUpdateDBUtils;
    @Autowired
    private SystemRepository systemRepository;
    @Autowired
    private ElagRepository elagRepository;
    @Autowired
    private TcpReassRepository tcpReassRepository;
    @Autowired
    private IpReassRepository ipReassRepository;
    @Autowired
    private GreRepository greRepository;
    @Autowired
    private SipRepository sipRepository;
    @Autowired
    private Gtpv2Repository gtpv2Repository;
    @Autowired
    private TcpipStackRepository tcpipStackRepository;
    @Autowired
    private IngressRepository ingressRepository;

    @Autowired
    private InterfaceRepository interfaceRepository;

    @Autowired
    private HttpRepository httpRepository;
    @Autowired
    private DnsRepository dnsRepository;
    @Autowired
    private TcpEncapRepository tcpEncapRepository;

    @Autowired
    private FlowRepository flowRepository;

    @Autowired
    private FlowRegexRepository flowRegexRepository;

    @Autowired
    private SnmpRepository snmpRepository;
    @Autowired
    private AclRepository aclRepository;
    @Autowired
    private AclConfigRepository aclConfigRepository;
    @Autowired
    private ActionsRepository actionsRepository;
    @Autowired
    private RuleToActionRepository ruleToActionRepository;

    public static String toJsonString(Map<String, Object> map) {
        System.out.println("===map===TOJSON" + map);
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            System.out.println("=======objectMapper========" + objectMapper);
            return objectMapper.writeValueAsString(map);
        } catch (JsonProcessingException e) {
            e.printStackTrace();
            throw new RuntimeException("Error converting map to JSON string", e);
//            return null;
        }
    }


    @Override
    public ResponseEntity<BaseResponseDTO> saveAdvanceDevices(AdvanceDeviceDTO advanceDeviceDTO) throws IOException {
        if (advanceDeviceDTO.getIpAddress() != null) {
            Optional<AdvanceDeviceEntity> devicesEntityOptional = advanceDeviceRepository.findByDeviceId(advanceDeviceDTO.getIpAddress());
            if (!devicesEntityOptional.isEmpty())
                return ResponseEntity
                        .status(400)
                        .body(new BaseResponseDTO("Given device is already exist!", 400));
        }
        // Capturing device details
        advanceCommonUtils.updateAdvanceDeviceDetails(advanceDeviceDTO);
        return ResponseEntity.ok(new BaseResponseDTO("Given device is added successfully", 200));
    }

    @Override
    public ResponseEntity<List<AlarmResponseDTO>> getAlarms() {
        List<AdvanceEventEntity> advanceEventEntityList = new ArrayList<>();
        List<AlarmResponseDTO> alarmResponseDTOArrayList = new ArrayList<>(); //using device DTO itself
        Iterable<AdvanceEventEntity> alarmEntityIterable = alarmRepository.findAll();

        alarmEntityIterable.forEach(advanceEventEntityList::add);
        advanceEventEntityList.sort(Comparator.comparing(AdvanceEventEntity::getCreatedDate).reversed());
        advanceEventEntityList = advanceEventEntityList.stream().limit(20).collect(Collectors.toList());

        advanceEventEntityList.forEach(eventEntity -> alarmResponseDTOArrayList.add(new AlarmResponseDTO(eventEntity)));
        return ResponseEntity.ok(alarmResponseDTOArrayList);
    }

    @Override
    public ResponseEntity<AdvanceDevicePagingResponseDTO> fetchDevicesWithPagination(PaginationDTO paginationDTO, boolean isValid) {
        List<AdvanceDevicesListResponseDTO> deviceListResponseDTOList = new ArrayList<>();
        List<DeviceListResponseDTO> deviceListResponseDTO = new ArrayList<>();
        List<String> validOsVerionList = Arrays.asList("sonic", "ocnos", "goldstone", "registered", "OCTEONTX");
        Long reachableCount = 0L, unReachableCount = 0L;
        Sort sortBy = null;
        String sortField = paginationDTO.getSortBy() != null ? paginationDTO.getSortBy() : "deviceId";
        if (paginationDTO.getSortOrder() != null && paginationDTO.getSortBy() != null && !paginationDTO.getSortBy().isEmpty()) {
            if (paginationDTO.getSortOrder().equals("ASC")) {
                sortBy = by(paginationDTO.getSortBy()).ascending();
            } else if (paginationDTO.getSortOrder().equals("DESC")) {
                sortBy = by(paginationDTO.getSortBy()).descending();
            } else {
                sortBy = by(paginationDTO.getSortBy()).ascending();
            }
        } else
            sortBy = by(sortField).ascending();
        assert sortBy != null;
        Pageable paging = PageRequest.of(paginationDTO.getPageNo() - 1, paginationDTO.getPageSize(), sortBy);
        Page<AdvanceDeviceEntity> devicesEntityList;

        if (paginationDTO.getDeviceId() != null)
            devicesEntityList = advanceDeviceRepository.findByDeviceIdContaining(paginationDTO.getDeviceId(), paging);
        else if (isValid) {
            devicesEntityList = advanceDeviceRepository.findByOsVersionIn(validOsVerionList, paging);
            reachableCount = advanceDeviceRepository.countByOsVersionInAndStatus(validOsVerionList, "Reachable");
            unReachableCount = advanceDeviceRepository.countByOsVersionInAndStatus(validOsVerionList, "Not Reachable");
        } else {
            devicesEntityList = advanceDeviceRepository.findByOsVersionNotIn(validOsVerionList, paging);
            reachableCount = advanceDeviceRepository.countByOsVersionNotInAndStatus(validOsVerionList, "Reachable");
            unReachableCount = advanceDeviceRepository.countByOsVersionNotInAndStatus(validOsVerionList, "Not Reachable");
        }

        int totalSize = Math.toIntExact(devicesEntityList.getTotalElements());

//        Iterable<DevicesEntity> devicesEntityIterable = deviceRepository.findAll();
        devicesEntityList.forEach(devicesEntity -> {
            //     if (!devicesEntity.getStatus().equals("Not Reachable")) {
            deviceListResponseDTOList.add(new AdvanceDevicesListResponseDTO(devicesEntity, systemRepository));
            //     }
        });
        return ResponseEntity.ok(new AdvanceDevicePagingResponseDTO(deviceListResponseDTOList, deviceListResponseDTO, totalSize, reachableCount, unReachableCount));

    }

    @Override
    public ResponseEntity<AdvanceDevicePagingResponseDTO> fetchAllDevicesWithPagination(PaginationDTO paginationDTO, boolean isValid) {
        List<AdvanceDevicesListResponseDTO> newDeviceListResponseDTO = new ArrayList<>();
        List<DeviceListResponseDTO> deviceListResponseDTO = new ArrayList<>();

        Long octReachableCount = 0L, octUnReachableCount = 0L;
        Long sonicReachableCount = 0L, sonicUnReachableCount = 0L;
        List<String> validOsVerionList = Arrays.asList("sonic", "ocnos", "goldstone", "registered", "OCTEONTX");

        Sort sortBy = null;
        String sortField = paginationDTO.getSortBy() != null ? paginationDTO.getSortBy() : "deviceId";
        if (paginationDTO.getSortOrder() != null && paginationDTO.getSortBy() != null && !paginationDTO.getSortBy().isEmpty()) {
            if (paginationDTO.getSortOrder().equals("ASC")) {
                sortBy = by(paginationDTO.getSortBy()).ascending();
            } else if (paginationDTO.getSortOrder().equals("DESC")) {
                sortBy = by(paginationDTO.getSortBy()).descending();
            } else {
                sortBy = by(paginationDTO.getSortBy()).ascending();
            }
        } else
            sortBy = by(sortField).ascending();
        assert sortBy != null;
        Pageable paging = PageRequest.of(paginationDTO.getPageNo() - 1, paginationDTO.getPageSize(), sortBy);
        Page<AdvanceDeviceEntity> newDevicesEntityList = null;
        Page<DevicesEntity> devicesEntityList = null;

        if (paginationDTO.getDeviceId() != null) {
            devicesEntityList = deviceRepository.findByDeviceIdContaining(paginationDTO.getDeviceId(), paging);
        } else if (isValid) {
            devicesEntityList = deviceRepository.findByOsVersionIn(validOsVerionList, paging);
            sonicReachableCount = deviceRepository.countByOsVersionInAndStatus(validOsVerionList, "Reachable");
            sonicUnReachableCount = deviceRepository.countByOsVersionInAndStatus(validOsVerionList, "Not Reachable");
        } else {
            devicesEntityList = deviceRepository.findByOsVersionNotIn(validOsVerionList, paging);
            sonicReachableCount = deviceRepository.countByOsVersionNotInAndStatus(validOsVerionList, "Reachable");
            sonicUnReachableCount = deviceRepository.countByOsVersionNotInAndStatus(validOsVerionList, "Not Reachable");
        }

        if (paginationDTO.getDeviceId() != null) {
            newDevicesEntityList = advanceDeviceRepository.findByDeviceIdContaining(paginationDTO.getDeviceId(), paging);
        } else if (isValid) {
            newDevicesEntityList = advanceDeviceRepository.findByOsVersionIn(validOsVerionList, paging);
            octUnReachableCount = advanceDeviceRepository.countByOsVersionInAndStatus(validOsVerionList, "Reachable");
            octReachableCount = advanceDeviceRepository.countByOsVersionInAndStatus(validOsVerionList, "Not Reachable");
        } else {
            newDevicesEntityList = advanceDeviceRepository.findByOsVersionNotIn(validOsVerionList, paging);
            octUnReachableCount = advanceDeviceRepository.countByOsVersionNotInAndStatus(validOsVerionList, "Reachable");
            octReachableCount = advanceDeviceRepository.countByOsVersionNotInAndStatus(validOsVerionList, "Not Reachable");
        }
        int newtotalSize = Math.toIntExact(newDevicesEntityList.getTotalElements());
        int sonicTotalSize = Math.toIntExact(devicesEntityList.getTotalElements());
        int totalSize = newtotalSize + sonicTotalSize;

        Long reachableCount = octReachableCount + sonicReachableCount;
        Long unReachableCount = octUnReachableCount + sonicUnReachableCount;

        newDevicesEntityList.forEach(devicesEntity -> {
            //     if (!devicesEntity.getStatus().equals("Not Reachable")) {
            newDeviceListResponseDTO.add(new AdvanceDevicesListResponseDTO(devicesEntity, systemRepository));
            //     }
        });

        devicesEntityList.forEach(devicesEntity -> {
            //     if (!devicesEntity.getStatus().equals("Not Reachable")) {
            deviceListResponseDTO.add(new DeviceListResponseDTO(devicesEntity));
            //     }
        });
        return ResponseEntity.ok(new AdvanceDevicePagingResponseDTO(newDeviceListResponseDTO, deviceListResponseDTO, totalSize, reachableCount, unReachableCount));

    }

    //PUT METHODS......................
    @Override
    public ResponseEntity<Object> setInterfaceConfig(SetInterfaceConfigListDTO interfaceConfigListDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getInterfaceList(interfaceConfigListDTO);
            String url = "https://" + interfaceConfigListDTO.getDeviceId() + ":2020/rest/v1/interfaces/config/" + interfaceConfigListDTO.getInterfaceId();
            response = getDeviceConnect(mapRequest, interfaceConfigListDTO.getIsUpdate(), url, interfaceConfigListDTO.getDeviceId());
            if (response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                advanceUpdateDBUtils.updateIGConfig(interfaceConfigListDTO.getInterfaceId(), interfaceConfigListDTO, interfaceConfigListDTO.getDeviceId());
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            } else {
                System.out.println("PATCH request failed with status: " + response.getStatusCode());
                return ResponseEntity
                        .status(400)
                        .body(new BaseResponseDTO(response.getBody(), 400));
            }
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }


    @Override
    public ResponseEntity<Object> setInterfaceIngressConfig(InterfaceIngressConfigDTO interfaceDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getInterfaceIngressList(interfaceDTO);
            String url = "https://" + interfaceDTO.getDeviceId() + ":2020/rest/v1/sflow/interfaces/config";
            response = getDeviceConnect(mapRequest, interfaceDTO.getIsUpdate(), url, interfaceDTO.getDeviceId());
            String status = response.getBody();
            return ResponseEntity.ok(status);
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setTcpReassConfig(TcpReassConfigDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = configDTO.toMap();
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/elag/config";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setAclConfigRuleMap(AclConfigRuleMapDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getAclConfigRuleMap(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/acl/config";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());

            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<AclEntity> existingIngressOpt = aclRepository.findByDeviceId(configDTO.getDeviceId());
                AclEntity acl;

                // Retrieve existing entity or create a new one if not found
                if (existingIngressOpt.isPresent()) {
                    acl = existingIngressOpt.get();
                } else {
                    acl = new AclEntity();
                    acl.setDeviceId(configDTO.getDeviceId());
                }

                // Ensure mapFromDb is initialized, avoiding null
                Map<String, Object> mapFromDb = (Map<String, Object>) acl.getRuleGroup();
                if (mapFromDb == null) {
                    mapFromDb = new HashMap<>();
                }

                // Merge or update mapFromDb with mapRequest values
                mapFromDb = dbMappings(mapRequest, mapFromDb);

                // Save the updated config to the database
                acl.setRuleGroup(mapFromDb);
                aclRepository.save(acl);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setIngressGroup(IngressConfigDTO actionsConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = actionsConfigDTO.toPutMap();
            System.out.println("mapRequest" + mapRequest);
            String url = "https://" + actionsConfigDTO.getDeviceId() + ":2020/rest/v1/ingress_group/config";
            response = getDeviceConnect(mapRequest, actionsConfigDTO.getIsUpdate(), url, actionsConfigDTO.getDeviceId());
            String status = response.getBody();

            // Check response status to proceed with database update
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<IngressEntity> existingIngressOpt = ingressRepository.findByDeviceId(actionsConfigDTO.getDeviceId());
                IngressEntity ingress;

                // Retrieve existing entity or create a new one if not found
                if (existingIngressOpt.isPresent()) {
                    ingress = existingIngressOpt.get();
                } else {
                    ingress = new IngressEntity();
                    ingress.setDeviceId(actionsConfigDTO.getDeviceId());
                }

                // Ensure mapFromDb is initialized, avoiding null
                Map<String, Object> mapFromDb = (Map<String, Object>) ingress.getConfig();
                if (mapFromDb == null) {
                    mapFromDb = new HashMap<>();
                }

                Map<String, Object> ruleToActionValues = extractRuleToAction(mapRequest);

                if (!ruleToActionValues.isEmpty()) {
                    Optional<RuleToActionEntity> ruleToActionEntity = ruleToActionRepository.findByDeviceId(actionsConfigDTO.getDeviceId());
                    RuleToActionEntity ruleToAction;

                    if (ruleToActionEntity.isPresent()) {
                        ruleToAction = ruleToActionEntity.get();
                    } else {
                        ruleToAction = new RuleToActionEntity();
                        ruleToAction.setDeviceId(actionsConfigDTO.getDeviceId());
                    }
                    Map<String, Object> dbmap = (Map<String, Object>) ruleToAction.getConfig();

                    String igKey = ruleToActionValues.keySet().iterator().next(); // Get the IG key (e.g., IG1)
                    Map<String, Object> result = (Map<String, Object>) ruleToActionValues.get(igKey); // Get the nested map

                    dbmap = mergeRuleToActionValues(dbmap, result, igKey);
                    removeKeysWithZeroValue(dbmap, ruleToActionValues);

                    ruleToAction.setConfig(dbmap);
                    ruleToActionRepository.save(ruleToAction);
                }

                // Merge or update mapFromDb with mapRequest values
                mapFromDb = dbMapping(mapRequest, mapFromDb);

                // Save the updated config to the database
                ingress.setConfig(mapFromDb);
                ingressRepository.save(ingress);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    public void removeKeysWithZeroValue(Map<String, Object> dbMap, Map<String, Object> ruleToActionValues) {
        if (dbMap == null || ruleToActionValues == null || ruleToActionValues.isEmpty()) {
            return; // Exit if either map is null or empty
        }

        // Get the IG key (e.g., "IG3")
        String igKey = ruleToActionValues.keySet().iterator().next();
        Map<String, Object> result = (Map<String, Object>) ruleToActionValues.get(igKey);

        if (result != null && result.containsKey("ingress_config")) {
            Map<String, Object> resultIngressConfig = (Map<String, Object>) result.get("ingress_config");

            if (resultIngressConfig != null && resultIngressConfig.containsKey("rule_to_action")) {
                Map<String, Object> resultRuleToAction = (Map<String, Object>) resultIngressConfig.get("rule_to_action");

                if (resultRuleToAction != null && dbMap.containsKey(igKey)) {
                    Map<String, Object> dbIngressConfig = (Map<String, Object>) dbMap.get(igKey);

                    if (dbIngressConfig != null && dbIngressConfig.containsKey("ingress_config")) {
                        Map<String, Object> dbRuleToAction = (Map<String, Object>) ((Map<String, Object>) dbIngressConfig.get("ingress_config")).get("rule_to_action");

                        if (dbRuleToAction != null) {
                            // Iterate through resultRuleToAction and remove keys from dbMap if value is 0
                            for (String key : resultRuleToAction.keySet()) {
                                if (resultRuleToAction.get(key) instanceof Integer && (Integer) resultRuleToAction.get(key) == 0) {
                                    dbRuleToAction.remove(key); // Remove from dbMap
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    @Override
    public ResponseEntity<Object> updateIngressConfig(IngressConfigDTO deviceBaseDTO) {
        Map<String, Object> sflowParams = deviceBaseDTO.getIngressParams();
        ResponseEntity<String> response = null;
        String prefix = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getIngressConfig(deviceBaseDTO);
            Map<String, Object> mapRequest = deviceBaseDTO.toMap();
            Map<String, Object> rootMap = new HashMap<>();

            for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                // Remove the leading slash and split the key by "/"
                String[] keys = entry.getKey().replaceFirst("/", "").split("/");

                Map<String, Object> currentMap = rootMap;

                // Iterate through keys, creating nested maps as needed
                for (int i = 0; i < keys.length - 1; i++) {
                    String key = keys[i];

                    // Navigate or create a nested map
                    if (!currentMap.containsKey(key) || !(currentMap.get(key) instanceof Map)) {
                        currentMap.put(key, new HashMap<String, Object>());
                    }
                    currentMap = (Map<String, Object>) currentMap.get(key);
                }

                // Set the value at the final key in the nested structure
                currentMap.put(keys[keys.length - 1], entry.getValue());
            }
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/ingress_group/config";

            for (String key : sflowParams.keySet()) {
                if (key.contains("/")) {
                    // Split the key to extract the prefix (e.g., "C1" from "C1/Sflow Counters Enable")
                    prefix = key.split("/")[0]; // This gets the part before the first slash
                    url += "/" + prefix; // Append the prefix to the URL
                    break; // Exit after finding the first match
                }
            }
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());

                if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                    Optional<IngressEntity> existingIngressOpt = ingressRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                    IngressEntity ingress;

                    if (existingIngressOpt.isPresent()) {
                        ingress = existingIngressOpt.get();
                    } else {
                        ingress = new IngressEntity();
                        ingress.setDeviceId(deviceBaseDTO.getDeviceId());
                    }

                    Map<String, Object> mapFromDb = (Map<String, Object>) ingress.getConfig();
                    Map<String, Object> ruleToActionValues = extractRuleToAction(rootMap);

                    if (!ruleToActionValues.isEmpty()) {
                        Optional<RuleToActionEntity> ruleToActionEntity = ruleToActionRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                        RuleToActionEntity ruleToAction;

                        if (ruleToActionEntity.isPresent()) {
                            ruleToAction = ruleToActionEntity.get();
                        } else {
                            ruleToAction = new RuleToActionEntity();
                            ruleToAction.setDeviceId(deviceBaseDTO.getDeviceId());
                        }
                        Map<String, Object> dbmap = (Map<String, Object>) ruleToAction.getConfig();
                        dbmap = mergeRuleToActionValues(dbmap, ruleToActionValues, prefix);
                        ruleToAction.setConfig(dbmap);
                        ruleToActionRepository.save(ruleToAction);
                    }
                    mapFromDb = dbPatchMapping(prefix, rootMap, mapFromDb);
                    ingress.setConfig(mapFromDb);
                    ingressRepository.save(ingress);
                    return ResponseEntity
                            .status(200)
                            .body(new BaseResponseDTO("Update successful", 200));
                } else {
                    return ResponseEntity
                            .status(response.getStatusCode().value())
                            .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
                }
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    private Map<String, Object> mergeRuleToActionValues(Map<String, Object> dbMap, Map<String, Object> ruleToActionValues, String prefix) {
        // Check if the DB map already has the prefix (like IG2)
        if (dbMap.containsKey(prefix)) {
            Map<String, Object> existingIngressConfig = (Map<String, Object>) ((Map<String, Object>) dbMap.get(prefix)).get("ingress_config");
            Map<String, Object> newIngressConfig = (Map<String, Object>) ruleToActionValues.get("ingress_config");

            // Get existing rule_to_action and new rule_to_action
            Map<Integer, Integer> existingRuleToAction = (Map<Integer, Integer>) existingIngressConfig.get("rule_to_action");
            Map<Integer, Integer> newRuleToAction = (Map<Integer, Integer>) newIngressConfig.get("rule_to_action");

            // Ensure that the existing map is not null
            if (existingRuleToAction == null) {
                existingRuleToAction = new HashMap<>();
            }

            // Merge new rule_to_action into the existing one
            existingRuleToAction.putAll(newRuleToAction);
            existingIngressConfig.put("rule_to_action", existingRuleToAction);

            // Update the ingress config in the DB map
            ((Map<String, Object>) dbMap.get(prefix)).put("ingress_config", existingIngressConfig);
        } else {
            // If the prefix does not exist, add the new rule_to_action directly
            dbMap.put(prefix, ruleToActionValues);
        }
        return dbMap;
    }

    /* extract rule to action to store it in ruletoaction collection
    private Map<String, Object> extractRuleToAction1(Map<String, Object> map) {
        Map<String, Object> result = new HashMap<>();

        // Check if the map contains the "ingress_config" directly
        if (map.containsKey("ingress_config")) {
            Map<String, Object> ingressConfig = (Map<String, Object>) map.get("ingress_config");

            // Check if "rule_to_action" exists within "ingress_config"
            if (ingressConfig.containsKey("rule_to_action")) {
                Map<String, Object> ruleToAction = (Map<String, Object>) ingressConfig.get("rule_to_action");

                // Wrap it in "ingress_config" and add to the result
                Map<String, Object> wrappedIngressConfig = new HashMap<>();
                wrappedIngressConfig.put("rule_to_action", ruleToAction);

                result.put("ingress_config", wrappedIngressConfig);
            }
        }
        return result;
    } */

    private Map<String, Object> extractRuleToAction(Map<String, Object> map) {
        Map<String, Object> result = new HashMap<>();

        // Case 1: Direct structure with "ingress_config"
        if (map.containsKey("ingress_config")) {
            Map<String, Object> ingressConfig = (Map<String, Object>) map.get("ingress_config");

            // Check if "rule_to_action" exists within "ingress_config"
            if (ingressConfig.containsKey("rule_to_action")) {
                Map<String, Object> ruleToAction = (Map<String, Object>) ingressConfig.get("rule_to_action");

                // Wrap it in "ingress_config" and add to the result
                Map<String, Object> wrappedIngressConfig = new HashMap<>();
                wrappedIngressConfig.put("rule_to_action", ruleToAction);

                result.put("ingress_config", wrappedIngressConfig);
                return result; // Return immediately since this is a direct structure
            }
        }

        // Case 2: Nested structure with multiple keys (like IG1)
        for (Map.Entry<String, Object> entry : map.entrySet()) {
            Object value = entry.getValue();

            if (value instanceof Map) {
                Map<String, Object> nestedMap = (Map<String, Object>) value;

                // Check if nestedMap contains "ingress_config"
                if (nestedMap.containsKey("ingress_config")) {
                    Map<String, Object> ingressConfig = (Map<String, Object>) nestedMap.get("ingress_config");

                    // Check if "rule_to_action" exists within "ingress_config"
                    if (ingressConfig.containsKey("rule_to_action")) {
                        Map<String, Object> ruleToAction = (Map<String, Object>) ingressConfig.get("rule_to_action");

                        // Wrap it in "ingress_config" and add to the result
                        Map<String, Object> wrappedIngressConfig = new HashMap<>();
                        wrappedIngressConfig.put("rule_to_action", ruleToAction);

                        Map<String, Object> wrappedEntry = new HashMap<>();
                        wrappedEntry.put("ingress_config", wrappedIngressConfig);

                        result.put(entry.getKey(), wrappedEntry);
                        return result; // Return immediately since this is the nested structure
                    }
                }
            }
        }
        return result;
    }

    @Override
    public ResponseEntity<Object> updateInterfacesConfig(InterfaceConfigDTO deviceBaseDTO) {
        Map<String, Object> sflowParams = deviceBaseDTO.getInterfaceParams();
        ResponseEntity<String> response = null;
        String prefix = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getInterfaceConfig(deviceBaseDTO);
            Map<String, Object> mapRequest = deviceBaseDTO.toMap();
            Map<String, Object> rootMap = new HashMap<>();

            for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                // Remove the leading slash and split the key by "/"
                String[] keys = entry.getKey().replaceFirst("/", "").split("/");

                Map<String, Object> currentMap = rootMap;

                // Iterate through keys, creating nested maps as needed
                for (int i = 0; i < keys.length - 1; i++) {
                    String key = keys[i];

                    // Navigate or create a nested map
                    if (!currentMap.containsKey(key) || !(currentMap.get(key) instanceof Map)) {
                        currentMap.put(key, new HashMap<String, Object>());
                    }
                    currentMap = (Map<String, Object>) currentMap.get(key);
                }

                // Set the value at the final key in the nested structure
                currentMap.put(keys[keys.length - 1], entry.getValue());
            }
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/ingress_group/config";

            for (String key : sflowParams.keySet()) {
                if (key.contains("/")) {
                    // Split the key to extract the prefix (e.g., "C1" from "C1/Sflow Counters Enable")
                    prefix = key.split("/")[0]; // This gets the part before the first slash
                    url += "/" + prefix; // Append the prefix to the URL
                    break; // Exit after finding the first match
                }
            }
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());

                if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                    Optional<InterfaceEntity> existingIngressOpt = interfaceRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                    InterfaceEntity interfaceEntity;

                    if (existingIngressOpt.isPresent()) {
                        interfaceEntity = existingIngressOpt.get();
                    } else {
                        interfaceEntity = new InterfaceEntity();
                        interfaceEntity.setDeviceId(deviceBaseDTO.getDeviceId());
                    }
                    Map<String, Object> mapFromDb = (Map<String, Object>) interfaceEntity.getConfig();
                    mapFromDb = dbPatchMapping(prefix, rootMap, mapFromDb);
                    interfaceEntity.setConfig(mapFromDb);
                    interfaceRepository.save(interfaceEntity);
                    return ResponseEntity
                            .status(200)
                            .body(new BaseResponseDTO("Update successful", 200));
                } else {
                    return ResponseEntity
                            .status(response.getStatusCode().value())
                            .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
                }
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateIngressStat(IngressStatDTO deviceBaseDTO) {
        Map<String, Object> sflowParams = deviceBaseDTO.getIngressParams();
        ResponseEntity<String> response = null;
        String prefix = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getIngressStat(deviceBaseDTO);
            Map<String, Object> mapRequest = deviceBaseDTO.toMap();
            Map<String, Object> rootMap = new HashMap<>();

            for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                // Remove the leading slash and split the key by "/"
                String[] keys = entry.getKey().replaceFirst("/", "").split("/");

                Map<String, Object> currentMap = rootMap;

                // Iterate through keys, creating nested maps as needed
                for (int i = 0; i < keys.length - 1; i++) {
                    String key = keys[i];

                    // Navigate or create a nested map
                    if (!currentMap.containsKey(key) || !(currentMap.get(key) instanceof Map)) {
                        currentMap.put(key, new HashMap<String, Object>());
                    }

                    currentMap = (Map<String, Object>) currentMap.get(key);
                }

                // Set the value at the final key in the nested structure
                currentMap.put(keys[keys.length - 1], entry.getValue());
            }
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/ingress_group/stat";

            for (String key : sflowParams.keySet()) {
                if (key.contains("/")) {
                    // Split the key to extract the prefix (e.g., "C1" from "C1/Sflow Counters Enable")
                    prefix = key.split("/")[0]; // This gets the part before the first slash
                    url += "/" + prefix; // Append the prefix to the URL
                    break; // Exit after finding the first match
                }
            }
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());

                if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                    Optional<IngressEntity> existingIngressOpt = ingressRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                    IngressEntity ingress;

                    if (existingIngressOpt.isPresent()) {
                        ingress = existingIngressOpt.get();
                    } else {
                        ingress = new IngressEntity();
                        ingress.setDeviceId(deviceBaseDTO.getDeviceId());
                    }
                    Map<String, Object> mapFromDb = (Map<String, Object>) ingress.getStat();
                    mapFromDb = dbPatchMapping(prefix, rootMap, mapFromDb);
                    ingress.setStat(mapFromDb);
                    ingressRepository.save(ingress);
                    return ResponseEntity
                            .status(200)
                            .body(new BaseResponseDTO("Update successful", 200));
                } else {
                    return ResponseEntity
                            .status(response.getStatusCode().value())
                            .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
                }
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateActionsConfig(ActionsConfigDTO deviceBaseDTO) {

        Map<String, Object> sflowParams = deviceBaseDTO.getActionsParams();
        ResponseEntity<String> response = null;
        String prefix = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getActionConfig(deviceBaseDTO);
            Map<String, Object> rootMap = new HashMap<>();

            for (Map<String, Object> patchEntry : mapPatchRequest) {
                String path = (String) patchEntry.get("path");
                Object value = patchEntry.get("value");

                // Remove leading slash and split by "/"
                String[] keys = path.replaceFirst("/", "").split("/");

                Map<String, Object> currentMap = rootMap;

                // Iterate through keys, creating nested maps as needed
                for (int i = 0; i < keys.length - 1; i++) {
                    String key = keys[i];

                    // Navigate or create a nested map
                    if (!currentMap.containsKey(key) || !(currentMap.get(key) instanceof Map)) {
                        currentMap.put(key, new HashMap<String, Object>());
                    }

                    currentMap = (Map<String, Object>) currentMap.get(key);
                }

                // Set the value at the final key in the nested structure
                currentMap.put(keys[keys.length - 1], value);
            }

            // Create URL and extract prefix from sflowParams
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/actions";

            for (String key : sflowParams.keySet()) {
                if (key.contains("/")) {
                    // Split the key to extract the prefix (e.g., "C1" from "C1/Sflow Counters Enable")
                    prefix = key.split("/")[0]; // This gets the part before the first slash
                    url += "/" + prefix; // Append the prefix to the URL
                    break; // Exit after finding the first match
                }
            }

            System.out.println("========url========: " + url);
            ObjectMapper objectMapper = new ObjectMapper();

            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            System.out.println("Generated Patch Payload: " + patchPayload);

            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());

                if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                    Optional<ActionsEntity> existingActionsOpt = actionsRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                    ActionsEntity actions;

                    if (existingActionsOpt.isPresent()) {
                        actions = existingActionsOpt.get();
                    } else {
                        actions = new ActionsEntity();
                        actions.setDeviceId(deviceBaseDTO.getDeviceId());
                    }
                    Map<String, Object> mapFromDb = (Map<String, Object>) actions.getConfig();
                    System.out.println("map from db : " + mapFromDb);

                    // Update database with nested map structure
                    mapFromDb = dbPatchMappings(prefix, rootMap, mapFromDb);
                    System.out.println("after mapping the values " + mapFromDb);
                    actions.setConfig(mapFromDb);
                    actionsRepository.save(actions);
                    return ResponseEntity
                            .status(200)
                            .body(new BaseResponseDTO("Update successful", 200));
                } else {
                    return ResponseEntity
                            .status(response.getStatusCode().value())
                            .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
                }
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));

        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }


//    @Override
//    public ResponseEntity<Object> updateActionsConfig(ActionsConfigDTO deviceBaseDTO) {
//        Map<String, Object> sflowParams = deviceBaseDTO.getActionsParams();
//        ResponseEntity<String> response = null;
//        String prefix = null;
//        try {
//            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getActionConfig(deviceBaseDTO);
////<<<<<<< HEAD
//            Map<String, Object> mapRequest = deviceBaseDTO.toMap();
//            Map<String, Object> rootMap = new HashMap<>();
//
//            for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
//                // Remove the leading slash and split the key by "/"
//                String[] keys = entry.getKey().replaceFirst("/", "").split("/");
//=======
//            System.out.println("map request value : " + mapPatchRequest);
//            Map<String, Object> rootMap = new HashMap<>();
//
//            for (Map<String, Object> patchEntry : mapPatchRequest) {
//                String path = (String) patchEntry.get("path");
//                Object value = patchEntry.get("value");
//
//                // Remove leading slash and split by "/"
//                String[] keys = path.replaceFirst("/", "").split("/");
//
//>>>>>>> dff68c7c7d2ee9c510f750ae4b19ec80b9bc8550
//                Map<String, Object> currentMap = rootMap;
//                // Iterate through keys, creating nested maps as needed
//                for (int i = 0; i < keys.length - 1; i++) {
//                    String key = keys[i];
//                    // Navigate or create a nested map
//                    if (!currentMap.containsKey(key) || !(currentMap.get(key) instanceof Map)) {
//                        currentMap.put(key, new HashMap<String, Object>());
//                    }
//                    currentMap = (Map<String, Object>) currentMap.get(key);
//                }
//
//                // Set the value at the final key in the nested structure
//                currentMap.put(keys[keys.length - 1], value);
//            }
//
//            // Create URL and extract prefix from sflowParams
//            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/actions";
//
//            for (String key : sflowParams.keySet()) {
//                if (key.contains("/")) {
//                    // Split the key to extract the prefix (e.g., "C1" from "C1/Sflow Counters Enable")
//                    prefix = key.split("/")[0]; // This gets the part before the first slash
//                    url += "/" + prefix; // Append the prefix to the URL
//                    break; // Exit after finding the first match
//                }
//            }
//            ObjectMapper objectMapper = new ObjectMapper();
//            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
//            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
//                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
//
//                if (response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
//                    Optional<ActionsEntity> existingActionsOpt = actionsRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
//                    ActionsEntity actions;
//
//                    if (existingActionsOpt.isPresent()) {
//                        actions = existingActionsOpt.get();
//                    } else {
//                        actions = new ActionsEntity();
//                        actions.setDeviceId(deviceBaseDTO.getDeviceId());
//                    }
//                    Map<String, Object> mapFromDb = (Map<String, Object>) actions.getConfig();
//<<<<<<< HEAD
//=======
//                    System.out.println("map from db : " + mapFromDb);
//
//                    // Update database with nested map structure
//>>>>>>> dff68c7c7d2ee9c510f750ae4b19ec80b9bc8550
//                    mapFromDb = dbPatchMappings(prefix, rootMap, mapFromDb);
//                    actions.setConfig(mapFromDb);
//                    actionsRepository.save(actions);
//                    return ResponseEntity.ok(new BaseResponseDTO("Update successful", 200));
//                } else {
//                    return ResponseEntity.status(response.getStatusCode()).body("Update failed");
//                }
//            }
//            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
//<<<<<<< HEAD
//=======
//
//>>>>>>> dff68c7c7d2ee9c510f750ae4b19ec80b9bc8550
//        } catch (HttpClientErrorException e) {
//            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
//            throw e;
//        } catch (JsonProcessingException e) {
//            throw new RuntimeException(e);
//        }
//    }



//    @Override
//    public ResponseEntity<Object> updateActionsConfig(ActionsConfigDTO deviceBaseDTO) {
//
//        System.out.println("======SflowConfigDTO=======" + deviceBaseDTO);
//
//        Map<String, Object> sflowParams = deviceBaseDTO.getActionsParams();
//
//        System.out.println("=======params==========" + sflowParams);
//        ResponseEntity<String> response = null;
//        String prefix = null;
//        try {
//            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getActionConfig(deviceBaseDTO);
//            System.out.println("map request value : " + mapPatchRequest);
//            Map<String, Object> mapRequest = deviceBaseDTO.toMap();
//            System.out.println("map request : " + mapRequest);
//            Map<String, Object> rootMap = new HashMap<>();
//
//            for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
//                // Remove the leading slash and split the key by "/"
//                String[] keys = entry.getKey().replaceFirst("/", "").split("/");
//
//                Map<String, Object> currentMap = rootMap;
//
//                // Iterate through keys, creating nested maps as needed
//                for (int i = 0; i < keys.length - 1; i++) {
//                    String key = keys[i];
//
//                    // Navigate or create a nested map
//                    if (!currentMap.containsKey(key) || !(currentMap.get(key) instanceof Map)) {
//                        currentMap.put(key, new HashMap<String, Object>());
//                    }
//
//                    currentMap = (Map<String, Object>) currentMap.get(key);
//                }
//
//                // Set the value at the final key in the nested structure
//                currentMap.put(keys[keys.length - 1], entry.getValue());
//            }
//            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/actions";
//
//            for (String key : sflowParams.keySet()) {
//                if (key.contains("/")) {
//                    // Split the key to extract the prefix (e.g., "C1" from "C1/Sflow Counters Enable")
//                    prefix = key.split("/")[0]; // This gets the part before the first slash
//                    url += "/" + prefix; // Append the prefix to the URL
//                    break; // Exit after finding the first match
//                }
//            }
//
//            System.out.println("========url========: " + url);
//            ObjectMapper objectMapper = new ObjectMapper();
//
//            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
//            System.out.println("Generated Patch Payload: " + patchPayload);
//
//            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
//                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
//
//                if (response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
//                    Optional<ActionsEntity> existingActionsOpt = actionsRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
//                    ActionsEntity actions;
//
//                    if (existingActionsOpt.isPresent()) {
//                        actions = existingActionsOpt.get();
//                    } else {
//                        actions = new ActionsEntity();
//                        actions.setDeviceId(deviceBaseDTO.getDeviceId());
//                    }
//                    Map<String, Object> mapFromDb = (Map<String, Object>) actions.getConfig();
//                    System.out.println("map from db : " + mapFromDb);
//
//
//                    mapFromDb = dbPatchMappings(prefix, rootMap, mapFromDb);
//                    System.out.println("after mapping the values " + mapFromDb);
//                    actions.setConfig(mapFromDb);
//                    actionsRepository.save(actions);
//                    return ResponseEntity.ok(new BaseResponseDTO("Update successful", 200));
//                } else {
//                    return ResponseEntity.status(response.getStatusCode()).body("Update failed");
//                }
//            }
//
//            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
//
//
//        } catch (HttpClientErrorException e) {
//            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
//            throw e;
//        } catch (JsonProcessingException e) {
//            throw new RuntimeException(e);
//        }
//    }

    private Map<String, Object> dbPatchMappings(String key, Map<String, Object> updatedValues, Map<String, Object> dbMap) {
        if (dbMap == null) {
            dbMap = new HashMap<>(); // Initialize dbMap if it is null
        }

        // Initialize the main entry in dbMap if it doesn't exist
        if (!dbMap.containsKey(key)) {
            dbMap.put(key, new HashMap<String, Object>());
        }

        Map<String, Object> dbInstance = (Map<String, Object>) dbMap.get(key);

        // Process each entry in updatedValues
        for (Map.Entry<String, Object> updatedEntry : updatedValues.entrySet()) {
            String compoundKey = updatedEntry.getKey();
            Object newValue = updatedEntry.getValue();

            // Split the compound key into parts based on "/"
            String[] keyParts = compoundKey.split("/");

            // Start from the dbInstance and traverse or create nested maps according to the key parts
            Map<String, Object> currentMap = dbInstance;
            for (int i = 0; i < keyParts.length; i++) {
                String part = keyParts[i].trim(); // Trim to avoid any accidental whitespace

                // If this is the last part, set the value
                if (i == keyParts.length - 1) {
                    currentMap.put(part, newValue);
                } else {
                    // If the map for this part doesn't exist, create it
                    currentMap.putIfAbsent(part, new HashMap<>());
                    currentMap = (Map<String, Object>) currentMap.get(part);
                }
            }
        }

        // Put the updated dbInstance back into dbMap
        dbMap.put(key, dbInstance);

        return dbMap;
    }



/*

    private Map<String, Object> dbPatchMappings(String key, Map<String, Object> updatedValues, Map<String, Object> dbMap) {
        if (dbMap == null) {
            dbMap = new HashMap<>(); // Initialize dbMap if it is null
        }

        if (dbMap.containsKey(key)) {
            Map<String, Object> dbInstance = (Map<String, Object>) dbMap.get(key);

            // Update each field in the dbInstance with values from the updatedValues
            for (Map.Entry<String, Object> updatedEntry : updatedValues.entrySet()) {
                String field = updatedEntry.getKey();
                Object newValue = updatedEntry.getValue();

                if (newValue instanceof Map && dbInstance.get(field) instanceof Map) {
                    Map<String, Object> nestedDbMap = (Map<String, Object>) dbInstance.get(field);
                    Map<String, Object> nestedUpdateMap = (Map<String, Object>) newValue;

                    // Recursively update the nested map
                    for (Map.Entry<String, Object> nestedEntry : nestedUpdateMap.entrySet()) {
                        String nestedField = nestedEntry.getKey();
                        Object nestedValue = nestedEntry.getValue();

                        if (nestedValue != null) {
                            nestedDbMap.put(nestedField, nestedValue);
                        }
                    }
                } else {
                    // Update non-map fields or overwrite if not null
                    if (newValue != null) {
                        dbInstance.put(field, newValue);
                    }
                }
            }

            // Put the updated instance back into dbMap (optional, as dbMap is reference)
            dbMap.put(key, dbInstance);
        } else {
            dbMap.put(key, updatedValues);
        }
        return dbMap;
    }
*/

    @Override
    public ResponseEntity<Object> setVideoIpManage(DnsConfigAgeDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getVideoIpManage(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/video_ip_manage/config/aging_time";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
                Optional<DnsEntity> existingDnsOpt = dnsRepository.findByDeviceId(configDTO.getDeviceId());
                DnsEntity dns;
                if (existingDnsOpt.isPresent()) {
                    dns = existingDnsOpt.get();
                } else {
                    dns = new DnsEntity();
                    dns.setDeviceId(configDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) dns.getConfig_agingtime();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                dns.setConfig_domain(mapFromDb);
                dnsRepository.save(dns);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setTcpReassStat(TcpReassStatDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getTcpReassStat(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/elag/stat";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            return ResponseEntity.ok(status);
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    private Page<DevicesEntity> getVariablesDevicePagination(PaginationDTO paginationDTO, Pageable paging, boolean isValid) {
        Page<DevicesEntity> newDevicesEntityList = null;

        return newDevicesEntityList;
    }

    private Page<AdvanceDeviceEntity> getVariablesPagination(PaginationDTO paginationDTO, Pageable paging, boolean isValid) {
        Page<AdvanceDeviceEntity> newDevicesEntityList = null;
        Long reachableCount = 0L, unReachableCount = 0L;
        List<String> validOsVerionList = Arrays.asList("sonic", "ocnos", "goldstone", "registered", "OCTEONTX");

        return newDevicesEntityList;
    }

    @Override
    public ResponseEntity<Object> setSflowConfig(SflowConfigDTO configureSflowConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getConfig(configureSflowConfigDTO);
            String url = "https://" + configureSflowConfigDTO.getDeviceId() + ":2020/rest/v1/sflow/config";
            response = getDeviceConnect(mapRequest, configureSflowConfigDTO.getIsUpdate(), url, configureSflowConfigDTO.getDeviceId());
            String status = response.getBody();
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> getLogin(String deviceId) {
        try {
            serverApplication.disableSSLVerification();
            restTemplate.postForObject("https://" + deviceId + ":2020/rest/v1/login?username=admin&password=passok", null, String.class);
            //return "Success Login";
        } catch (Exception e) {
            LOGGER.error("Error while getting Login into device: " + deviceId, e);
        }
        return ResponseEntity.ok(deviceId);
    }

    @Override
    public ResponseEntity<Object> setSflowConfigInterface(SflowConfigInterfaceDTO sflowConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getInterfaceConfig(sflowConfigDTO);
            String url = "https://" + sflowConfigDTO.getDeviceId() + ":2020/rest/v1/sflow/config/" + sflowConfigDTO.getInterfaceId();
            response = getDeviceConnect(mapRequest, sflowConfigDTO.getIsUpdate(), url, sflowConfigDTO.getDeviceId());
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<Object> setSflowStatInterface(ConfigSflowStatInterface sflowStatDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getInterfaceStat(sflowStatDTO);
            String url = "https://" + sflowStatDTO.getDeviceId() + ":2020/rest/v1/sflow/stat/" + sflowStatDTO.getInterfaceId();
            response = getDeviceConnect(mapRequest, sflowStatDTO.getIsUpdate(), url, sflowStatDTO.getDeviceId());
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<Object> setNetflowConfig(NetflowConfigDTO netflowConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getNetflowConfig(netflowConfigDTO);
            String url = "https://" + netflowConfigDTO.getDeviceId() + ":2020/rest/v1/netflow/config";
            response = getDeviceConnect(mapRequest, netflowConfigDTO.getIsUpdate(), url, netflowConfigDTO.getDeviceId());
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }


    private ResponseEntity<String> getDeviceConnect(Map<String, Object> mapRequest, Boolean isUpdate, String url, String deviceId) {
        System.out.println("url " + url);
        System.out.println(" payload " + mapRequest);
        ResponseEntity<String> response = null;
        String status;
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(mapRequest), headers);
        try {
            if (isUpdate != null && isUpdate) {
                String login = advanceCommonUtils.getUserLogin(deviceId);
                response = restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);
            } else {
                String login = advanceCommonUtils.getUserLogin(deviceId);
                response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
            }
        }catch (HttpClientErrorException | HttpServerErrorException e) {
            return ResponseEntity.status(e.getStatusCode().value()).body((e.getStatusText()));
        }
        System.out.println("response " + response);
        return response;
    }

    private ResponseEntity<String> getDeviceConnects(Map<String, Object> mapRequest, Boolean isUpdate, String url, String deviceId) {
        System.out.println("url " + url);
        System.out.println("payload " + mapRequest);
        ResponseEntity<String> response = null;

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(mapRequest), headers);

        try {
            if (isUpdate != null && isUpdate) {
                advanceCommonUtils.getUserLogin(deviceId);
                response = restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);
            } else {
                advanceCommonUtils.getUserLogin(deviceId);
                response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
            }
        } catch (HttpClientErrorException | HttpServerErrorException e) {
            return ResponseEntity.status(e.getStatusCode().value()).body(e.getStatusText());
        }
        System.out.println("response " + response);
        return response;
    }

/*

    @Override
    public ResponseEntity<Object> setActionsConfig(ActionsConfigDTO actionsConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = actionsConfigDTO.toPutMap();
            String url = "https://" + actionsConfigDTO.getDeviceId() + ":2020/rest/v1/actions";
            response = getDeviceConnect(mapRequest, actionsConfigDTO.getIsUpdate(), url, actionsConfigDTO.getDeviceId());
            System.out.println("response valuye"+response);
            String status = response.getBody();
            System.out.println("respose body"+response.getBody() + "," +response.getStatusCode());
            if (response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
                Optional<ActionsEntity> existingActionsOpt = actionsRepository.findByDeviceId(actionsConfigDTO.getDeviceId());
                System.out.println("actions inside");
                ActionsEntity actions;
                if (existingActionsOpt.isPresent()) {
                    actions = existingActionsOpt.get();
                } else {
                    actions = new ActionsEntity();
                    actions.setDeviceId(actionsConfigDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) actions.getConfig();
                mapFromDb = dbMappings(mapRequest,mapFromDb);
                actions.setConfig(mapFromDb);
                actionsRepository.save(actions);
                return ResponseEntity.ok(status);
            }
            return ResponseEntity.ok(status);
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }
*/

    public ResponseEntity<Object> setActionsConfig(ActionsConfigDTO actionsConfigDTO) {
        ResponseEntity<String> response;
        ObjectMapper objectMapper = new ObjectMapper(); // Ensure proper Jackson instance

        try {
            // Convert DTO to map
            Map<String, Object> mapRequest = actionsConfigDTO.toPutMap();
            System.out.println("=== Map Request ===: " + mapRequest);

            // Serialize the map to JSON for debugging
            try {
                String requestJson = objectMapper.writeValueAsString(mapRequest);
                System.out.println("=== JSON Payload Sent to Device ===: " + requestJson);
            } catch (JsonProcessingException e) {
                System.err.println("Error serializing map to JSON: " + e.getMessage());
                e.printStackTrace();
                throw new RuntimeException("Failed to process JSON", e);
            }

            // REST API call
            String url = "https://" + actionsConfigDTO.getDeviceId() + ":2020/rest/v1/actions";
            response = getDeviceConnect(mapRequest, actionsConfigDTO.getIsUpdate(), url, actionsConfigDTO.getDeviceId());
            System.out.println("=== Response ===: " + response);

            // Check response status
            String status = response.getBody();
            System.out.println("=== Response Body ===: " + status + ", " + response.getStatusCode());

            if (response != null && response.getStatusCode() == HttpStatus.OK ||
                    response.getStatusCode() == HttpStatus.NO_CONTENT ||
                    response.getStatusCode() == HttpStatus.CREATED) {

                // Update database with new config
                Optional<ActionsEntity> existingActionsOpt = actionsRepository.findByDeviceId(actionsConfigDTO.getDeviceId());
                ActionsEntity actions = existingActionsOpt.orElseGet(() -> {
                    ActionsEntity newActions = new ActionsEntity();
                    newActions.setDeviceId(actionsConfigDTO.getDeviceId());
                    return newActions;
                });

                // Map database config
                Map<String, Object> mapFromDb = (Map<String, Object>) actions.getConfig();
                mapFromDb = dbMappingsaction(mapRequest, mapFromDb);
                actions.setConfig(mapFromDb);

                // Save updated config to database
                actionsRepository.save(actions);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));

        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            return ResponseEntity.status(e.getStatusCode()).body(e.getResponseBodyAsString());
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Unexpected error occurred: " + e.getMessage());
        }
    }

    private Map<String, Object> dbMappingsaction(Map<String, Object> mapRequest, Map<String, Object> mapFromDb) {
        // Merge or map database configurations (mock example)
        if (mapFromDb == null) {
            return mapRequest;
        }
        mapFromDb.putAll(mapRequest); // Simple merge logic
        return mapFromDb;
    }

    private ResponseEntity<String> newConfigConnect(Map<String, Object> mapRequest, String url, String deviceId, Boolean isUpdate) {
        ResponseEntity<String> response = null;
        String status;
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(mapRequest), headers);
        String login = advanceCommonUtils.getUserLogin(deviceId);
        if (Boolean.TRUE.equals(isUpdate)) {
            response = restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);
        } else {
            response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
        }
        return response;
    }

    @Override
    public ResponseEntity<Object> setTcpEncapConfigServers(TcpEncapConfigServerDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = configDTO.toPutMap();
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/tcp_encap/config/servers";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<TcpEncapEntity> existingtcpencapOpt = tcpEncapRepository.findByDeviceId(configDTO.getDeviceId());
                TcpEncapEntity tcpencap;
                if (existingtcpencapOpt.isPresent()) {
                    tcpencap = existingtcpencapOpt.get();
                } else {
                    tcpencap = new TcpEncapEntity();
                    tcpencap.setDeviceId(configDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) tcpencap.getConfig_servers();
                mapFromDb = dbMaps(mapRequest, mapFromDb);
                tcpencap.setConfig_servers(mapFromDb);
                tcpEncapRepository.save(tcpencap);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }


    private Map<String, Object> dbMaps(Map<String, Object> updatedMap, Map<String, Object> dbMap) {
        if (dbMap == null) {
            dbMap = new HashMap<>(); // Initialize dbMap if it’s null
        }

        if (updatedMap == null) {
            return dbMap;
        }

        for (Map.Entry<String, Object> entry : updatedMap.entrySet()) {
            String key = entry.getKey();
            Object updatedValue = entry.getValue();

            if (updatedValue instanceof Map) {
                Map<String, Object> updatedValues = (Map<String, Object>) updatedValue;

                if (dbMap.containsKey(key)) {
                    Object dbValue = dbMap.get(key);
                    if (dbValue instanceof Map) {
                        Map<String, Object> dbInstance = (Map<String, Object>) dbValue;
                        for (Map.Entry<String, Object> updatedEntry : updatedValues.entrySet()) {
                            String field = updatedEntry.getKey();
                            Object newValue = updatedEntry.getValue();
                            if (newValue != null) {
                                dbInstance.put(field, newValue);
                            }
                        }
                    } else {
                        System.out.println("Warning: Expected a Map in dbMap for key " + key + ", but found a different type.");
                    }
                } else {
                    dbMap.put(key, updatedValues);
                }
            } else if (updatedValue instanceof List) {
                List<?> updatedList = (List<?>) updatedValue;
                List<Map<String, Object>> mergedList = new ArrayList<>();

                for (Object item : updatedList) {
                    if (item instanceof Map) {
                        Map<String, Object> newMap = new HashMap<>((Map<String, Object>) item);
                        mergedList.add(newMap);
                    } else {
                        System.out.println("Warning: Skipping non-map item in list for key " + key);
                    }
                }

                if (dbMap.get(key) instanceof List) {
                    List<?> existingList = (List<?>) dbMap.get(key);
                    if (!existingList.isEmpty() && existingList.get(0) instanceof Map) {
                        mergedList.addAll((List<Map<String, Object>>) existingList);
                    }
                }
                dbMap.put(key, mergedList);
            } else {
                System.out.println("Warning: Skipping key " + key + " as it contains an unsupported type.");
            }
        }
        return dbMap;
    }

    @Override
    public ResponseEntity<Object> setTcpEncapConfigIntf(TcpEncapConfigIntfDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = configDTO.toPutMap();
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/tcp_encap/config/intf";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<TcpEncapEntity> existingtcpencapOpt = tcpEncapRepository.findByDeviceId(configDTO.getDeviceId());
                TcpEncapEntity tcpencap;
                if (existingtcpencapOpt.isPresent()) {
                    tcpencap = existingtcpencapOpt.get();
                } else {
                    tcpencap = new TcpEncapEntity();
                    tcpencap.setDeviceId(configDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) tcpencap.getConfig_intf();
                mapFromDb = dbMapping(mapRequest, mapFromDb);
                tcpencap.setConfig_intf(mapFromDb);
                tcpEncapRepository.save(tcpencap);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setTcpEncapStatServers(TcpEncapStatServersListDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getTcpEncapStatServers(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/tcp_encap/stat/servers";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                return ResponseEntity.ok(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), response.getStatusCodeValue()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setTcpEncapStatIntf(TcpEncapStatIntfListDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getTcpEncapStatIntf(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/tcp_encap/stat/intf";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setTcpIpStackConfig(TcpIpConfigDTO tcpipConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = tcpipConfigDTO.toPutMap();
            String url = "https://" + tcpipConfigDTO.getDeviceId() + ":2020/rest/v1/tcpip_stack/config";
            response = getDeviceConnect(mapRequest, tcpipConfigDTO.getIsUpdate(), url, tcpipConfigDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<TcpipStackEntity> existingtcpipOpt = tcpipStackRepository.findByDeviceId(tcpipConfigDTO.getDeviceId());
                TcpipStackEntity tcpip;
                if (existingtcpipOpt.isPresent()) {
                    tcpip = existingtcpipOpt.get();
                } else {
                    tcpip = new TcpipStackEntity();
                    tcpip.setDeviceId(tcpipConfigDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) tcpip.getConfig();
                mapFromDb = dbMapping(mapRequest, mapFromDb);
                tcpip.setConfig(mapFromDb);
                tcpipStackRepository.save(tcpip);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setTcpIpStackGlobal(TcpIpGlobalCfgDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getTcpIpStackGlobal(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/tcpip_stack/globalcfg";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<TcpipStackEntity> existingGreOpt = tcpipStackRepository.findByDeviceId(configDTO.getDeviceId());
                TcpipStackEntity tcpip;
                if (existingGreOpt.isPresent()) {
                    tcpip = existingGreOpt.get();
                } else {
                    tcpip = new TcpipStackEntity();
                    tcpip.setDeviceId(configDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) tcpip.getGlobalcfg();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                tcpip.setGlobalcfg(mapFromDb);
                tcpipStackRepository.save(tcpip);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setDnsSync(DnsSyncDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getDnsSync(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/video_ip_manage/config";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful",200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setFlowRegexConfig(FlowRegexConfigDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getFlowRegexConfig(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/flow_regex/config";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<FlowRegexEntity> existingTcpReassOpt = flowRegexRepository.findByDeviceId(configDTO.getDeviceId());
                FlowRegexEntity flowRegex;
                if (existingTcpReassOpt.isPresent()) {
                    flowRegex = existingTcpReassOpt.get();
                } else {
                    flowRegex = new FlowRegexEntity();
                    flowRegex.setDeviceId(configDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) flowRegex.getConfig();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                flowRegex.setConfig(mapFromDb);
                flowRegexRepository.save(flowRegex);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setGtpv2Config(Gtpv2ConfigDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getGtpv2Config(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/gtpv2/config";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<Gtpv2Entity> existingGreOpt = gtpv2Repository.findByDeviceId(configDTO.getDeviceId());
                Gtpv2Entity gtpv2;
                if (existingGreOpt.isPresent()) {
                    gtpv2 = existingGreOpt.get();
                } else {
                    gtpv2 = new Gtpv2Entity();
                    gtpv2.setDeviceId(configDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) gtpv2.getConfig();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                gtpv2.setConfig(mapFromDb);
                gtpv2Repository.save(gtpv2);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setSfrsyslogConfig(SfrsyslogConfigDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getSfrsyslogConfig(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/sfrsyslog/config";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            } else {
                return ResponseEntity
                        .status(response.getStatusCode().value())
                        .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
            }
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setSipConfig(SipConfigDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getSipConfig(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/sip/config";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<SipEntity> existingsipOpt = sipRepository.findByDeviceId(configDTO.getDeviceId());
                SipEntity sip;
                if (existingsipOpt.isPresent()) {
                    sip = existingsipOpt.get();
                } else {
                    sip = new SipEntity();
                    sip.setDeviceId(configDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) sip.getConfig();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                sip.setConfig(mapFromDb);
                sipRepository.save(sip);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setGreConfig(GreConfigDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getGreConfig(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/gre/config";
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<GreEntity> existingGreOpt = greRepository.findByDeviceId(configDTO.getDeviceId());
                GreEntity gre;
                if (existingGreOpt.isPresent()) {
                    gre = existingGreOpt.get();
                } else {
                    gre = new GreEntity();
                    gre.setDeviceId(configDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) gre.getConfig();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                gre.setConfig(mapFromDb);
                greRepository.save(gre);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

//    @Override
//    public ResponseEntity<Object> addAclConfig(AclConfigDTO configDTO) {
//        ResponseEntity<String> response;
//        try {
//            Map<String, Object> mapRequest = mapPostUtils.getAclNewData(configDTO);
//            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/acl/config";
//            response = newConfigConnect(mapRequest, url, configDTO.getDeviceId(), Boolean.valueOf(configDTO.getIsUpdate()));
//            String status = response.getBody();
//            if (response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
//                Optional<AclEntity> existingAclOpt = aclRepository.findByDeviceId(configDTO.getDeviceId());
//                AclEntity acl;
//                if (existingAclOpt.isPresent()) {
//                    acl = existingAclOpt.get();
//                } else {
//                    acl = new AclEntity();
//                    acl.setDeviceId(configDTO.getDeviceId());
//                }
//                Map<String, Object> mapFromDb = (Map<String, Object>) acl.getConfig();
//                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
//                    Object innerMap = mapFromDb.get(entry.getKey());
//                    Object map = entry.getValue();
//                    innerMap = dbMappings((Map<String, Object>) map, (Map<String, Object>) innerMap);
//                    mapFromDb.put(entry.getKey(), innerMap);
//                }
//                acl.setConfig(mapFromDb);
//                aclRepository.save(acl);
//                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
//            }
//            return ResponseEntity.ok(status);
//        } catch (HttpClientErrorException e) {
//            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
//            throw e;
//        } catch (Exception e) {
//            System.err.println("Unexpected Error: " + e.getMessage());
//            throw e;
//        }
//    }

    @Override
    public ResponseEntity<Object> addAclConfig(AclConfigDTO configDTO) {
        ResponseEntity<String> response;
        try {
            // Generate request data
            Map<String, Object> mapRequest = mapPostUtils.getAclNewData(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/acl/config";

            // Connect to the external service
            response = getDeviceConnect(mapRequest, Boolean.valueOf(configDTO.getIsUpdate()), url, configDTO.getDeviceId());

            if (response != null && response.getStatusCode() == HttpStatus.OK ||
                    response.getStatusCode() == HttpStatus.NO_CONTENT ||
                    response.getStatusCode() == HttpStatus.CREATED) {

                Optional<AclConfigEntity> existingAclOpt = aclConfigRepository.findByDeviceId(configDTO.getDeviceId());
                AclConfigEntity acl = existingAclOpt.orElseGet(() -> {
                    AclConfigEntity newAcl = new AclConfigEntity();
                    newAcl.setDeviceId(configDTO.getDeviceId());
                    return newAcl;
                });

                // Safely retrieve or initialize config map
                Map<String, Object> mapFromDb = (Map<String, Object>) acl.getConfig();
                if (mapFromDb == null) {
                    mapFromDb = new HashMap<>();
                }

                // Merge the request data into the existing configuration
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    Object innerMap = mapFromDb.get(entry.getKey());
                    Object map = entry.getValue();

                    // Handle potential null values in the inner maps
                    if (innerMap == null) {
                        innerMap = new HashMap<>();
                    }

                    innerMap = dbMappings((Map<String, Object>) map, (Map<String, Object>) innerMap);
                    mapFromDb.put(entry.getKey(), innerMap);
                }

                // Save updated configuration to the database
                acl.setConfig(mapFromDb);
                aclConfigRepository.save(acl);

                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            // Handle HTTP errors
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            // Handle unexpected errors
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> addElagConfig(ElagConfigDTO elagConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = elagConfigDTO.toPutMap();
            String url = "https://" + elagConfigDTO.getDeviceId() + ":2020/rest/v1/elag/config";
            response = getDeviceConnect(mapRequest, elagConfigDTO.getIsUpdate(), url, elagConfigDTO.getDeviceId());
            String status = response.getBody();

            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
                Optional<ElagEntity> existingElagOpt = elagRepository.findByDeviceId(elagConfigDTO.getDeviceId());
                ElagEntity elag;
                if (existingElagOpt.isPresent()) {
                    elag = existingElagOpt.get();
                } else {
                    elag = new ElagEntity();
                    elag.setDeviceId(elagConfigDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) elag.getConfig();
                mapFromDb = dbMapping(mapRequest, mapFromDb);
                elag.setConfig(mapFromDb);
                elagRepository.save(elag);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

//    @Override
//    public ResponseEntity<Object> addSystemSysmode(SystemModeDTO configDTO) {
//        ResponseEntity<String> response;
//        try {
//            Map<String, Object> mapRequest = mapPostUtils.getSystemSysmodeData(configDTO);
//            String url = "https://"+ configDTO.getDeviceId() + ":2020/rest/v1/system/sysmode";
//            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
//            String status = response.getBody();
//
//            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
//                Optional<SystemEntity> existingElagOpt = systemRepository.findByDeviceId(configDTO.getDeviceId());
//                SystemEntity system;
//                if (existingElagOpt.isPresent()) {
//                    system = existingElagOpt.get();
//                } else {
//                    system = new SystemEntity();
//                    system.setDeviceId(configDTO.getDeviceId());
//                }
//                Map<String, Object> mapFromDb = (Map<String, Object>) system.getSysmode();
//                mapFromDb = dbMap(mapRequest, mapFromDb);
//                system.setSysmode(mapFromDb);
//                systemRepository.save(system);
//                return ResponseEntity.ok(new BaseResponseDTO("Updated Successfully", 200));
//            }
//            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), response.getStatusCodeValue()));
//        } catch (HttpClientErrorException e) {
//            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
//            return ResponseEntity.status(e.getStatusCode()).body(e.getResponseBodyAsString());
//        } catch (Exception e) {
//            System.err.println("Unexpected Error: " + e.getMessage());
//            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Unexpected Error: " + e.getMessage());
//        }
//    }

    @Override
    public ResponseEntity<Object> addSystemSysmode(SystemModeDTO configDTO) {
        ResponseEntity<String> response;
        try {
            // Convert DTO to a request map
            Map<String, Object> mapRequest = mapPostUtils.getSystemSysmodeData(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/system/sysmode";

            // Send request to the device
            response = getDeviceConnect(mapRequest, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();

            // Check the response status
            if (response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
                Optional<SystemEntity> existingSystemOpt = systemRepository.findByDeviceId(configDTO.getDeviceId());
                SystemEntity system;

                // Fetch or initialize the system entity
                if (existingSystemOpt.isPresent()) {
                    system = existingSystemOpt.get();
                } else {
                    system = new SystemEntity();
                    system.setDeviceId(configDTO.getDeviceId());
                }

                // Handle sysmode data
                Map<String, Object> mapFromDb = (Map<String, Object>) system.getSysmode();
                if (mapFromDb == null) {
                    mapFromDb = new HashMap<>();
                }

                // Merge the maps
                mapFromDb = dbMapforsystem(mapRequest, mapFromDb);

                // Save updated system data
                system.setSysmode(mapFromDb);
                systemRepository.save(system);
              //  return ResponseEntity.ok(status);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }

            //return ResponseEntity.ok(status);
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));

        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            return ResponseEntity.status(e.getStatusCode()).body(e.getResponseBodyAsString());
        }
    }

    private Map<String, Object> dbMapforsystem(Map<String, Object> updatedMap, Map<String, Object> dbMap) {
        if (dbMap == null) {
            dbMap = new HashMap<>();
        }

        for (Map.Entry<String, Object> entry : updatedMap.entrySet()) {
            String key = entry.getKey();
            Object updatedValue = entry.getValue();

            if (updatedValue == null) {
                // Handle null values by replacing with a default (e.g., empty string)
                dbMap.put(key, "");
                continue;
            }

            if (updatedValue instanceof Map) {
                // Recursively merge maps
                Map<String, Object> updatedValues = (Map<String, Object>) updatedValue;

                if (dbMap.containsKey(key)) {
                    Object dbValue = dbMap.get(key);
                    if (dbValue instanceof Map) {
                        Map<String, Object> dbInstance = (Map<String, Object>) dbValue;
                        for (Map.Entry<String, Object> updatedEntry : updatedValues.entrySet()) {
                            String field = updatedEntry.getKey();
                            Object newValue = updatedEntry.getValue();
                            if (newValue != null) {
                                dbInstance.put(field, newValue);
                            }
                        }
                    } else {
                        System.out.println("Warning: Expected a Map in dbMap for key " + key + ", but found a different type.");
                    }
                } else {
                    dbMap.put(key, updatedValues);
                }
            } else if (updatedValue instanceof List) {
                // Merge lists
                List<?> updatedList = (List<?>) updatedValue;
                List<Object> mergedList = new ArrayList<>();

                for (Object item : updatedList) {
                    if (item instanceof Map) {
                        mergedList.add(new HashMap<>((Map<String, Object>) item));
                    } else {
                        System.out.println("Warning: Skipping non-map item in list for key " + key);
                    }
                }

                if (dbMap.get(key) instanceof List) {
                    List<?> existingList = (List<?>) dbMap.get(key);
                    if (!existingList.isEmpty() && existingList.get(0) instanceof Map) {
                        mergedList.addAll((List<Map<String, Object>>) existingList);
                    }
                }

                dbMap.put(key, mergedList);
            } else if (updatedValue instanceof String || updatedValue instanceof Number || updatedValue instanceof Boolean) {
                // Directly add primitive types (String, Number, Boolean)
                dbMap.put(key, updatedValue);
            } else {
                // Log unsupported types
                System.out.println("Warning: Skipping key " + key + " as it contains an unsupported type: " + updatedValue.getClass().getName());
            }
        }
        return dbMap;
    }

    private Map<String, Object> dbMapping ( Map<String, Object> updatedMap,Map<String, Object> dbMap ){
        ObjectMapper objectMapper = new ObjectMapper();
        Map<String, Object> convertedMapRequest = new HashMap<>();

        for (Map.Entry<String, Object> entry : updatedMap.entrySet()) {
            String key = entry.getKey();
            Map<String, Object> updatedValues = (Map<String, Object>) entry.getValue();

            // Check if mapFromDb contains the key
            if (dbMap.containsKey(key)) {
                Map<String, Object> dbInstance = (Map<String, Object>) dbMap.get(key);

                // Update each field in the dbInstance with values from the updatedValues
                for (Map.Entry<String, Object> updatedEntry : updatedValues.entrySet()) {
                    String field = updatedEntry.getKey();
                    Object newValue = updatedEntry.getValue();

                    if (newValue instanceof Map && dbInstance.get(field) instanceof Map) {
                        Map<String, Object> nestedDbMap = (Map<String, Object>) dbInstance.get(field);
                        Map<String, Object> nestedUpdateMap = (Map<String, Object>) newValue;

                        // Recursively update the nested map
                        for (Map.Entry<String, Object> nestedEntry : nestedUpdateMap.entrySet()) {
                            String nestedField = nestedEntry.getKey();
                            Object nestedValue = nestedEntry.getValue();

                            if (nestedValue != null) {
                                nestedDbMap.put(nestedField, nestedValue);
                            }
                        }
                    } else {
                        // Update non-map fields or overwrite if not null
                        if (newValue != null) {
                            dbInstance.put(field, newValue);
                        }
                    }
                }
                dbMap.put(key, dbInstance);
            } else {
                dbMap.put(key, updatedValues);
            }
        }
        return dbMap;
    }
//
//    private Map<String, Object> dbMapping(Map<String, Object> updatedMap, Map<String, Object> dbMap) {
//        ObjectMapper objectMapper = new ObjectMapper();
//
//        for (Map.Entry<String, Object> entry : updatedMap.entrySet()) {
//            String key = entry.getKey();
//            Object updatedValue = entry.getValue();
//
//            // Check if the value is a map
//            if (updatedValue instanceof Map) {
//                Map<String, Object> updatedValues = (Map<String, Object>) updatedValue;
//
//                // Check if dbMap contains the key
//                if (dbMap.containsKey(key)) {
//                    Object dbValue = dbMap.get(key);
//
//                    if (dbValue instanceof Map) {
//                        Map<String, Object> dbInstance = (Map<String, Object>) dbValue;
//
//                        // Update fields in the dbInstance with values from the updatedValues
//                        for (Map.Entry<String, Object> updatedEntry : updatedValues.entrySet()) {
//                            String field = updatedEntry.getKey();
//                            Object newValue = updatedEntry.getValue();
//
//                            if (newValue instanceof Map && dbInstance.get(field) instanceof Map) {
//                                Map<String, Object> nestedDbMap = (Map<String, Object>) dbInstance.get(field);
//                                Map<String, Object> nestedUpdateMap = (Map<String, Object>) newValue;
//
//                                // Recursively update the nested map
//                                for (Map.Entry<String, Object> nestedEntry : nestedUpdateMap.entrySet()) {
//                                    String nestedField = nestedEntry.getKey();
//                                    Object nestedValue = nestedEntry.getValue();
//
//                                    if (nestedValue != null) {
//                                        nestedDbMap.put(nestedField, nestedValue);
//                                    }
//                                }
//                            } else {
//                                // Update non-map fields or overwrite if not null
//                                if (newValue != null) {
//                                    dbInstance.put(field, newValue);
//                                }
//                            }
//                        }
//                        dbMap.put(key, dbInstance);
//                    } else {
//                        // Overwrite if dbValue is not a map
//                        dbMap.put(key, updatedValues);
//                    }
//                } else {
//                    // Add new entry to dbMap
//                    dbMap.put(key, updatedValues);
//                }
//            } else {
//                // If the updatedValue is not a map, handle it appropriately (e.g., skip or log)
//                dbMap.put(key, updatedValue);
//            }
//        }
//        return dbMap;
//    }


    private Map<String, Object> dbMappings(Map<String, Object> updatedMap, Map<String, Object> dbMap) {
        // Check if dbMap is null and initialize it if necessary
        if (dbMap == null) {
            dbMap = new HashMap<>();
        }
        if (updatedMap == null) {
            System.out.println("Updated map is null, nothing to update.");
            return dbMap;
        }

        System.out.println("Map from db: " + dbMap);
        System.out.println("Values to map: " + updatedMap);

        // Loop through the updatedMap
        for (Map.Entry<String, Object> entry : updatedMap.entrySet()) {
            String key = entry.getKey();
            Map<String, Object> updatedValues = (Map<String, Object>) entry.getValue();
            System.out.println("Key & updated values: " + key + ", " + updatedValues);

            // Check if dbMap contains the key
            if (dbMap.containsKey(key)) {
                Map<String, Object> dbInstance = (Map<String, Object>) dbMap.get(key);

                // Update each field in the dbInstance with values from the updatedValues
                for (Map.Entry<String, Object> updatedEntry : updatedValues.entrySet()) {
                    String field = updatedEntry.getKey();
                    Object newValue = updatedEntry.getValue();

                    if (newValue instanceof Map && dbInstance.get(field) instanceof Map) {
                        Map<String, Object> nestedDbMap = (Map<String, Object>) dbInstance.get(field);
                        Map<String, Object> nestedUpdateMap = (Map<String, Object>) newValue;

                        // Recursively update the nested map
                        for (Map.Entry<String, Object> nestedEntry : nestedUpdateMap.entrySet()) {
                            String nestedField = nestedEntry.getKey();
                            Object nestedValue = nestedEntry.getValue();

                            if (nestedValue != null) {
                                nestedDbMap.put(nestedField, nestedValue);
                            }
                        }
                    } else {
                        // Update non-map fields or overwrite if not null
                        if (newValue != null) {
                            dbInstance.put(field, newValue);
                        }
                    }
                }

                // Put the updated instance back into dbMap (optional, as dbMap is reference)
                dbMap.put(key, dbInstance);
            } else {
                dbMap.put(key, updatedValues);
            }
        }
        System.out.println("After mapping, map from db: " + dbMap);
        return dbMap;
    }

    private Map<String, Object> dbMap(Map<String, Object> updatedMap, Map<String, Object> dbMap) {

        for (Map.Entry<String, Object> entry : updatedMap.entrySet()) {
            String key = entry.getKey();
            Object updatedValue = entry.getValue();

            if (updatedValue instanceof Map) {
                Map<String, Object> updatedValues = (Map<String, Object>) updatedValue;

                if (dbMap.containsKey(key)) {
                    Object dbValue = dbMap.get(key);
                    if (dbValue instanceof Map) {
                        Map<String, Object> dbInstance = (Map<String, Object>) dbValue;
                        for (Map.Entry<String, Object> updatedEntry : updatedValues.entrySet()) {
                            String field = updatedEntry.getKey();
                            Object newValue = updatedEntry.getValue();
                            if (newValue != null) {
                                dbInstance.put(field, newValue);
                            }
                        }
                    } else {
                        System.out.println("Warning: Expected a Map in dbMap for key " + key + ", but found a different type.");
                    }
                } else {
                    dbMap.put(key, updatedValues);
                }
            } else if (updatedValue instanceof List) {
                List<?> updatedList = (List<?>) updatedValue;
                List<Map<String, Object>> mergedList = new ArrayList<>();

                for (Object item : updatedList) {
                    if (item instanceof Map) {
                        Map<String, Object> newMap = new HashMap<>((Map<String, Object>) item);
                        mergedList.add(newMap);
                    } else {
                        System.out.println("Warning: Skipping non-map item in list for key " + key);
                    }
                }

                if (dbMap.get(key) instanceof List) {
                    List<?> existingList = (List<?>) dbMap.get(key);
                    if (!existingList.isEmpty() && existingList.get(0) instanceof Map) {
                        mergedList.addAll((List<Map<String, Object>>) existingList);
                    }
                }

                dbMap.put(key, mergedList);
            } else {
                System.out.println("Warning: Skipping key " + key + " as it contains an unsupported type.");
            }
        }
        return dbMap;
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteElagConfig(AdvanceDeviceBaseDTO elagDTO) {
        String url = "https://" + elagDTO.getDeviceId() + ":2020/rest/v1/elag/config/" + elagDTO.getId();
        advanceCommonUtils.getUserLogin(elagDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<ElagEntity> existingElagOpt = elagRepository.findByDeviceId(elagDTO.getDeviceId());
            ElagEntity elag;
            if (existingElagOpt.isPresent()) {
                elag = existingElagOpt.get();
            } else {
                elag = new ElagEntity();
                elag.setDeviceId(elagDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) elag.getConfig();
            mapFromDb.remove(elagDTO.getId());
            elag.setConfig(mapFromDb);
            elagRepository.save(elag);
            return ResponseEntity
                    .status(200)
                    .body(new BaseResponseDTO("Update successful", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteTcpEncapConfigServer(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/tcp_encap/config/servers/" + baseDTO.getId();
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<TcpEncapEntity> existingTcpEncapOpt = tcpEncapRepository.findByDeviceId(baseDTO.getDeviceId());
            TcpEncapEntity tcpEncap;
            if (existingTcpEncapOpt.isPresent()) {
                tcpEncap = existingTcpEncapOpt.get();
            } else {
                tcpEncap = new TcpEncapEntity();
                tcpEncap.setDeviceId(baseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) tcpEncap.getConfig_servers();
            mapFromDb.remove(baseDTO.getId());
            tcpEncap.setConfig_servers(mapFromDb);
            tcpEncapRepository.save(tcpEncap);
            return ResponseEntity
                    .status(200)
                    .body(new BaseResponseDTO("Update successful", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteTcpEncapStatServer(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/tcp_encap/stat/servers/" + baseDTO.getId();
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<TcpEncapEntity> existingTcpEncapOpt = tcpEncapRepository.findByDeviceId(baseDTO.getDeviceId());
            TcpEncapEntity tcpEncap;
            if (existingTcpEncapOpt.isPresent()) {
                tcpEncap = existingTcpEncapOpt.get();
            } else {
                tcpEncap = new TcpEncapEntity();
                tcpEncap.setDeviceId(baseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) tcpEncap.getStat_servers();
            mapFromDb.remove(baseDTO.getId());
            tcpEncap.setStat_servers(mapFromDb);
            tcpEncapRepository.save(tcpEncap);
            return ResponseEntity
                    .status(200)
                    .body(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteTcpEncapStatIntf(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/tcp_encap/stat/intf/" + baseDTO.getId();
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<TcpEncapEntity> existingTcpEncapOpt = tcpEncapRepository.findByDeviceId(baseDTO.getDeviceId());
            TcpEncapEntity tcpEncap;
            if (existingTcpEncapOpt.isPresent()) {
                tcpEncap = existingTcpEncapOpt.get();
            } else {
                tcpEncap = new TcpEncapEntity();
                tcpEncap.setDeviceId(baseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) tcpEncap.getStat_intf();
            mapFromDb.remove(baseDTO.getId());
            tcpEncap.setStat_intf(mapFromDb);
            tcpEncapRepository.save(tcpEncap);
            return ResponseEntity
                    .status(200)
                    .body(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<Object> clearAllStat(AdvanceDeviceBaseDTO deviceBaseDTO) {
        ResponseEntity<String> response;
        String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/interfaces/stat";
        String value = "[{\"op\": \"replace\", \"path\": \"/\", \"value\": \"\"}]";
        response = patchConnect(value, url, deviceBaseDTO.getDeviceId());

        if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
            Optional<InterfaceEntity> interfaceEntityOptional = interfaceRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
            InterfaceEntity interfaceEntity;

            if (interfaceEntityOptional.isPresent()) {
                interfaceEntity = interfaceEntityOptional.get();
            } else {
                interfaceEntity = new InterfaceEntity();
                interfaceEntity.setDeviceId(deviceBaseDTO.getDeviceId());
            }

            Map<String, Object> mapFromDb = (Map<String, Object>) interfaceEntity.getPhyStat();
            clearNestedMapValues(mapFromDb);
            interfaceEntity.setPhyStat(mapFromDb);
            interfaceRepository.save(interfaceEntity);
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<Object> clearIngressStat(AdvanceDeviceBaseDTO advanceDeviceBaseDTO) {
        boolean isClearAll = Boolean.TRUE.equals(advanceDeviceBaseDTO.getIsClearAll());

        // Determine the URL based on isClearAll
        String baseUrl = "https://" + advanceDeviceBaseDTO.getDeviceId() + ":2020/rest/v1/ingress_group/stat";
        List<String> idsToClear = isClearAll ? List.of("/") : advanceDeviceBaseDTO.getStringList();

        // Fetch or create interface entity
        Optional<IngressEntity> ingressEntityOptional = ingressRepository.findByDeviceId(advanceDeviceBaseDTO.getDeviceId());
        IngressEntity ingress = ingressEntityOptional.orElseGet(() -> {
            IngressEntity newEntity = new IngressEntity();
            newEntity.setDeviceId(advanceDeviceBaseDTO.getDeviceId());
            return newEntity;
        });

        Map<String, Object> mapFromDb = (Map<String, Object>) ingress.getStat();

        // Process each ID
        for (String id : idsToClear) {
            String url = isClearAll ? baseUrl : baseUrl + "/" + id;
            ResponseEntity<String> response = patchConnect("[{\"op\": \"replace\", \"path\": \"/\", \"value\": \"\"}]", url, advanceDeviceBaseDTO.getDeviceId());

            if (response == null || !(response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT)) {
                return ResponseEntity
                        .status(response.getStatusCode().value())
                        .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
            }

            // Update DB values
            if (isClearAll) {
                clearNestedMapValues(mapFromDb);
            } else if (mapFromDb.containsKey(id)) {
                Object value = mapFromDb.get(id);
                if (value instanceof Map) {
                    // Process the nested map safely
                    Map<String, Object> nestedMap = (Map<String, Object>) value;
                    nestedMap.forEach((key, v) -> {
                        if (v instanceof Map) {
                            clearNestedMapValues((Map<String, Object>) v); // Recursively clear nested maps
                        } else if (v instanceof Number) {
                            nestedMap.put(key, 0); // Set numeric values to 0
                        }
                    });
                }
            }
        }
        ingress.setStat(mapFromDb);
        ingressRepository.save(ingress);
        return ResponseEntity.ok(new BaseResponseDTO(isClearAll ? "Cleared all stats successfully" : "Cleared specified stats successfully", 200));
    }

    private void clearNestedMapValues(Map<String, Object> map) {
        map.forEach((key, value) -> {
            if (value instanceof Map) {
                // Recursively process nested maps
                clearNestedMapValues((Map<String, Object>) value);
            } else if (value instanceof Number) {
                // Set numeric values to 0
                map.put(key, 0);
            }
        });
    }

    @Override
    public ResponseEntity<Object> clearAllStatFlowRegex(AdvanceDeviceBaseDTO configListDTO) {
        ResponseEntity<String> response;
        String url = "https://" + configListDTO.getDeviceId() + ":2020/rest/v1/flow_regex/stat";
        String value = "[{\"op\": \"replace\", \"path\": \"/\", \"value\": \"\"}]";
        response = patchConnect(value, url, configListDTO.getDeviceId());
        FlowRegexStatDTO deviceBaseDTO = null;
        if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {

            Optional<FlowRegexEntity> existingipReassOpt = flowRegexRepository.findByDeviceId(configListDTO.getDeviceId());
            FlowRegexEntity flow;
            if (existingipReassOpt.isPresent()) {
                flow = existingipReassOpt.get();
            } else {
                flow = new FlowRegexEntity();
                flow.setDeviceId(deviceBaseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) flow.getStat();
            for (Map.Entry<String, Object> entry : mapFromDb.entrySet()) {
                mapFromDb.put(entry.getKey(), 0);
            }
            flow.setStat(mapFromDb);
            flowRegexRepository.save(flow);
            return ResponseEntity
                    .status(200)
                    .body(new BaseResponseDTO("Clear All Stat successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<Object> clearAllStatHttp(AdvanceDeviceBaseDTO configListDTO) {
        ResponseEntity<String> response;
        String url = "https://" + configListDTO.getDeviceId() + ":2020/rest/v1/http/stat";
        String value = "[{\"op\": \"replace\", \"path\": \"/\", \"value\": \"\"}]";
        response = patchConnect(value, url, configListDTO.getDeviceId());
        HttpStatDTO deviceBaseDTO = null;
        if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {

            Optional<AdvanceHttpEntity> existingipReassOpt = httpRepository.findByDeviceId(configListDTO.getDeviceId());
            AdvanceHttpEntity http;
            if (existingipReassOpt.isPresent()) {
                http = existingipReassOpt.get();
            } else {
                http = new AdvanceHttpEntity();
                http.setDeviceId(deviceBaseDTO.getDeviceId());
            }

            Map<String, Object> mapFromDb = (Map<String, Object>) http.getStat();
            for (Map.Entry<String, Object> entry : mapFromDb.entrySet()) {
                mapFromDb.put(entry.getKey(), 0);
            }
            http.setStat(mapFromDb);
            httpRepository.save(http);
            return ResponseEntity
                    .status(200)
                    .body(new BaseResponseDTO("Clear All Stat successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<Object> setInterfaceConfigMode(InterfaceConfigDTO actionsConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = actionsConfigDTO.toPutMap();
            String url = "https://" + actionsConfigDTO.getDeviceId() + ":2020/rest/v1/interfaces/config";
            System.out.println("url name "+ url);
            response = getDeviceConnect(mapRequest, actionsConfigDTO.getIsUpdate(), url, actionsConfigDTO.getDeviceId());
            System.out.println("response body"+response);
            String status = response.getBody();

            // Check response status to proceed with database update
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<InterfaceEntity> existingIngressOpt = interfaceRepository.findByDeviceId(actionsConfigDTO.getDeviceId());
                InterfaceEntity interfaceEntity;

                // Retrieve existing entity or create a new one if not found
                if (existingIngressOpt.isPresent()) {
                    interfaceEntity = existingIngressOpt.get();
                } else {
                    interfaceEntity = new InterfaceEntity();
                    interfaceEntity.setDeviceId(actionsConfigDTO.getDeviceId());
                }

                // Ensure mapFromDb is initialized, avoiding null
                Map<String, Object> mapFromDb = (Map<String, Object>) interfaceEntity.getConfig();
                if (mapFromDb == null) {
                    mapFromDb = new HashMap<>();
                }
                mapFromDb = dbMapping(mapRequest, mapFromDb);
                interfaceEntity.setConfig(mapFromDb);
                interfaceRepository.save(interfaceEntity);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }


    @Override
    public ResponseEntity<Object> setInterfaceIntfMode(InterfaceIntfConfigListDTO interfaceIntfConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = (Map<String, Object>) interfaceIntfConfigDTO.toMap();
            System.out.println("map reuqest data"+mapRequest);
            String url = "https://" + interfaceIntfConfigDTO.getDeviceId() + ":2020/rest/v1/interfaces/intf_config/" + interfaceIntfConfigDTO.getId();
            //      String url = "https://" + interfaceIntfConfigDTO.getDeviceId() + ":2020/rest/v1/interfaces/intf_config" ;

            System.out.println("url name "+ url);
            response = getDeviceConnect(mapRequest, interfaceIntfConfigDTO.getIsUpdate(), url, interfaceIntfConfigDTO.getDeviceId());
            System.out.println("response body"+response);
            String status = response.getBody();

            // Check response status to proceed with database update
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
                Optional<InterfaceEntity> existingIngressOpt = interfaceRepository.findByDeviceId(interfaceIntfConfigDTO.getDeviceId());
                InterfaceEntity interfaceEntity;

                // Retrieve existing entity or create a new one if not found
                if (existingIngressOpt.isPresent()) {
                    interfaceEntity = existingIngressOpt.get();
                } else {
                    interfaceEntity = new InterfaceEntity();
                    interfaceEntity.setDeviceId(interfaceIntfConfigDTO.getDeviceId());
                }

                // Ensure mapFromDb is initialized, avoiding null
                Map<String, Object> mapFromDb = (Map<String, Object>) interfaceEntity.getIntfconfig();
                if (mapFromDb == null) {
                    mapFromDb = new HashMap<>();
                }
                mapFromDb = dbMapforInterface(mapRequest, mapFromDb,interfaceIntfConfigDTO.getId());
                interfaceEntity.setIntfconfig(mapFromDb);
                interfaceRepository.save(interfaceEntity);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    public Map<String, Object> dbMapforInterface(Map<String, Object> updatedMap, Map<String, Object> dbMap, String interfaceId) {
        // Check if the interface ID exists in the database map
        Map<String, Object> existingInterfaceConfig = (Map<String, Object>) dbMap.getOrDefault(interfaceId, new HashMap<>());

        // Merge the updated map into the existing configuration for this interface
        for (Map.Entry<String, Object> entry : updatedMap.entrySet()) {
            String key = entry.getKey();
            Object updatedValue = entry.getValue();

            System.out.println("Processing key: " + key + ", updated value: " + updatedValue);

            // Check if the key exists in the existing interface configuration
            if (existingInterfaceConfig.containsKey(key)) {
                Object existingValue = existingInterfaceConfig.get(key);
                System.out.println("Existing value for key '" + key + "': " + existingValue);

                // Handle nested maps
                if (updatedValue instanceof Map && existingValue instanceof Map) {
                    System.out.println("Merging nested map for key: " + key);
                    Map<String, Object> nestedUpdatedMap = (Map<String, Object>) updatedValue;
                    Map<String, Object> nestedDbMap = (Map<String, Object>) existingValue;

                    // Recursively update the nested maps
                    dbMapforInterface(nestedUpdatedMap, nestedDbMap, interfaceId);
                } else {
                    // Overwrite non-null updated values
                    if (updatedValue != null) {
                        System.out.println("Updating key '" + key + "' with value: " + updatedValue);
                        existingInterfaceConfig.put(key, updatedValue);
                    }
                }
            } else {
                // Add new key-value pairs from the updated map to the interface configuration
                System.out.println("Adding new key '" + key + "' with value: " + updatedValue);
                existingInterfaceConfig.put(key, updatedValue);
            }
        }

        // Update the dbMap with the updated configuration for this interface
        dbMap.put(interfaceId, existingInterfaceConfig);
        return dbMap;
    }

    @Override
    public ResponseEntity<Object> setLicenseConfig(LicenseAllDTO licenseAllDTODTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = licenseAllDTODTO.toMap();
            String url = "https://" + licenseAllDTODTO.getDeviceId() + ":2020/rest/v1/license";
            response = getDeviceConnect(mapRequest, licenseAllDTODTO.getIsUpdate(), url, licenseAllDTODTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> setSystemSyncdrop(SystemSyncDropDTO systemSyncDropDTO) {
        ResponseEntity<String> response;
        try {
            // Convert DTO to a request map
            Map<String, Object> mapRequest = systemSyncDropDTO.toMap();
            String url = "https://" + systemSyncDropDTO.getDeviceId() + ":2020/rest/v1/system/sync_drop";

            // Send request to the device
            response = getDeviceConnect(mapRequest, systemSyncDropDTO.getIsUpdate(), url, systemSyncDropDTO.getDeviceId());
            String status = response.getBody();

            // Check the response status
            if (response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
                Optional<SystemEntity> existingSystemOpt = systemRepository.findByDeviceId(systemSyncDropDTO.getDeviceId());
                SystemEntity system;

                // Fetch or initialize the system entity
                if (existingSystemOpt.isPresent()) {
                    system = existingSystemOpt.get();
                } else {
                    system = new SystemEntity();
                    system.setDeviceId(systemSyncDropDTO.getDeviceId());
                }

                // Handle sysmode data
                Map<String, Object> mapFromDb = (Map<String, Object>) system.getSyncdrop();
                if (mapFromDb == null) {
                    mapFromDb = new HashMap<>();
                }

                // Merge the maps
                mapFromDb = dbMapforsystem(mapRequest, mapFromDb);

                // Save updated system data
                system.setSysmode(mapFromDb);
                systemRepository.save(system);
                //  return ResponseEntity.ok(status);
                return ResponseEntity
                        .status(200)
                        .body(new BaseResponseDTO("Update successful", 200));
            }

            //return ResponseEntity.ok(status);
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));

        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            return ResponseEntity.status(e.getStatusCode()).body(e.getResponseBodyAsString());
        }
    }


    @Override
    public ResponseEntity<Object> clearAllConfig(AdvanceDeviceBaseDTO configListDTO) {
        ResponseEntity<String> response;
        String url = "https://" + configListDTO.getDeviceId() + ":2020/rest/v1/system/config";
        String value = "[{\"op\": \"replace\", \"path\": \"/\", \"value\": \"\"}]";
        response = patchConnect(value, url, configListDTO.getDeviceId());

        if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
            return ResponseEntity
                    .status(200)
                    .body(new BaseResponseDTO("Clear All System Config successfully", 200));
        } else {
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        }
    }

    @Override
    public ResponseEntity<Object> clearAllnetflowStat(AdvanceDeviceBaseDTO configListDTO) {
        ResponseEntity<String> response;
        String url = "https://" + configListDTO.getDeviceId() + ":2020/rest/v1/netflow/stat";
        String value = "[{\"op\": \"replace\", \"path\": \"/\", \"value\": \"\"}]";
        response = patchConnect(value, url, configListDTO.getDeviceId());
        NetflowStatDTO deviceBaseDTO = null;
        if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {

            Optional<NetflowEntity> existingipReassOpt = netflowRepository.findByDeviceId(configListDTO.getDeviceId());
            NetflowEntity netflow;
            if (existingipReassOpt.isPresent()) {
                netflow = existingipReassOpt.get();
            } else {
                netflow = new NetflowEntity();
                netflow.setDeviceId(deviceBaseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) netflow.getStat();
            for (Map.Entry<String, Object> entry : mapFromDb.entrySet()) {
                mapFromDb.put(entry.getKey(), 0);
            }
            netflow.setStat(mapFromDb);
            netflowRepository.save(netflow);
            return ResponseEntity
                    .status(200)
                    .body(new BaseResponseDTO("Clear All Stat successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    private ResponseEntity<String> patchConnect(String value, String url, String deviceId) {
        System.out.println("url " + url);
        System.out.println("payload " + value);
        HttpHeaders headers = new HttpHeaders();
        ResponseEntity<String> response = null;
        String status;
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> requestEntity = new HttpEntity<>(value, headers);
        try {
            String login = advanceCommonUtils.getUserLogin(deviceId);
            response = restTemplate.exchange(url, HttpMethod.PATCH, requestEntity, String.class);
            System.out.println("response in try"+response);
        } catch (HttpClientErrorException | HttpServerErrorException e) {
            return ResponseEntity.status(e.getStatusCode().value()).body((e.getStatusText()));
        }
        System.out.println("response " + response);
        return response;
    }

    @Override
    public ResponseEntity<Object> clearOneStat(AdvanceDeviceBaseDTO configListDTO) {
        ResponseEntity<String> response;
        String url = "https://" + configListDTO.getDeviceId() + ":2020/rest/v1/interfaces/stat/" + configListDTO.getId();
        String value = "[{\"op\": \"replace\", \"path\": \"/\", \"value\": \"\"}]";
        response = patchConnect(value, url, configListDTO.getDeviceId());

        if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
            return ResponseEntity.ok(new BaseResponseDTO("Clear " + configListDTO.getId() + " Stat successfully", 200));
        } else {
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        }
    }


    @Override
    public ResponseEntity<Object> updateNflowConfig(NetflowConfigDTO deviceBaseDTO) {

        ResponseEntity<String> response = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getNetflowConfig(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/netflow/config";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            System.out.println("patch payload"+patchPayload);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());

            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<NetflowEntity> existingGreOpt = netflowRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                NetflowEntity netflow;
                if (existingGreOpt.isPresent()) {
                    netflow = existingGreOpt.get();
                } else {
                    netflow = new NetflowEntity();
                    netflow.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) netflow.getConfig();
                Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                netflow.setConfig(mapFromDb);
                netflowRepository.save(netflow);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateNflowStat(NetflowStatDTO deviceBaseDTO) {
        ResponseEntity<String> response = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getNetflowStat(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/netflow/stat";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());

            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<NetflowEntity> existingGreOpt = netflowRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                NetflowEntity netflow;
                if (existingGreOpt.isPresent()) {
                    netflow = existingGreOpt.get();
                } else {
                    netflow = new NetflowEntity();
                    netflow.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) netflow.getStat();
                Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                netflow.setStat(mapFromDb);
                netflowRepository.save(netflow);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateflowRegexConfig(FlowRegexConfigDTO deviceBaseDTO) {
        ResponseEntity<String> response = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getFlowRegexConfig(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/flow_regex/config";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());

                if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                    Optional<FlowRegexEntity> existingGreOpt = flowRegexRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                    FlowRegexEntity flowRegex;
                    if (existingGreOpt.isPresent()) {
                        flowRegex = existingGreOpt.get();
                    } else {
                        flowRegex = new FlowRegexEntity();
                        flowRegex.setDeviceId(deviceBaseDTO.getDeviceId());
                    }
                    Map<String, Object> mapFromDb = (Map<String, Object>) flowRegex.getConfig();
                    Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                    for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                        mapFromDb.put(entry.getKey(), entry.getValue());
                    }
                    flowRegex.setConfig(mapFromDb);
                    flowRegexRepository.save(flowRegex);
                    return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
                }
                return ResponseEntity
                        .status(response.getStatusCode().value())
                        .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }

    }

    @Override
    public ResponseEntity<Object> updateflowRegexStat(FlowRegexStatDTO deviceBaseDTO) {

        ResponseEntity<String> response = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getFlowRegexStat(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/flow_regex/stat";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());

                if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                    Optional<FlowRegexEntity> existingGreOpt = flowRegexRepository.findByDeviceId(deviceBaseDTO.getDeviceId());

                    FlowRegexEntity flowRegex;
                    if (existingGreOpt.isPresent()) {
                        flowRegex = existingGreOpt.get();
                    } else {
                        flowRegex = new FlowRegexEntity();
                        flowRegex.setDeviceId(deviceBaseDTO.getDeviceId());
                    }
                    Map<String, Object> mapFromDb = (Map<String, Object>) flowRegex.getStat();
                    Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                    for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                        mapFromDb.put(entry.getKey(), 0);
                    }
                    flowRegex.setStat(mapFromDb);
                    flowRegexRepository.save(flowRegex);
                    return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
                }
                return ResponseEntity
                        .status(response.getStatusCode().value())
                        .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateFlowConfig(FlowConfigDTO deviceBaseDTO) {

        ResponseEntity<String> response = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getFlowConfig(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/flow/config";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());

            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<FlowEntity> existnetflowOpt = flowRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                FlowEntity flow;
                if (existnetflowOpt.isPresent()) {
                    flow = existnetflowOpt.get();
                } else {
                    flow = new FlowEntity();
                    flow.setDeviceId(deviceBaseDTO.getDeviceId());
                }

                Map<String, Object> mapFromDb = (Map<String, Object>) flow.getConfig();
                Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                flow.setConfig(mapFromDb);
                flowRepository.save(flow);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateIpReassStat(IpReassStatDTO deviceBaseDTO) {
        ResponseEntity<String> response = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getIpReassStat(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/ip_reass/stat";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());

                if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                    Optional<IpReassEntity> existingipReassOpt = ipReassRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                    IpReassEntity ipReass;
                    if (existingipReassOpt.isPresent()) {
                        ipReass = existingipReassOpt.get();
                    } else {
                        ipReass = new IpReassEntity();
                        ipReass.setDeviceId(deviceBaseDTO.getDeviceId());
                    }
                    Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                    Map<String, Object> mapFromDb = (Map<String, Object>) ipReass.getStat();
                    for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                        mapFromDb.put(entry.getKey(), entry.getValue());
                    }
                    ipReass.setStat(mapFromDb);
                    ipReassRepository.save(ipReass);
                    return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
                }
                return ResponseEntity
                        .status(response.getStatusCode().value())
                        .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateSflowConfig(SflowConfigDTO deviceBaseDTO) {
        Map<String, Object> sflowParams = deviceBaseDTO.getSflowParams();
        ResponseEntity<String> response = null;
        try {
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/sflow/config";
          /*  for (String key : sflowParams.keySet()) {
                if (key.contains("/")) {
                    // Split the key to extract the prefix (e.g., "C1" from "C1/Sflow Counters Enable")
                    String prefix = key.split("/")[0]; // This gets the part before the first slash
                    break; // Exit after finding the first match
                }
            }*/
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getSflowConfig(deviceBaseDTO);

            ObjectMapper objectMapper = new ObjectMapper();
            System.out.println("mapPatchRequest=========="+mapPatchRequest);
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            System.out.println("patch payload"+patchPayload);
            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
                if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                    Optional<SflowEntity> existingGreOpt = sflowRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                    SflowEntity sflow;
                    if (existingGreOpt.isPresent()) {
                        sflow = existingGreOpt.get();
                    } else {
                        sflow = new SflowEntity();
                        sflow.setDeviceId(deviceBaseDTO.getDeviceId());
                    }
                    Map<String, Object> mapFromDb = (Map<String, Object>) sflow.getConfig();
                    Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                    for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                        mapFromDb.put(entry.getKey(), entry.getValue());
                    }
                    sflow.setConfig(mapFromDb);
                    sflowRepository.save(sflow);
                    return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
                }
                return ResponseEntity
                        .status(response.getStatusCode().value())
                        .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    private Map<String, Object> dbPatchMap(String key, Map<String, Object> updatedValues, Map<String, Object> dbMap) {
        System.out.println("Initial dbMap: " + dbMap);
        System.out.println("Updates: " + updatedValues);

        if (dbMap.containsKey(key)) {
            Map<String, Object> dbInstance = (Map<String, Object>) dbMap.get(key);

            // Update fields in dbInstance with values from updatedValues
            for (Map.Entry<String, Object> updatedEntry : updatedValues.entrySet()) {
                String field = updatedEntry.getKey();
                Object newValue = updatedEntry.getValue();

                if (newValue instanceof Map && dbInstance.get(field) instanceof Map) {
                    dbPatchMapping(field, (Map<String, Object>) newValue, (Map<String, Object>) dbInstance.get(field));
                } else if (newValue != null) {
                    dbInstance.put(field, newValue);
                }
            }
            dbMap.put(key, dbInstance); // Ensure dbInstance is updated in dbMap
        } else {
            dbMap.put(key, updatedValues); // Handle new key
        }
        System.out.println("Updated dbMap: " + dbMap);
        return dbMap;
    }

    @Override
    public ResponseEntity<Object> updateSflowStat(SflowStatDTO deviceBaseDTO) {

        Map<String, Object> sflowParams = deviceBaseDTO.getSflowParams();
        ResponseEntity<String> response = null;
        String prefix = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getSflowStat(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/sflow/stat";

            for (String key : sflowParams.keySet()) {
                if (key.contains("/")) {
                    // Split the key to extract the prefix (e.g., "C1" from "C1/Sflow Counters Enable")
                    prefix = key.split("/")[0]; // This gets the part before the first slash
                    url += "/" + prefix; // Append the prefix to the URL
                    break; // Exit after finding the first match
                }
            }

            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());

                if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                    Optional<SflowEntity> existingElagOpt = sflowRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                    SflowEntity sflow;
                    if (existingElagOpt.isPresent()) {
                        sflow = existingElagOpt.get();
                    } else {
                        sflow = new SflowEntity();
                        sflow.setDeviceId(deviceBaseDTO.getDeviceId());
                    }
                    Map<String, Object> mapFromDb = (Map<String, Object>) sflow.getStat();
                    Map<String, Object> updatedValues = deviceBaseDTO.toMap();
                    mapFromDb = dbPatchMapping(prefix, updatedValues, mapFromDb);
                    sflow.setStat(mapFromDb);
                    sflowRepository.save(sflow);
                    return ResponseEntity.ok(new BaseResponseDTO("Update successful", 200));
                }
                return ResponseEntity
                        .status(response.getStatusCode().value())
                        .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    private ResponseEntity<String> patchConnects(String payload, String url, String deviceId) {
        try {
            RestTemplate restTemplate = new RestTemplate();
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<String> request = new HttpEntity<>(payload, headers);

            // Configure the restTemplate timeout settings if needed
            SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
            factory.setConnectTimeout(5000); // 5 seconds
            factory.setReadTimeout(5000);
            restTemplate.setRequestFactory(factory);

            return restTemplate.exchange(url, HttpMethod.PATCH, request, String.class);
        } catch (RestClientException e) {
            System.err.println("Error during PATCH request: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body("Service Unavailable");
        }
    }

    @Override
    public ResponseEntity<Object> updateElagConfig(ElagConfigDTO deviceBaseDTO) {

        Map<String, Object> elagParams = deviceBaseDTO.getElagParams();
        ResponseEntity<String> response = null;
        String prefix = null;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getElagConfig(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/elag/config";

            for (String key : elagParams.keySet()) {
                if (key.contains("/")) {
                    // Split the key to extract the prefix (e.g., "C1" from "C1/Sflow Counters Enable")
                    prefix = key.split("/")[0]; // This gets the part before the first slash
                    url += "/" + prefix; // Append the prefix to the URL
                    break; // Exit after finding the first match
                }
            }

            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            System.out.println("url===="+url);
            System.out.println("patchPayload===="+patchPayload);
            if (deviceBaseDTO.getIsUpdate() != null && deviceBaseDTO.getIsUpdate()) {
                response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
                System.out.println("respose val"+response.getStatusCode());
                if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                    Optional<ElagEntity> existingElagOpt = elagRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                    ElagEntity elag;
                    if (existingElagOpt.isPresent()) {
                        elag = existingElagOpt.get();
                    } else {
                        elag = new ElagEntity();
                        elag.setDeviceId(deviceBaseDTO.getDeviceId());
                    }
                    Map<String, Object> mapFromDb = (Map<String, Object>) elag.getConfig();
                    Map<String, Object> updatedValues = deviceBaseDTO.toMap();
                    mapFromDb = dbPatchMapping(prefix, updatedValues, mapFromDb);
                    elag.setStat(mapFromDb);
                    elagRepository.save(elag);
                    return ResponseEntity.ok(new BaseResponseDTO("Update successful", 200));
                }
                return ResponseEntity
                        .status(response.getStatusCode().value())
                        .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateElagStat(ElagStatDTO configDTO) {

        Map<String, Object> elagParams = configDTO.getElagParams();
        ResponseEntity<String> response = null;
        String prefix = null;
        try {
            List<Map<String, Object>> mapRequest = mapPatchUtils.getElagStat(configDTO);
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/elag/stat";

            for (String key : elagParams.keySet()) {
                if (key.contains("/")) {
                    // Split the key to extract the prefix (e.g., "C1" from "C1/Sflow Counters Enable")
                    prefix = key.split("/")[0]; // This gets the part before the first slash
                    url += "/" + prefix; // Append the prefix to the URL
                    break; // Exit after finding the first match
                }
            }

            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapRequest);
            if (configDTO.getIsUpdate() != null && configDTO.getIsUpdate()) {
                response = patchConnect(patchPayload, url, configDTO.getDeviceId());

                if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                    Optional<ElagEntity> existingElagOpt = elagRepository.findByDeviceId(configDTO.getDeviceId());
                    ElagEntity elag;
                    if (existingElagOpt.isPresent()) {
                        elag = existingElagOpt.get();
                    } else {
                        elag = new ElagEntity();
                        elag.setDeviceId(configDTO.getDeviceId());
                    }
                    Map<String, Object> mapFromDb = (Map<String, Object>) elag.getStat();
                    Map<String, Object> updatedValues = configDTO.toMap();
                    mapFromDb = dbPatchMapping(prefix, updatedValues, mapFromDb);
                    elag.setStat(mapFromDb);
                    elagRepository.save(elag);
                    return ResponseEntity.ok(new BaseResponseDTO("Update successful", 200));
                }
                return ResponseEntity
                        .status(response.getStatusCode().value())
                        .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    private Map<String, Object> dbPatchMapping(String key, Map<String, Object> updatedValues, Map<String, Object> dbMap) {
        System.out.println("db map values"+dbMap);
        System.out.println("db map updates values"+updatedValues);
        if (dbMap.containsKey(key)) {
            System.out.println("entering if");
            Map<String, Object> dbInstance = (Map<String, Object>) dbMap.get(key);

            // Update each field in the dbInstance with values from the updatedValues
            for (Map.Entry<String, Object> updatedEntry : updatedValues.entrySet()) {
                System.out.println("entering for");
                String field = updatedEntry.getKey();
                Object newValue = updatedEntry.getValue();

                if (newValue instanceof Map && dbInstance.get(field) instanceof Map) {
                    System.out.println("entering insrance");
                    Map<String, Object> nestedDbMap = (Map<String, Object>) dbInstance.get(field);
                    Map<String, Object> nestedUpdateMap = (Map<String, Object>) newValue;

                    // Recursively update the nested map
                    for (Map.Entry<String, Object> nestedEntry : nestedUpdateMap.entrySet()) {
                        String nestedField = nestedEntry.getKey();
                        Object nestedValue = nestedEntry.getValue();

                        if (nestedValue != null) {
                            nestedDbMap.put(nestedField, nestedValue);
                        }
                    }
                } else {
                    // Update non-map fields or overwrite if not null
                    if (newValue != null) {
                        dbInstance.put(field, newValue);
                    }
                }
            }
            dbMap.put(key, dbInstance);
        } else {
            System.out.println("coming here");
            dbMap.put(key, updatedValues);
        }
        return dbMap;
    }

    @Override
    public ResponseEntity<Object> clearNetflowStat(AdvanceDeviceBaseDTO configListDTO) {
        ResponseEntity<String> response;
        String url = "https://" + configListDTO.getDeviceId() + ":2020/rest/v1/netflow/stat";
        String value = "[{\"op\": \"replace\", \"path\": \"/\", \"value\": \"\"}]";
        response = patchConnect(value, url, configListDTO.getDeviceId());
        if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
            return ResponseEntity.ok(new BaseResponseDTO("Clear Stat successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<Object> updateHttpConfig(HttpConfigDTO deviceBaseDTO) {
        ResponseEntity<String> response;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getHttpConfig(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/http/config";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<AdvanceHttpEntity> existingHttpOpt = httpRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                AdvanceHttpEntity http;
                if (existingHttpOpt.isPresent()) {
                    http = existingHttpOpt.get();
                } else {
                    http = new AdvanceHttpEntity();
                    http.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) http.getConfig();
                Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                http.setConfig(mapFromDb);
                httpRepository.save(http);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
        catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> clearHttpStat(HttpStatDTO deviceBaseDTO) {
        ResponseEntity<String> response;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getHttpStat(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/http/stat";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<AdvanceHttpEntity> existingHttpOpt = httpRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                AdvanceHttpEntity http;
                if (existingHttpOpt.isPresent()) {
                    http = existingHttpOpt.get();
                } else {
                    http = new AdvanceHttpEntity();
                    http.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) http.getStat();
                Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), 0);
                }
                http.setStat(mapFromDb);
                httpRepository.save(http);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }

    }

    @Override
    public ResponseEntity<Object> updateGtpv2Config(Gtpv2ConfigDTO deviceBaseDTO) {
        ResponseEntity<String> response;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getGtpv2Config(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/gtpv2/config";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<Gtpv2Entity> existingGreOpt = gtpv2Repository.findByDeviceId(deviceBaseDTO.getDeviceId());
                Gtpv2Entity gtpv2;
                if (existingGreOpt.isPresent()) {
                    gtpv2 = existingGreOpt.get();
                } else {
                    gtpv2 = new Gtpv2Entity();
                    gtpv2.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) gtpv2.getConfig();
                Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                System.out.println("after mapping " + mapFromDb);
                gtpv2.setConfig(mapFromDb);
                gtpv2Repository.save(gtpv2);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> clearGtpv2Stat(Gtpv2StatDTO deviceBaseDTO) {
        ResponseEntity<String> response;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getGtpv2Stat(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/gtpv2/stat";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<Gtpv2Entity> existingGreOpt = gtpv2Repository.findByDeviceId(deviceBaseDTO.getDeviceId());
                Gtpv2Entity gtpv2;
                if (existingGreOpt.isPresent()) {
                    gtpv2 = existingGreOpt.get();
                } else {
                    gtpv2 = new Gtpv2Entity();
                    gtpv2.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) gtpv2.getStat();
                Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                gtpv2.setStat(mapFromDb);
                gtpv2Repository.save(gtpv2);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateSipConfig(SipConfigDTO deviceBaseDTO) {
        ResponseEntity<String> response;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getSipConfig(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/sip/config";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<SipEntity> existingsipOpt = sipRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                SipEntity sip;
                if (existingsipOpt.isPresent()) {
                    sip = existingsipOpt.get();
                } else {
                    sip = new SipEntity();
                    sip.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) sip.getConfig();
                Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                sip.setConfig(mapFromDb);
                sipRepository.save(sip);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateGreConfig(GreConfigDTO deviceBaseDTO) {
        ResponseEntity<String> response;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getGreConfig(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/gre/config";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<GreEntity> existingGreOpt = greRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                GreEntity gre;
                if (existingGreOpt.isPresent()) {
                    gre = existingGreOpt.get();
                } else {
                    gre = new GreEntity();
                    gre.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) gre.getConfig();
                Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                gre.setConfig(mapFromDb);
                greRepository.save(gre);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateTcpReassConfig(TcpReassConfigDTO deviceBaseDTO) {
        ResponseEntity<String> response;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getTcpReassConfig(deviceBaseDTO);
            Map<String, Object> mapRequest = deviceBaseDTO.toMap();
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/tcp_reass/config";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<TcpReassEntity> existingTcpReassOpt = tcpReassRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                TcpReassEntity tcpReass;
                if (existingTcpReassOpt.isPresent()) {
                    tcpReass = existingTcpReassOpt.get();
                } else {
                    tcpReass = new TcpReassEntity();
                    tcpReass.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) tcpReass.getConfig();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                tcpReass.setConfig(mapFromDb);
                tcpReassRepository.save(tcpReass);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> clearTcpReassStat(TcpReassStatDTO deviceBaseDTO) {
        ResponseEntity<String> response;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getTcpReassStat(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/tcp_reass/stat";
            ObjectMapper objectMapper = new ObjectMapper();
            Map<String, Object> mapRequest = deviceBaseDTO.toMap();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<TcpReassEntity> existingTcpReassOpt = tcpReassRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                TcpReassEntity tcpReass;
                if (existingTcpReassOpt.isPresent()) {
                    tcpReass = existingTcpReassOpt.get();
                } else {
                    tcpReass = new TcpReassEntity();
                    tcpReass.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) tcpReass.getStat();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                tcpReass.setStat(mapFromDb);
                tcpReassRepository.save(tcpReass);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> clearAclStat(Map<String, Object> requestData) {
        ResponseEntity<String> response;
        try {
            String deviceId = (String) requestData.get("deviceId");
            List<Map<String, Object>> patchRequest = mapPatchUtils.generatecommonPatchOperations(requestData);
            String url = "https://" + deviceId + ":2020/rest/v1/acl/stat";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(patchRequest);
            response = patchConnect(patchPayload, url, deviceId);
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> clearElagStat(Map<String, Object> requestData) {
        ResponseEntity<String> response;
        try {
            String deviceId = (String) requestData.get("deviceId");
            List<Map<String, Object>> patchRequest = mapPatchUtils.generatecommonPatchOperations(requestData);
            String url = "https://" + deviceId + ":2020/rest/v1/elag/stat";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(patchRequest);
            response = patchConnect(patchPayload, url, deviceId);
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> updateSystemSlot(SystemSlotDTO deviceBaseDTO) {
        ResponseEntity<String> response;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getSystemSlot(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/system/slot";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT) {
                Optional<SystemEntity> existingGreOpt = systemRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                SystemEntity system;
                if (existingGreOpt.isPresent()) {
                    system = existingGreOpt.get();
                } else {
                    system = new SystemEntity();
                    system.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) system.getSlot();
                Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                system.setSlot(mapFromDb);
                systemRepository.save(system);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            } else {
                return ResponseEntity
                        .status(response.getStatusCode().value())
                        .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
            }
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<Object> deleteActionsConfig(AdvanceDeviceBaseDTO actionsConfigDTO) {
        String url = "https://" + actionsConfigDTO.getDeviceId() + ":2020/rest/v1/actions/"+actionsConfigDTO.getId();
        advanceCommonUtils.getUserLogin(actionsConfigDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<ActionsEntity> existingActionsOpt = actionsRepository.findByDeviceId(actionsConfigDTO.getDeviceId());
            ActionsEntity actions;
            if (existingActionsOpt.isPresent()) {
                actions = existingActionsOpt.get();
            } else {
                actions = new ActionsEntity();
                actions.setDeviceId(actionsConfigDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) actions.getConfig();
            mapFromDb.remove(actionsConfigDTO.getId());
            actions.setConfig(mapFromDb);
            actionsRepository.save(actions);
            return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteAclConfig(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/acl/config?group=" + baseDTO.getGroup() + "&index=" + baseDTO.getIndex();
        Optional<AclEntity> existingAclOpt = aclRepository.findByDeviceId(baseDTO.getDeviceId());
        AclEntity acl;
        if (existingAclOpt.isPresent()) {
            acl = existingAclOpt.get();
        } else {
            acl = new AclEntity();
            acl.setDeviceId(baseDTO.getDeviceId());
        }
        Map<String, Object> mapFromDb = (Map<String, Object>) acl.getConfig();
        String group = "group_"+baseDTO.getGroup();
        Map<String, Object> mapDb = (Map<String, Object>) mapFromDb.get(group);
        mapDb.remove(baseDTO.getIndex());
        mapFromDb.put(group, (Object) mapDb);
        acl.setConfig(mapFromDb);
        aclRepository.save(acl);
        return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
    }

    @Override
    public ResponseEntity<Object> addSnmpTraps(SnmpTrapsDTO snmpTrapsDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = snmpTrapsDTO.toPutMap();
            String url = "https://" + snmpTrapsDTO.getDeviceId() + ":2020/rest/v1/snmp/traps";
            response = getDeviceConnect(mapRequest, snmpTrapsDTO.getIsUpdate(), url, snmpTrapsDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
                Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(snmpTrapsDTO.getDeviceId());
                SnmpEntity snmp;
                if (existingElagOpt.isPresent()) {
                    snmp = existingElagOpt.get();
                } else {
                    snmp = new SnmpEntity();
                    snmp.setDeviceId(snmpTrapsDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getTraps();
                mapFromDb = dbMapping(mapRequest, mapFromDb);
                snmp.setTraps(mapFromDb);
                snmpRepository.save(snmp);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> addSnmpInforms(SnmpInformDTO snmpInformsDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = snmpInformsDTO.toPutMap();
            String url = "https://" + snmpInformsDTO.getDeviceId() + ":2020/rest/v1/snmp/informs";
            response = getDeviceConnect(mapRequest, snmpInformsDTO.getIsUpdate(), url, snmpInformsDTO.getDeviceId());
            String status = response.getBody();
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
                Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(snmpInformsDTO.getDeviceId());
                SnmpEntity snmp;
                if (existingElagOpt.isPresent()) {
                    snmp = existingElagOpt.get();
                } else {
                    snmp = new SnmpEntity();
                    snmp.setDeviceId(snmpInformsDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getInforms();
                mapFromDb = dbMapping(mapRequest, mapFromDb);
                snmp.setInforms(mapFromDb);
                snmpRepository.save(snmp);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> addSnmpCommunity(SnmpCommunityDTO snmpCommunityDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = snmpCommunityDTO.toPutMap();
            String url = "https://" + snmpCommunityDTO.getDeviceId() + ":2020/rest/v1/snmp/community";
            response = getDeviceConnect(mapRequest, snmpCommunityDTO.getIsUpdate(), url, snmpCommunityDTO.getDeviceId());
            String status = response.getBody();
            if (response !=null & response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
                Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(snmpCommunityDTO.getDeviceId());
                SnmpEntity snmp;
                if (existingElagOpt.isPresent()) {
                    snmp = existingElagOpt.get();
                } else {
                    snmp = new SnmpEntity();
                    snmp.setDeviceId(snmpCommunityDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getCommunity();
                mapFromDb = dbMapping(mapRequest, mapFromDb);
                snmp.setCommunity(mapFromDb);
                snmpRepository.save(snmp);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> addSnmpUser(SnmpUsmUserDTO snmpUserDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = snmpUserDTO.toPutMap();
            String url = "https://" + snmpUserDTO.getDeviceId() + ":2020/rest/v1/snmp/usm_user";
            response = getDeviceConnect(mapRequest, snmpUserDTO.getIsUpdate(), url, snmpUserDTO.getDeviceId());
            String status = response.getBody();
            System.err.println("response " + response);
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
                Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(snmpUserDTO.getDeviceId());
                SnmpEntity snmp;
                if (existingElagOpt.isPresent()) {
                    snmp = existingElagOpt.get();
                } else {
                    snmp = new SnmpEntity();
                    snmp.setDeviceId(snmpUserDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getUsmuser();
                mapFromDb = dbMapping(mapRequest, mapFromDb);
                snmp.setUsmuser(mapFromDb);
                snmpRepository.save(snmp);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException | HttpServerErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getCause());
            throw e;
        }
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteSnmpTrapsOne(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/snmp/traps/" + baseDTO.getId();
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(baseDTO.getDeviceId());
            SnmpEntity snmp;
            if (existingElagOpt.isPresent()) {
                snmp = existingElagOpt.get();
            } else {
                snmp = new SnmpEntity();
                snmp.setDeviceId(baseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getTraps();
            mapFromDb.remove(baseDTO.getId());
            snmp.setTraps(mapFromDb);
            snmpRepository.save(snmp);
            return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteSnmpTraps(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/snmp/traps";
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(baseDTO.getDeviceId());
            SnmpEntity snmp;
            if (existingElagOpt.isPresent()) {
                snmp = existingElagOpt.get();
            } else {
                snmp = new SnmpEntity();
                snmp.setDeviceId(baseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getTraps();
            mapFromDb.clear();
            snmp.setTraps(mapFromDb);
            snmpRepository.save(snmp);
            return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteSnmpInformsOne(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/snmp/informs/" + baseDTO.getId();
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(baseDTO.getDeviceId());
            SnmpEntity snmp;
            if (existingElagOpt.isPresent()) {
                snmp = existingElagOpt.get();
            } else {
                snmp = new SnmpEntity();
                snmp.setDeviceId(baseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getInforms();
            mapFromDb.remove(baseDTO.getId());
            snmp.setInforms(mapFromDb);
            snmpRepository.save(snmp);
            return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteSnmpInforms(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/snmp/informs";
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(baseDTO.getDeviceId());
            SnmpEntity snmp;
            if (existingElagOpt.isPresent()) {
                snmp = existingElagOpt.get();
            } else {
                snmp = new SnmpEntity();
                snmp.setDeviceId(baseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getInforms();
            mapFromDb.clear();
            snmp.setInforms(mapFromDb);
            snmpRepository.save(snmp);
            return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteSnmpCommunityOne(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/snmp/community/" + baseDTO.getId();
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(baseDTO.getDeviceId());
            SnmpEntity snmp;
            if (existingElagOpt.isPresent()) {
                snmp = existingElagOpt.get();
            } else {
                snmp = new SnmpEntity();
                snmp.setDeviceId(baseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getCommunity();
            mapFromDb.remove(baseDTO.getId());
            snmp.setCommunity(mapFromDb);
            snmpRepository.save(snmp);
            return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteSnmpCommunity(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/snmp/community";
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(baseDTO.getDeviceId());
            SnmpEntity snmp;
            if (existingElagOpt.isPresent()) {
                snmp = existingElagOpt.get();
            } else {
                snmp = new SnmpEntity();
                snmp.setDeviceId(baseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getCommunity();
            mapFromDb.clear();
            snmp.setCommunity(mapFromDb);
            snmpRepository.save(snmp);
            return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteSnmpUserOne(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/snmp/usm_user/" + baseDTO.getId();
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(baseDTO.getDeviceId());
            SnmpEntity snmp;
            if (existingElagOpt.isPresent()) {
                snmp = existingElagOpt.get();
            } else {
                snmp = new SnmpEntity();
                snmp.setDeviceId(baseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getUsmuser();
            mapFromDb.remove(baseDTO.getId());
            snmp.setUsmuser(mapFromDb);
            snmpRepository.save(snmp);
            return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteSnmpUser(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/snmp/usm_user";
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (!status.equals("400")) {
            Optional<SnmpEntity> existingElagOpt = snmpRepository.findByDeviceId(baseDTO.getDeviceId());
            SnmpEntity snmp;
            if (existingElagOpt.isPresent()) {
                snmp = existingElagOpt.get();
            } else {
                snmp = new SnmpEntity();
                snmp.setDeviceId(baseDTO.getDeviceId());
            }
            Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getUsmuser();
            mapFromDb.clear();
            snmp.setUsmuser(mapFromDb);
            snmpRepository.save(snmp);
            return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<Object> updateSnmpConfig(SnmpConfigDTO deviceBaseDTO) {
        ResponseEntity<String> response;
        try {
            List<Map<String, Object>> mapPatchRequest = mapPatchUtils.getSnmpConfig(deviceBaseDTO);
            String url = "https://" + deviceBaseDTO.getDeviceId() + ":2020/rest/v1/snmp/config";
            ObjectMapper objectMapper = new ObjectMapper();
            String patchPayload = objectMapper.writeValueAsString(mapPatchRequest);
            response = patchConnect(patchPayload, url, deviceBaseDTO.getDeviceId());
            if (response != null && response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT || response.getStatusCode() == HttpStatus.CREATED) {
                Optional<SnmpEntity> existingGreOpt = snmpRepository.findByDeviceId(deviceBaseDTO.getDeviceId());
                SnmpEntity snmp;
                if (existingGreOpt.isPresent()) {
                    snmp = existingGreOpt.get();
                } else {
                    snmp = new SnmpEntity();
                    snmp.setDeviceId(deviceBaseDTO.getDeviceId());
                }
                Map<String, Object> mapFromDb = (Map<String, Object>) snmp.getConfig();
                Map<String, Object> mapRequest = deviceBaseDTO.toMap();
                for (Map.Entry<String, Object> entry : mapRequest.entrySet()) {
                    mapFromDb.put(entry.getKey(), entry.getValue());
                }
                snmp.setConfig(mapFromDb);
                snmpRepository.save(snmp);
                return ResponseEntity.ok(new BaseResponseDTO("Update successfully", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteInterfacePhyConfig(AdvanceDeviceBaseDTO baseDTO) {
        String url = "https://" + baseDTO.getDeviceId() + ":2020/rest/v1/interfaces/phy_config/" + baseDTO.getId();
        advanceCommonUtils.getUserLogin(baseDTO.getDeviceId());
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
      //  HttpStatus status = response.getStatusCode();

//        if (!status.equals(HttpStatus.BAD_REQUEST)) { // Correct status check
//            Optional<InterfaceEntity> existingInterfaceOpt = interfaceRepository.findByDeviceId(baseDTO.getDeviceId());
//            InterfaceEntity interfaces;
//
//            if (existingInterfaceOpt.isPresent()) {
//                interfaces = existingInterfaceOpt.get();
//            } else {
//                interfaces = new InterfaceEntity();
//                interfaces.setDeviceId(baseDTO.getDeviceId());
//            }
//            Map<String, Object> mapFromDb = (Map<String, Object>) interfaces.getPhyConfig();
//            if (mapFromDb.containsKey(baseDTO.getId())) {
//                mapFromDb.remove(baseDTO.getId());
//            }
//            InterfacePhyConfigListDTO defaultConfig = new InterfacePhyConfigListDTO(new HashMap<>());
//            mapFromDb.put(baseDTO.getId(), defaultConfig.toMap());
//            interfaces.setPhyConfig(mapFromDb);
//            interfaceRepository.save(interfaces);
//            return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
//        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getStatusCode().value() == 200 ? "Deleted successfully"
                        : response.getBody(), response.getStatusCode().value()));
    }

    @Override
    public ResponseEntity<Object> setInterfacePhyConfig(InterfacePhyConfigDTO configDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = configDTO.toPutMap();
            if (mapRequest.size() != 1) {
                throw new IllegalArgumentException("Payload should contain exactly one interface key.");
            }

            Map.Entry<String, Object> entry = mapRequest.entrySet().iterator().next();
            String interfaceKey = entry.getKey();
            Map<String, Object> interfaceConfig = (Map<String, Object>) entry.getValue();
            String url = "https://" + configDTO.getDeviceId() + ":2020/rest/v1/interfaces/phy_config/" + interfaceKey;
            response = getDeviceConnects(interfaceConfig, configDTO.getIsUpdate(), url, configDTO.getDeviceId());
            String status = response.getBody();

            if (response != null && (response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT)) {
                Optional<InterfaceEntity> existingInterfaceOpt = interfaceRepository.findByDeviceId(configDTO.getDeviceId());
                InterfaceEntity interfaces;
                if (existingInterfaceOpt.isPresent()) {
                    interfaces = existingInterfaceOpt.get();
                } else {
                    interfaces = new InterfaceEntity();
                    interfaces.setDeviceId(configDTO.getDeviceId());
                }

                Map<String, Object> mapFromDb = (Map<String, Object>) interfaces.getPhyConfig();
                if (mapFromDb == null) {
                    mapFromDb = new HashMap<>();
                }
                mapFromDb.put(interfaceKey, interfaceConfig);
                interfaces.setPhyConfig(mapFromDb);
                interfaceRepository.save(interfaces);

                return ResponseEntity.ok(new BaseResponseDTO("Update successful", 200));
            }
            return ResponseEntity
                    .status(response.getStatusCode().value())
                    .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> deleteIngressGroupById(String deviceId, String id) {
        String url = "https://" + deviceId + ":2020/rest/v1/ingress_group/config/" + id;
        advanceCommonUtils.getUserLogin(deviceId);
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        HttpStatus status = response.getStatusCode();
        if (response != null && (response.getStatusCode() == HttpStatus.OK || response.getStatusCode() == HttpStatus.NO_CONTENT)) {
            return ResponseEntity.ok(new BaseResponseDTO("Deleted successfully", 200));
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));
    }
}