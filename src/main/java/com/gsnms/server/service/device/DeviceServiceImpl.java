package com.gsnms.server.service.device;

import com.arangodb.springframework.repository.ArangoRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.*;
import com.gsnms.server.dto.advanceResponse.acl.AclDTO;
import com.gsnms.server.dto.advanceResponse.lldp.LldpTopologyDTO;
import com.gsnms.server.entity.*;

import com.gsnms.server.entity.InterfaceStatisticsEntity;
import com.gsnms.server.entity.advance.*;
import com.gsnms.server.enums.EventDescriptionType;
import com.gsnms.server.enums.EventType;
import com.gsnms.server.repository.*;
import com.gsnms.server.repository.advance.*;
import com.gsnms.server.security.AuthUtil;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.utils.AppUtils;
import com.gsnms.server.utils.CommonUtils;
import com.gsnms.server.utils.EventLogger;
import com.gsnms.server.utils.ObjectToDtoConverter;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class DeviceServiceImpl implements DeviceService {

    private static final Logger LOGGER = LoggerFactory.getLogger(DeviceServiceImpl.class);
    @Autowired
    private DeviceRepository deviceRepository;
    @Autowired
    private IpDraftRepository ipDraftRepository;
    @Autowired
    private InterfacesRepository interfacesRepository;
    @Autowired
    private InterfaceEdgeRepository interfaceEdgeRepository;
    @Autowired
    private CommonService commonService;
    @Autowired
    private AlarmRepository alarmRepository;
    @Autowired
    private DeviceProcessInfoRepository deviceProcessInfoRepository;
    @Autowired
    private PollingIntervalRepository pollingIntervalRepository;
    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private CommonUtils commonUtils;

    @Autowired
    private PacketBrokerRepository packetBrokerCoordinatesRepository;

    @Autowired
    private RuleRepository ruleRepository;

    @Autowired
    private PortChannelRepository portChannelRepository;

    @Autowired
    private MapRepository mapRepository;

    @Autowired
    private DeviceLicenseRepository deviceLicenseRepository;

    @Autowired
    private AlarmEventRepository alarmEventRepository;

    @Autowired
    private UserAlertRepository userAlertRepository;

    @Autowired
    private SnmpCommunityRepository snmpCommunityRepository;

    @Autowired
    private SnmpTrapRepository snmpTrapRepository;

    @Autowired
    private ImageRepository imageRepository;

    @Autowired
    private RouteRepository routeRepository;

    @Autowired
    private UsersRepository usersRepository;

    @Autowired
    private InterfaceStatisticsRepository interfaceStatisticsRepository;


    @Autowired
    private AclRepository aclRepository;
    @Autowired
    private AclConfigRepository aclConfigRepository;
    @Autowired
    private ActionsRepository actionsRepository;
    @Autowired
    private AdvanceAlarmRepository advanceAlarmRepository;
    @Autowired
    private AdvanceDeviceRepository advanceDeviceRepository;
    @Autowired
    private DnsRepository dnsRepository;
    @Autowired
    private ElagRepository elagRepository;
    @Autowired
    private FlowRegexRepository flowRegexRepository;
    @Autowired
    private FlowRepository flowRepository;
    @Autowired
    private GreRepository greRepository;
    @Autowired
    private Gtpv2Repository gtpv2Repository;
    @Autowired
    private HttpRepository httpRepository;
    @Autowired
    private HwDpdkRepository hwDpdkRepository;
    @Autowired
    private IngressRepository ingressRepository;
    @Autowired
    private InterfaceRepository interfaceRepository;
    @Autowired
    private InterfaceStatsRepository interfaceStatsRepository;
    @Autowired
    private IpReassRepository ipReassRepository;
    @Autowired
    private LicenseRepository licenseRepository;
    @Autowired
    private NetflowRepository netflowRepository;
    @Autowired
    private RuleToActionRepository ruleToActionRepository;
    @Autowired
    private SflowRepository sflowRepository;
    @Autowired
    private SfrsyslogRepository sfrsyslogRepository;
    @Autowired
    private SftmRepository sftmRepository;
    @Autowired
    private SipRepository sipRepository;
    @Autowired
    private SnmpRepository snmpRepository;
    @Autowired
    private SysDebugRepository sysDebugRepository;
    @Autowired
    private SystemRepository systemRepository;
    @Autowired
    private SystemStatsRepository systemStatsRepository;
    @Autowired
    private TcpEncapRepository tcpEncapRepository;
    @Autowired
    private TcpipStackRepository tcpipStackRepository;
    @Autowired
    private TcpReassRepository tcpReassRepository;
    @Autowired
    private LldpRepository lldpRepository;
    @Autowired
    private DeviceRepository devicesRepository;
    @Autowired
    private AdvLldpRepository advLldpRepository;
    @Autowired
    private EventLogger eventLogger;

    public static String toJsonString(Map<String, String> map) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            return objectMapper.writeValueAsString(map);
        } catch (JsonProcessingException e) {
            e.printStackTrace();
            return null;
        }
    }

    @Override
    public ResponseEntity<BaseResponseDTO> saveDevices(DeviceDTO deviceDTO) throws IOException {
        if (deviceDTO.getIpAddress() != null) {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceDTO.getIpAddress());
            if (!devicesEntityOptional.isEmpty())
                return ResponseEntity.ok(new BaseResponseDTO("Given device is already exist!", 400));
        }

        // Capturing device details
        commonUtils.updateDeviceDetails(deviceDTO);

        // Log event
        eventLogger.logEvent(deviceDTO.getIpAddress(), EventType.INVENTORY, null, null, 200,
                AuthUtil.getCurrentUsername(), EventDescriptionType.DEVICE_ADDED.format(null));

        return ResponseEntity.ok(new BaseResponseDTO("Given device is added successfully", 200));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> updateDevice(DeviceDTO deviceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceDTO.getId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            devicesEntity.setUsername(deviceDTO.getUsername());
            devicesEntity.setPassword(deviceDTO.getPassword());
            deviceRepository.save(devicesEntity);
            // Log event
            eventLogger.logEvent(deviceDTO.getIpAddress(), EventType.INVENTORY, null, null, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.DEVICE_ADDED.format(null));
            return ResponseEntity.ok(new BaseResponseDTO("Given device is updated successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<DevicePagingResponseDTO> fetchDevicesWithPagination(PaginationDTO paginationDTO, Boolean isValid) {
        List<DeviceListResponseDTO> deviceListResponseDTOList = new ArrayList<>();
        List<String> validOsVerionList = Arrays.asList("sonic", "ocnos", "goldstone", "registered", "OCTEONTX");
        Long reachableCount = 0L, unReachableCount = 0L;
        Sort sortBy = null;
        String sortField = paginationDTO.getSortBy() != null ? paginationDTO.getSortBy() : "deviceId";
        if (paginationDTO.getSortOrder() != null && paginationDTO.getSortBy() != null && !paginationDTO.getSortBy().isEmpty()) {
            if (paginationDTO.getSortOrder().equals("ASC")) {
                sortBy = Sort.by(paginationDTO.getSortBy()).ascending();
            } else if (paginationDTO.getSortOrder().equals("DESC")) {
                sortBy = Sort.by(paginationDTO.getSortBy()).descending();
            } else {
                sortBy = Sort.by(paginationDTO.getSortBy()).ascending();
            }
        } else
            sortBy = Sort.by(sortField).ascending();
        Pageable paging = PageRequest.of(paginationDTO.getPageNo() - 1, paginationDTO.getPageSize(), sortBy);
        Page<DevicesEntity> devicesEntityList;
        if (paginationDTO.getDeviceId() != null)
            devicesEntityList = deviceRepository.findByDeviceIdContaining(paginationDTO.getDeviceId(), paging);
        else if (isValid) {
            devicesEntityList = deviceRepository.findByOsVersionIn(validOsVerionList, paging);
            reachableCount = deviceRepository.countByOsVersionInAndStatus(validOsVerionList, "Reachable");
            unReachableCount = deviceRepository.countByOsVersionInAndStatus(validOsVerionList, "Not Reachable");
        } else {
            devicesEntityList = deviceRepository.findByOsVersionNotIn(validOsVerionList, paging);
            reachableCount = deviceRepository.countByOsVersionNotInAndStatus(validOsVerionList, "Reachable");
            unReachableCount = deviceRepository.countByOsVersionNotInAndStatus(validOsVerionList, "Not Reachable");
        }

        int totalSize = Math.toIntExact(devicesEntityList.getTotalElements());

//        Iterable<DevicesEntity> devicesEntityIterable = deviceRepository.findAll();
        devicesEntityList.forEach(devicesEntity -> {
            //     if (!devicesEntity.getStatus().equals("Not Reachable")) {
            deviceListResponseDTOList.add(new DeviceListResponseDTO(devicesEntity));
            //     }
        });
        return ResponseEntity.ok(new DevicePagingResponseDTO(deviceListResponseDTOList, totalSize, reachableCount, unReachableCount));
    }

    @Override
    public ResponseEntity<Object> getInterfacesByDeviceId(String deviceId) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceId);
        if (devicesEntityOptional.isPresent()) {
            List<InterfaceResDTO> deviceInterfaceResponseDTOList = new ArrayList<>();
            InterfacePIUResponseDTO interfacePIUResponseDTO = new InterfacePIUResponseDTO();
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            if (!devicesEntity.getStatus().equals("Not Reachable")) {
                if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
                    List<SonicPortChannelInterfaceList> sonicPortChannelInterfaceList = devicesEntity.getPortChannelInterfaceList() != null ? devicesEntity.getPortChannelInterfaceList() : new ArrayList<>();
                    List<HashMap> interfaceMapList = (List<HashMap>) devicesEntity.getInterfaces();

                    ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
                    for (HashMap interfaceNode : interfaceMapList) {
                        SonicInterfaceResponseDTO sonicInterfaceResponseDTO = objectToDtoConverter.convertObjectToSonicInterfaceResponseDTO(interfaceNode);
                        deviceInterfaceResponseDTOList.add(new InterfaceResDTO(sonicInterfaceResponseDTO, sonicPortChannelInterfaceList));
                    }
                    deviceInterfaceResponseDTOList.sort(Comparator.comparing(InterfaceResDTO::extractNumericValue));
                    interfacePIUResponseDTO.setInterfaceList(deviceInterfaceResponseDTOList);
                    interfacePIUResponseDTO.setPortChannelDTOList(sonicPortChannelInterfaceList);
                    return ResponseEntity.ok(interfacePIUResponseDTO);
                }
            }
        }
        return ResponseEntity.ok(new BaseResponseDTO("Given Device Not Found", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteDeviceByDeviceId(DeviceListRequestDTO deviceListRequestDTO) {

        List<String> deviceIds = deviceListRequestDTO.getDeviceId();
        for (String deviceId : deviceIds) {
            Optional<DevicesEntity> devicesEntityList = deviceRepository.findByDeviceId(deviceId);

            if (devicesEntityList.isPresent()) {

                deviceRepository.delete(devicesEntityList.get());
                alarmEventRepository.deleteByDeviceId(deviceId);
                alarmRepository.deleteByDeviceId(deviceId);
                deviceLicenseRepository.deleteByDeviceId(deviceId);
                deviceProcessInfoRepository.deleteByDeviceId(deviceId);
                imageRepository.deleteByDeviceId(deviceId);
                interfaceStatisticsRepository.deleteByDeviceId(deviceId);
                ipDraftRepository.deleteByIpAddress(deviceId);

                List<InterfacesEntity> interfacesEntityList = interfacesRepository.findByFromLinkNameOrToLinkName(deviceId, deviceId);
                List<InterfaceEdgeEntity> interfaceEdgeEntityList = new ArrayList<>();
                for (int i = 0; i < interfacesEntityList.size(); i++) {
                    interfaceEdgeEntityList = interfaceEdgeRepository.findByFromOrTo(interfacesEntityList.get(i), interfacesEntityList.get(i));
                }
                // Delete related entities
                interfacesRepository.deleteAll(interfacesEntityList);
                interfaceEdgeRepository.deleteAll(interfaceEdgeEntityList);

                mapRepository.deleteByDeviceId(deviceId);
                packetBrokerCoordinatesRepository.deleteByDeviceId(deviceId);
                pollingIntervalRepository.deleteByDeviceId(deviceId);
                portChannelRepository.deleteByDeviceId(deviceId);
                ruleRepository.deleteByDeviceId(deviceId);
                snmpTrapRepository.deleteByDeviceId(deviceId);
                snmpCommunityRepository.deleteByDeviceId(deviceId);
                usersRepository.deleteByDeviceId(deviceId);
                routeRepository.deleteByDeviceId(deviceId);
            } else {
                Optional<AdvanceDeviceEntity> advdevicesEntityList = advanceDeviceRepository.findByDeviceId(deviceId);

                if (!advdevicesEntityList.isEmpty()) {
                    aclRepository.deleteByDeviceId(deviceId);
                    aclConfigRepository.deleteByDeviceId(deviceId);
                    actionsRepository.deleteByDeviceId(deviceId);
                    advanceAlarmRepository.deleteByDeviceId(deviceId);
                    dnsRepository.deleteByDeviceId(deviceId);
                    elagRepository.deleteByDeviceId(deviceId);
                    flowRegexRepository.deleteByDeviceId(deviceId);
                    flowRepository.deleteByDeviceId(deviceId);
                    greRepository.deleteByDeviceId(deviceId);
                    gtpv2Repository.deleteByDeviceId(deviceId);
                    httpRepository.deleteByDeviceId(deviceId);
                    hwDpdkRepository.deleteByDeviceId(deviceId);
                    ingressRepository.deleteByDeviceId(deviceId);
                    interfaceRepository.deleteByDeviceId(deviceId);
                    interfaceStatsRepository.deleteByDeviceId(deviceId);
                    ipReassRepository.deleteByDeviceId(deviceId);
                    licenseRepository.deleteByDeviceId(deviceId);
                    netflowRepository.deleteByDeviceId(deviceId);
                    ruleToActionRepository.deleteByDeviceId(deviceId);
                    sflowRepository.deleteByDeviceId(deviceId);
                    sfrsyslogRepository.deleteByDeviceId(deviceId);
                    sftmRepository.deleteByDeviceId(deviceId);
                    sipRepository.deleteByDeviceId(deviceId);
                    snmpRepository.deleteByDeviceId(deviceId);
                    sysDebugRepository.deleteByDeviceId(deviceId);
                    systemRepository.deleteByDeviceId(deviceId);
                    systemStatsRepository.deleteByDeviceId(deviceId);
                    tcpEncapRepository.deleteByDeviceId(deviceId);
                    tcpipStackRepository.deleteByDeviceId(deviceId);
                    tcpReassRepository.deleteByDeviceId(deviceId);
                    advLldpRepository.deleteByDeviceId(deviceId);
                    advanceDeviceRepository.deleteByDeviceId(deviceId);
                }
            }
            eventLogger.logEvent(deviceId, EventType.INVENTORY, null, null, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.DEVICE_DELETED.format(null));
        }

        /*
        List<InterfacesEntity> interfacesEntityList = new ArrayList<>();
        List<InterfaceEdgeEntity> interfaceEdgeEntityList = new ArrayList<>();

        // stop scheduler
//        Boolean isStopped = stopSchedulerService();

        List<DevicesEntity> devicesEntityList = deviceRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        if (!devicesEntityList.isEmpty()) {
            List<IpDraftEntity> ipDraftEntityList = ipDraftRepository.findByIpAddressIn(deviceListRequestDTO.getDeviceId());
            List<DeviceProcessEntity> deviceProcessEntityList = deviceProcessInfoRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
            List<EventEntity> eventEntityList = alarmRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
            devicesEntityList.stream().filter(device -> device.getOsVersion().equalsIgnoreCase("sonic")).forEach(device -> {
                List<PacketBrokerCoordinatesEntity> packetBrokerCoordinatesEntityList = packetBrokerCoordinatesRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
                List<RuleEntity> ruleEntityList = ruleRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
                List<PortChannelEntity> portChannelEntityList = portChannelRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
                List<MapEntity> mapEntityList = mapRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
                List<AlarmEventEntity> alarmEventEntityList = alarmEventRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
                packetBrokerCoordinatesRepository.deleteAll(packetBrokerCoordinatesEntityList);
                mapRepository.deleteAll(mapEntityList);
                ruleRepository.deleteAll(ruleEntityList);
                alarmEventRepository.deleteAll(alarmEventEntityList);
                portChannelRepository.deleteAll(portChannelEntityList);

            });

            List<DeviceLicenseEntity> deviceLicenseEntityList = deviceLicenseRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());

            for (int i = 0; i < deviceListRequestDTO.getDeviceId().size(); i++) {
                interfacesEntityList = interfacesRepository.findByFromLinkNameOrToLinkName(deviceListRequestDTO.getDeviceId().get(i), deviceListRequestDTO.getDeviceId().get(i));
            }

            for (int i = 0; i < interfacesEntityList.size(); i++) {
                interfaceEdgeEntityList = interfaceEdgeRepository.findByFromOrTo(interfacesEntityList.get(i), interfacesEntityList.get(i));
            }

            deviceRepository.deleteAll(devicesEntityList);
            ipDraftRepository.deleteAll(ipDraftEntityList);
            deviceProcessInfoRepository.deleteAll(deviceProcessEntityList);
            interfacesRepository.deleteAll(interfacesEntityList);
            interfaceEdgeRepository.deleteAll(interfaceEdgeEntityList);
            alarmRepository.deleteAll(eventEntityList);
            deviceLicenseRepository.deleteAll(deviceLicenseEntityList);
            List<String> deviceIds = deviceListRequestDTO.getDeviceId(); // Assuming getDeviceId() returns a List<String>
            if (deviceIds != null) {
                for (String deviceId : deviceIds) {
                    usersRepository.deleteByDeviceId(deviceId);
                }
            }
        }

        // capture Alarm
        commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DELETE_DEVICE_ALARM_DESC, AppUtils.DELETE_DEVICE_ALARM_TYPE, deviceListRequestDTO.getDeviceId().toString(), null, "200",String.valueOf(devicesEntityList));

        // update the scheduler to restart timings
//        if (Boolean.TRUE.equals(isStopped)) {
//            restartScheduler();
//        }*/
        return ResponseEntity.ok(new BaseResponseDTO("Given devices deleted successfully", 200));
    }

    private void restartScheduler() {
        List<PollingIntervalEntity> pollingIntervalEntityList = (List<PollingIntervalEntity>) pollingIntervalRepository.findAll();
        if (pollingIntervalEntityList.isEmpty()) {
            PollingIntervalEntity pollingIntervalEntity = new PollingIntervalEntity(15, 30);
            pollingIntervalRepository.save(pollingIntervalEntity);
            restTemplate.postForObject(AppUtils.START_DEVICE_SCHEDULER + 15, "", String.class);
            restTemplate.postForObject(AppUtils.START_DEVICE_PROCESS_SCHEDULER + 30, "", String.class);
        } else {
            restTemplate.postForObject(AppUtils.START_DEVICE_SCHEDULER + pollingIntervalEntityList.get(0).getDevicePollingInterval(), "", String.class);
            restTemplate.postForObject(AppUtils.START_DEVICE_PROCESS_SCHEDULER + pollingIntervalEntityList.get(0).getDeviceProcessPollingInterval(), "", String.class);
        }
    }

    private Boolean stopSchedulerService() {
        try {
            restTemplate.postForEntity(AppUtils.STOP_DEVICE_SCHEDULER, "", String.class);
            restTemplate.postForObject(AppUtils.STOP_DEVICE_PROCESS_SCHEDULER, "", String.class);
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
        return true;
    }

    @Override
    public ResponseEntity<Object> getInterfaceByDeviceId(InterfaceListRequestDTO interfaceListRequestDTO) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(interfaceListRequestDTO.getDeviceId()).get();
        JSONObject interfaceResultObj;
//        if (devicesEntity.getInterfaceResult() != null) {
//            interfaceResultObj = new JSONObject(devicesEntity.getInterfaceResult());
//            JSONArray interfaceArray = interfaceResultObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("interfaces").getJSONArray("interface");
//            for (int i = 0; i < interfaceArray.length(); i++) {
//                if (interfaceArray.getJSONObject(i).get("name").equals(interfaceListRequestDTO.getInterfaceName()))
//                    if (devicesEntity.getOsVersion().equalsIgnoreCase("goldstone"))
//                        return ResponseEntity.ok(new DeviceIfResponseDTO(interfaceArray.getJSONObject(i)));
//                    else if (devicesEntity.getOsVersion().equalsIgnoreCase("ocnos"))
//                        return ResponseEntity.ok(new DeviceIfResponseDTO(devicesEntity.getOsVersion(), interfaceArray.getJSONObject(i)));
//            }
//        }

        return ResponseEntity.ok(new BaseResponseDTO("Interfaces for given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> setInterfaceByDevice(DeviceIfRequestDTO deviceIfRequestDTO) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId()).get();
        String osVersion = devicesEntity.getOsVersion();

        if (osVersion.equalsIgnoreCase("sonic")) {
            return sonicDevicePostForObject(devicesEntity, deviceIfRequestDTO);
        }

        return ResponseEntity.ok(new BaseResponseDTO("Device OS version is not valid!", 400));
    }

    private ResponseEntity<Object> sonicDevicePostForObject(DevicesEntity devicesEntity, DeviceIfRequestDTO deviceIfRequestDTO) {
        Map<String, String> map = new HashMap<>();
        if (deviceIfRequestDTO.getAdminStatus() != null)
            map.put("admin_status", deviceIfRequestDTO.getAdminStatus() ? "up" : "down");
        if (deviceIfRequestDTO.getMtu() != null)
            map.put("mtu", deviceIfRequestDTO.getMtu());
        if (deviceIfRequestDTO.getSpeed() != null)
            map.put("speed", deviceIfRequestDTO.getSpeed() + "G");
        if (deviceIfRequestDTO.getBreakoutMode() != null)
            map.put("brkout_mode", deviceIfRequestDTO.getBreakoutMode());
        if (deviceIfRequestDTO.getDescription() != null)
            map.put("description", deviceIfRequestDTO.getDescription());

        String status = "";
        String url = "https://" + deviceIfRequestDTO.getDeviceId() + ":9898/interfaces/" + deviceIfRequestDTO.getName();
        status = restTemplate.postForObject(url, map, String.class);

        if (status != null && status.contains("errval")) {
            return ResponseEntity.ok(new BaseResponseDTO(status, 400));
        }

        List<HashMap> interfaceMapList = (List<HashMap>) devicesEntity.getInterfaces();
        for (HashMap interfaceNode : interfaceMapList) {
            if (interfaceNode.get("name").equals(deviceIfRequestDTO.getName())) {
                if (deviceIfRequestDTO.getAdminStatus() != null)
                    interfaceNode.put("adminStatus", deviceIfRequestDTO.getAdminStatus() ? "up" : "down");
                if (deviceIfRequestDTO.getMtu() != null)
                    interfaceNode.put("mtu", deviceIfRequestDTO.getMtu());
                if (deviceIfRequestDTO.getSpeed() != null)
                    interfaceNode.put("speed", deviceIfRequestDTO.getSpeed() + "G");
                if (deviceIfRequestDTO.getBreakoutMode() != null)
                    interfaceNode.put("breakoutMode", deviceIfRequestDTO.getBreakoutMode());
            }
        }

        devicesEntity.setInterfaces(interfaceMapList);
        deviceRepository.save(devicesEntity);

        try {
            ObjectMapper objectMapper = new ObjectMapper();
            String payload = objectMapper.writeValueAsString(map);

            eventLogger.logEvent(deviceIfRequestDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, payload, url, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_UPDATED.format("Interfaces"));
        } catch (JsonProcessingException e) {
            // handle exception, e.g. log it or throw a RuntimeException
            System.err.println("JSON serialization error: " + e.getMessage());
            throw new RuntimeException("Failed to serialize payload", e);
        }

        if (deviceIfRequestDTO.getLagValue() != null) {
            if (deviceIfRequestDTO.getIsLagRemoved() != null && deviceIfRequestDTO.getIsLagRemoved()) {
                updatePortChannelList(devicesEntity, deviceIfRequestDTO);
                return ResponseEntity.ok(new BaseResponseDTO("Device Updated Successfully", 200));
            }
            return portChannelGrouping(devicesEntity, devicesEntity.getPortChannelInterfaceList() != null ? devicesEntity.getPortChannelInterfaceList() : null, deviceIfRequestDTO);
        }
        return ResponseEntity.ok(new BaseResponseDTO("Device Updated Successfully", 200));
    }

    private void updatePortChannelList(DevicesEntity devicesEntity, DeviceIfRequestDTO deviceIfRequestDTO) {
        String portId = deviceIfRequestDTO.getLagValue().toString();
        String url = "https://" + devicesEntity.getDeviceId() + ":9898/channelgroup/" + portId + "/" + deviceIfRequestDTO.getName();
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();

        if (!status.contains("errval")) {
            List<SonicPortChannelInterfaceList> sonicPortChannelInterfaceList = devicesEntity.getPortChannelInterfaceList();
            if (sonicPortChannelInterfaceList != null) {
                for (SonicPortChannelInterfaceList portChannelNode : sonicPortChannelInterfaceList) {
                    if (portChannelNode.getMemberPorts() != null && !portChannelNode.getMemberPorts().isEmpty()) {
                        if (portChannelNode.getMemberPorts().contains(deviceIfRequestDTO.getName())) {
                            portChannelNode.getMemberPorts().remove(deviceIfRequestDTO.getName());
                        }
                    }
                }
            }
            devicesEntity.setPortChannelInterfaceList(sonicPortChannelInterfaceList);
            deviceRepository.save(devicesEntity);
            eventLogger.logEvent(devicesEntity.getDeviceId(), EventType.CONFIGURATION_CHANGE, null, url, response.getStatusCodeValue(),
                    AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_DELETED.format("PortChannel"));
        }
    }

    private ResponseEntity<Object> portChannelGrouping(DevicesEntity devicesEntity, List<SonicPortChannelInterfaceList> sonicPortChannelInterfaceList, DeviceIfRequestDTO deviceIfRequestDTO) {
        //  List<InterfacePortDTO> interfacePortDTOList = new ArrayList<>();
        String memberPorts = "";
        Boolean isUpdate = false;
        if (sonicPortChannelInterfaceList != null) {
            for (SonicPortChannelInterfaceList portChannelNode : sonicPortChannelInterfaceList) {
                String existingLagValue = portChannelNode.getName().replace("PortChannel", "");
                if (deviceIfRequestDTO.getLagValue() == Integer.valueOf(existingLagValue)) {
                    if (portChannelNode.getMemberPorts() != null && !portChannelNode.getMemberPorts().isEmpty()) {
                        isUpdate = true;
                        memberPorts = String.join(",", portChannelNode.getMemberPorts());
                        memberPorts = memberPorts + "," + deviceIfRequestDTO.getName();
                        portChannelNode.setMemberPorts(Arrays.asList(memberPorts.split(",")));
                        devicesEntity.setPortChannelInterfaceList(sonicPortChannelInterfaceList);
                    }
                }
            }
        }
        if (!isUpdate) {
            List<SonicPortChannelInterfaceList> sonicPortChannelInterfaceDTOList = new ArrayList<>();
            if (sonicPortChannelInterfaceList != null && !sonicPortChannelInterfaceList.isEmpty()) {
                sonicPortChannelInterfaceDTOList = sonicPortChannelInterfaceList;
            }
            memberPorts = deviceIfRequestDTO.getName();

            List<SonicPortChannelInterfaceList> devicePortChannelList = devicesEntity.getPortChannelInterfaceList();
            devicePortChannelList.removeIf(e -> {
                if (e.getMemberPorts() != null && e.getMemberPorts().isEmpty())
                    return e.getName().equals("PortChannel" + deviceIfRequestDTO.getLagValue());
                else
                    return false;
            });
            SonicPortChannelInterfaceList sonicPortChannelInterface = new SonicPortChannelInterfaceList();
            sonicPortChannelInterface.setName("PortChannel" + deviceIfRequestDTO.getLagValue());
            sonicPortChannelInterface.setAdminStatus(deviceIfRequestDTO.getAdminStatus() != null ? deviceIfRequestDTO.getAdminStatus() ? "up" : "down" : null);
            sonicPortChannelInterface.setMemberPorts(Arrays.asList(deviceIfRequestDTO.getName()));
            sonicPortChannelInterfaceDTOList.add(sonicPortChannelInterface);
            devicesEntity.setPortChannelInterfaceList(sonicPortChannelInterfaceDTOList);
            return setPortChannelInfo(memberPorts, deviceIfRequestDTO, devicesEntity);
        } else {
            devicesEntity.setPortChannelInterfaceList(sonicPortChannelInterfaceList);
            return setPortChannelInfo(deviceIfRequestDTO.getName(), deviceIfRequestDTO, devicesEntity);
        }
    }

    private ResponseEntity<Object> setPortChannelInfo(String memberPorts, DeviceIfRequestDTO deviceIfRequestDTO, DevicesEntity devicesEntity) {
        Map<String, String> map = new TreeMap<>();
        Optional.ofNullable(memberPorts).ifPresent(ethernetValue -> map.put("member_ports", memberPorts));
//        if (Optional.ofNullable(deviceIfRequestDTO.getAdminStatus()).isPresent()) {
//            map.put("admin_status", "down");
//        } else {
        map.put("admin_status", "up");
//        }
        String url ="https://" + deviceIfRequestDTO.getDeviceId() + ":9898/channelgroup/" + deviceIfRequestDTO.getLagValue();
        String status = restTemplate.postForObject(url, map, String.class);
        if (!status.contains("errval")) {
            deviceRepository.save(devicesEntity);
            LOGGER.info("PortChannel configured successfully!");
            try {
                ObjectMapper objectMapper = new ObjectMapper();
                String payload = objectMapper.writeValueAsString(map);

                eventLogger.logEvent(deviceIfRequestDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, payload, url, 200,
                        AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_CREATED.format("PortChannel"));
            } catch (JsonProcessingException e) {
                // handle exception, e.g. log it or throw a RuntimeException
                System.err.println("JSON serialization error: " + e.getMessage());
                throw new RuntimeException("Failed to serialize payload", e);
            }
            return ResponseEntity.ok(new BaseResponseDTO("Device Updated Successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO(status, 400));
    }

    @Override
    public ResponseEntity<List<AlarmResponseDTO>> fetchAlarms() {
        List<EventEntity> eventEntityList = new ArrayList<>();
        List<AlarmResponseDTO> alarmResponseDTOArrayList = new ArrayList<>();
        Iterable<EventEntity> alarmEntityIterable = alarmRepository.findAll();

        alarmEntityIterable.forEach(eventEntityList::add);
        eventEntityList.sort(Comparator.comparing(EventEntity::getCreatedDate).reversed());
        eventEntityList = eventEntityList.stream().limit(20).collect(Collectors.toList());

        eventEntityList.forEach(eventEntity -> alarmResponseDTOArrayList.add(new AlarmResponseDTO(eventEntity)));
        return ResponseEntity.ok(alarmResponseDTOArrayList);
    }

    @Override
    public ResponseEntity<List<SystemProcessInfoResponseDTO>> getSystemProcessInfo(DeviceIfRequestDTO deviceIfRequestDTO) {
        List<SystemProcessInfoResponseDTO> systemProcessInfoResponseDTOList = new ArrayList<>();
        Iterable<DeviceProcessEntity> deviceProcessEntityIterable;
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId()).get();
        Instant instant = Instant.now();
        if (deviceIfRequestDTO.getFilterBy() != null) {
            deviceProcessEntityIterable = deviceProcessInfoRepository.findByDeviceIdAndTimestampBetween(deviceIfRequestDTO.getDeviceId(), instant, instant.minus(deviceIfRequestDTO.getFilterBy(), ChronoUnit.HOURS));
        } else
            deviceProcessEntityIterable = deviceProcessInfoRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId());

        for (DeviceProcessEntity deviceProcessEntity : deviceProcessEntityIterable) {
            systemProcessInfoResponseDTOList.add(new SystemProcessInfoResponseDTO(devicesEntity, deviceProcessEntity));
        }
        return ResponseEntity.ok(systemProcessInfoResponseDTOList);
    }

    @Override
    public ResponseEntity<Object> getSystemInfo(String deviceId) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(deviceId).get();
        Object thermalList = new ArrayList<>(), fanList = new ArrayList<>(), psuList = new ArrayList<>(), piuList = new ArrayList<>(), portList = new ArrayList<>();
        Object sysInfo = new Object();

        ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
        if (devicesEntity.getSystemInfo() != null) {
            if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
                PlatformDTO platformDTO = objectToDtoConverter.convertObjectToPlatformDTODTO(devicesEntity.getSystemInfo());
                if (platformDTO.getFanList() != null)
                    fanList = platformDTO.getFanList();
                if (platformDTO.getPsuList() != null)
                    psuList = platformDTO.getPsuList();
                if (platformDTO.getThermalList() != null)
                    thermalList = platformDTO.getThermalList();
                if (platformDTO.getTransceiverInfo() != null)
                    portList = platformDTO.getTransceiverInfo();
                sysInfo = platformDTO.getSysVersionInfo() != null ? platformDTO.getSysVersionInfo() : null;
            }
            //  else if (devicesEntity.getOsVersion().equalsIgnoreCase("advancePB") ){

//                DeviceSystemInfoDTO deviceSystemInfoDTO = objectToDtoConverter.convertObjectToDeviceSystemInfoDTO(devicesEntity.getSystemInfo());
//                return ResponseEntity.ok(new DeviceSystemInfoResponseDTO(sysInfo));
//                return ResponseEntity.ok(devicesEntity.getSystemInfo());
//            }

        }
        return ResponseEntity.ok(new SystemInfoResponseDTO(thermalList, fanList, sysInfo, piuList, psuList, portList));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> updateCustomGraphList(DeviceInterfacesDTO deviceInterfaceDTO) {
//        if (deviceInterfaceDTO.getCustomGraphList().isEmpty())
//            return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given customs fields is empty", 400));
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            if (deviceInterfaceDTO.getCustomGraphList() != null && !deviceInterfaceDTO.getCustomGraphList().isEmpty()) {
                Set<String> customGraphList = devicesEntity.getCustomGraphFieldList() != null ? devicesEntity.getCustomGraphFieldList() : new HashSet<>();
                customGraphList.addAll(deviceInterfaceDTO.getCustomGraphList());
                devicesEntity.setCustomGraphFieldList(customGraphList);
            } else if (deviceInterfaceDTO.getDeletedFieldList() != null && !deviceInterfaceDTO.getDeletedFieldList().isEmpty()) {
                devicesEntity.getCustomGraphFieldList().removeAll(deviceInterfaceDTO.getDeletedFieldList());
            }
            deviceRepository.save(devicesEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Given custom graph is updated successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given custom graph fields is empty", 400));
    }

    @Override
    public ResponseEntity<Object> getCustomGraphList(DeviceInterfacesDTO deviceInterfaceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            CustomGraphResDTO customGraphResDTO = new CustomGraphResDTO(devicesEntity.getDeviceId(), devicesEntity.getCustomGraphFieldList());
            return ResponseEntity.ok(customGraphResDTO);
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> updateCustomOidList(DeviceInterfacesDTO deviceInterfaceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            List<CustomOidResponseDTO> customOidResponseDTOList = devicesEntity.getCustomOidFieldList() != null ? devicesEntity.getCustomOidFieldList() : new ArrayList<>();
            CustomOidResponseDTO customOidResponseDTO = new CustomOidResponseDTO(deviceInterfaceDTO.getName(), deviceInterfaceDTO.getOid());
            customOidResponseDTOList.add(customOidResponseDTO);
            devicesEntity.setCustomOidFieldList(customOidResponseDTOList);
            deviceRepository.save(devicesEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Given custom OID's is updated successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> getOidList(DeviceInterfacesDTO deviceInterfaceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
        List<CustomOidResponseDTO> customOidFieldList = new ArrayList<>();
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            List<DeviceProcessEntity> deviceProcessEntityIterable = (List<DeviceProcessEntity>) deviceProcessInfoRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
            for (int i = 0; i < deviceProcessEntityIterable.size(); i++) {
                if (deviceProcessEntityIterable.get(i).getCustomOidFieldList() != null) {
                    for (int j = 0; j < deviceProcessEntityIterable.get(i).getCustomOidFieldList().size(); j++)
                        customOidFieldList.add(new CustomOidResponseDTO(deviceProcessEntityIterable.get(i), deviceProcessEntityIterable.get(i).getCustomOidFieldList().get(j)));
                }
            }
            CustomGraphResDTO customGraphResDTO = new CustomGraphResDTO(devicesEntity.getDeviceId(), devicesEntity.getCustomOidFieldList(), customOidFieldList);
            return ResponseEntity.ok(customGraphResDTO);
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> deleteOidList(DeviceInterfacesDTO deviceInterfaceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            List<CustomOidResponseDTO> customOidResponseDTOList = devicesEntity.getCustomOidFieldList() != null ? devicesEntity.getCustomOidFieldList() : new ArrayList<>();
            customOidResponseDTOList.removeIf(e -> deviceInterfaceDTO.getOid().equals(e.getOid()));
            devicesEntity.setCustomOidFieldList(customOidResponseDTOList);
            deviceRepository.save(devicesEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Given custom OID's is updated successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> updateDevicePolling(DevicePollingRequestDTO devicePollingRequestDTO) {
        PollingIntervalEntity pollingIntervalEntity = new PollingIntervalEntity();
        List<PollingIntervalEntity> pollingIntervalEntityList = (List<PollingIntervalEntity>) pollingIntervalRepository.findAll();
        if (!pollingIntervalEntityList.isEmpty()) {
            pollingIntervalEntity = pollingIntervalEntityList.get(0);
        }
        if (devicePollingRequestDTO.getDevicePollingInterval() != null)
            pollingIntervalEntity.setDevicePollingInterval(devicePollingRequestDTO.getDevicePollingInterval());
        if (devicePollingRequestDTO.getDevicePollingProcessInterval() != null)
            pollingIntervalEntity.setDeviceProcessPollingInterval(devicePollingRequestDTO.getDevicePollingProcessInterval());
        if (devicePollingRequestDTO.getSyslogId() != null) {
            pollingIntervalEntity.setSyslogId(devicePollingRequestDTO.getSyslogId());
           // pollingIntervalRepository.save(pollingIntervalEntity);

            List<DevicesEntity> devicesEntityList = (List<DevicesEntity>) deviceRepository.findAll();

            // Update System log polling interval
            commonUtils.updateSysLogsWithDevice(devicePollingRequestDTO.getSyslogId(), devicesEntityList);
          //  pollingIntervalRepository.save(pollingIntervalEntity);
        }
        pollingIntervalRepository.save(pollingIntervalEntity);
        // Log event
        eventLogger.logEvent(null, EventType.CONFIGURATION_CHANGE, null, null, 200,
                AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_UPDATED.format("Devices Polling"));
        return ResponseEntity.ok(new BaseResponseDTO("Given polling details is updated successfully", 200));
    }

    @Override
    public ResponseEntity<Object> getDevicePolling() {
        List<PollingIntervalEntity> pollingIntervalEntityList = (List<PollingIntervalEntity>) pollingIntervalRepository.findAll();
        return ResponseEntity.ok(pollingIntervalEntityList);
    }

    @Override
    public ResponseEntity<Object> getDeviceCredentials(InterfaceListRequestDTO requestDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(requestDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            Optional<DeviceLicenseEntity> deviceLicenseEntityOptional = deviceLicenseRepository.findByDeviceId(requestDTO.getDeviceId());
            return ResponseEntity.ok(new DeviceInfoResponseDTO(devicesEntityOptional.get(), deviceLicenseEntityOptional));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> configureLicense(LicenseDTO licenseDTO) {
        Optional<DevicesEntity> devicesEntity = deviceRepository.findByDeviceId(licenseDTO.getDeviceId());
        if (devicesEntity.isPresent()) {
            DevicesEntity devices = devicesEntity.get();
            if (devices.getOsVersion().equals("sonic")) {
                Map<String, String> map = new HashMap<>();
                Optional.ofNullable(licenseDTO.getLicense()).ifPresent(license -> map.put("license", license));
                String url = "https://" + licenseDTO.getDeviceId() + ":9898/license";
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);
                HttpEntity<String> entity = new HttpEntity<>(CommonUtils.toJsonString(map), headers);
                ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
                String status = response.getBody();
                DeviceLicenseEntity deviceLicenseEntity = new DeviceLicenseEntity();
                Optional<DeviceLicenseEntity> deviceLicenseEntityOptional = deviceLicenseRepository.findByDeviceId(licenseDTO.getDeviceId());
                if (deviceLicenseEntityOptional.isPresent()) {
                    deviceLicenseEntity = deviceLicenseEntityOptional.get();
                }
                deviceLicenseEntity.setDeviceId(licenseDTO.getDeviceId());
                deviceLicenseEntity.setLicenseKey(licenseDTO.getLicense());
                if (!status.contains("errval")) {
                    deviceLicenseEntity.setIsVerified(true);
                    deviceLicenseEntity.setStatus("License key verified successfully");
                    eventLogger.logEvent(licenseDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, null, url, response.getStatusCodeValue(),
                            AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_UPDATED.format("License"));
                } else {
                    deviceLicenseEntity.setIsVerified(false);
                    deviceLicenseEntity.setStatus("License key not verified");
                }
                deviceLicenseRepository.save(deviceLicenseEntity);
                return ResponseEntity.ok(new BaseResponseDTO("License validation done successfully!", 200));
            }
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: License validation failed", 400));
    }

    @Override
    public ResponseEntity<Object> rebootDevice(RebootDTO rebootDTO) {
        Optional<DevicesEntity> devicesEntity = deviceRepository.findByDeviceId(rebootDTO.getDeviceId());
        if (devicesEntity.isPresent()) {
            DevicesEntity devices = devicesEntity.get();
            if (devices.getOsVersion().equals("sonic")) {
                HashMap map = new HashMap<>();
                if (rebootDTO.getConfigsave() != null && rebootDTO.getConfigsave().equalsIgnoreCase("true"))
                    map.put("configsave", "true");
                //    map.put("configsave", "false");
                String url = "https://" + rebootDTO.getDeviceId() + ":9898/reboot";
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);
                HttpEntity<String> entity = new HttpEntity<>(toJsonString(map), headers);
                restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
                // if (response.getStatusCode().equals(200)) {
                devices.setStatus("Not Reachable");
                deviceRepository.save(devices);
                // }
            }
        }
        return ResponseEntity.ok(new BaseResponseDTO("Reboot Successful", 200));
    }

    @Override
    public ResponseEntity<Object> registerDevice(String deviceId) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceId);
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            devicesEntity.setOsVersion("registered");
            deviceRepository.save(devicesEntity);
        }
        return ResponseEntity.ok(new BaseResponseDTO("Registered Successfully", 200));
    }

    @Override
    public ResponseEntity<Object> getMapList(String deviceId) {
        List<MapEntity> mapEntityList = mapRepository.findByDeviceId(deviceId);

        for (MapEntity mapEntity : mapEntityList) {
            // Using the updated getRuleIds method to fetch only rule IDs
            List<String> ruleIdList = getRuleIds(mapEntity.getDeviceId(), mapEntity.getMapId());

            // Setting the ruleList as the list of rule IDs
            mapEntity.setRuleIdList(ruleIdList.isEmpty() ? new ArrayList<>() : ruleIdList);
        }

        return ResponseEntity.ok(mapEntityList);
    }

    private List<String> getRuleIds(String deviceId, String mapEntityMapId) {
        List<String> ruleIdList = new ArrayList<>();
        List<RuleEntity> ruleEntities = ruleRepository.findByDeviceIdAndMapId(deviceId, mapEntityMapId);

        for (RuleEntity ruleEntity : ruleEntities) {
            ruleIdList.add(String.valueOf(ruleEntity.getRuleId()));
        }
        return ruleIdList;
    }


    //    @Override
    @Override
    public ResponseEntity<Object> getMapRulePageList(PaginationDTO paginationDTO) {
        Pageable paging = PageRequest.of(paginationDTO.getPageNo() - 1, paginationDTO.getPageSize());
        List<MapRuleResponseListDTO> mapRuleResponseList = new ArrayList<>();

        Map<String, Object> response = new HashMap<>();
        int totalItems = 0;
        if (!Objects.equals(paginationDTO.getDeviceId(), null) && !Objects.equals(paginationDTO.getMapId(), null)) {

            Page<MapEntity> mapEntityPage = mapRepository.findByDeviceIdAndMapId(paginationDTO.getDeviceId(), paginationDTO.getMapId(), paging);
//            List<MapEntity> mapEntityList = mapEntityOptional.map(Collections::singletonList).orElse(Collections.emptyList());
            List<MapEntity> mapEntityList = mapEntityPage.getContent();
            totalItems += mapEntityPage.getTotalElements();
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(paginationDTO.getDeviceId());
            if (devicesEntityOptional.isPresent()) {
                DevicesEntity devicesEntity = devicesEntityOptional.get();
                mapRuleResponseList = processMapEntities(mapEntityList, paginationDTO.getDeviceId(), paginationDTO.getMapId(), mapRuleResponseList, devicesEntity.getHostname());
            }
        } else {
            // Process for all deviceIds
            List<String> deviceIds = deviceRepository.findAllDeviceIds();
            for (String deviceId : deviceIds) {
                Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceId);
                if (devicesEntityOptional.isPresent()) {
                    DevicesEntity devicesEntity = devicesEntityOptional.get();
                    Page<MapEntity> mapEntityPage = mapRepository.findByDeviceId(deviceId, paging);
                    List<MapEntity> mapEntityList = mapEntityPage.getContent();
                    totalItems += mapEntityPage.getTotalElements();
                    mapRuleResponseList = processMapEntities(mapEntityList, deviceId, null, mapRuleResponseList, devicesEntity.getHostname());
                }
            }
        }
        //response = acllist(response);
        response.put("totalItems", totalItems);
        response.put("devices", mapRuleResponseList);
        response.put("totalPages", calculateTotalPages(mapRuleResponseList.size(), paginationDTO.getPageSize()));

        return ResponseEntity.ok(response);
    }

    private List<MapRuleResponseListDTO> processMapEntities(List<MapEntity> mapEntityList, String deviceId, String mapId, List<MapRuleResponseListDTO> mapRuleResponseList, String hostname) {
        for (MapEntity mapEntity : mapEntityList) {
            MapRuleResponseListDTO mapRuleDTO = new MapRuleResponseListDTO();
            mapRuleDTO.setDeviceId(mapEntity.getDeviceId());
            mapRuleDTO.setHostname(hostname);
            mapRuleDTO.setFrom(mapEntity.getFrom());
            mapRuleDTO.setTo(mapEntity.getTo());
            mapRuleDTO.setPushVlan(mapEntity.getPushVlan());
            mapRuleDTO.setDescription(mapEntity.getDescription());
            mapRuleDTO.setIsCLI(mapEntity.getIsCLI());
            mapRuleDTO.setMapId(mapEntity.getMapId());

            List<RuleResponseDTO> ruleDTOList = getRuleDTOs(deviceId, mapEntity.getMapId(), mapId);
            mapRuleDTO.setRuleList(ruleDTOList);  // Will set [] if there is no rulelist
            mapRuleResponseList.add(mapRuleDTO);

        }
        return mapRuleResponseList;
    }

    private List<RuleResponseDTO> getRuleDTOs(String deviceId, String mapEntityMapId, String paginationMapId) {
        List<RuleResponseDTO> ruleDTOList = new ArrayList<>();
        List<RuleEntity> ruleEntities;
        Set<String> uniqueRuleIds = new HashSet<>();


        if (paginationMapId != null) {
            ruleEntities = ruleRepository.findByDeviceIdAndMapId(deviceId, paginationMapId);
        } else {
            ruleEntities = ruleRepository.findByDeviceIdAndMapId(deviceId, mapEntityMapId);
        }

        for (RuleEntity ruleEntity : ruleEntities) {

            String ruleId = String.valueOf(ruleEntity.getRuleId());

            // Skip if this rule ID has already been added
            if (uniqueRuleIds.contains(ruleId)) {
                continue;
            }
            RuleResponseDTO ruleDTO = new RuleResponseDTO();
            ruleDTO.setRuleId(String.valueOf(ruleEntity.getRuleId()));
            ruleDTO.setAction(ruleEntity.getAction());
            ruleDTO.setIpdst(ruleEntity.getIpdst());
            ruleDTO.setTtl(ruleEntity.getTtl());
            ruleDTO.setProtocol(ruleEntity.getProtocol());
            ruleDTO.setCounters(String.valueOf(ruleEntity.getCounters()));
            ruleDTO.setPriority(ruleEntity.getPriority());
            ruleDTO.setStats(ruleEntity.getStats());
            ruleDTO.setSrcmac(ruleEntity.getSrcmac());
            ruleDTO.setDestmac(ruleEntity.getDestmac());
            ruleDTO.setEthertype(ruleEntity.getEthertype());
            ruleDTO.setIpsrc(ruleEntity.getIpsrc());
            ruleDTO.setSrcipv6(ruleEntity.getSrcipv6());
            ruleDTO.setSmask(ruleEntity.getSmask());
            ruleDTO.setDstipv6(ruleEntity.getDstipv6());
            ruleDTO.setDmask(ruleEntity.getDmask());
            ruleDTO.setSrc_l4port(ruleEntity.getSrc_l4port());
            ruleDTO.setDst_l4port(ruleEntity.getDst_l4port());

            ruleDTOList.add(ruleDTO);
            uniqueRuleIds.add(ruleId);  // Mark this rule ID as added
        }

        return ruleDTOList;
    }

    private Map<String, Object> acllist (Map<String, Object> object1) {

        List<String> deviceIds = advanceDeviceRepository.findAllDeviceIds();

        Map<String, Object> aclConfig = new HashMap<>();
        Map<String, Object> ingressConfig = new HashMap<>();
        Map<String, Object> ruleToActionConfig = new HashMap<>();

        Map<String, List<AclDTO>> aclGroupRulesMap = new HashMap<>();
        for (String deviceId : deviceIds) {
            Optional<AdvanceDeviceEntity> devicesEntityOptional = advanceDeviceRepository.findByDeviceId(deviceId);
            if (devicesEntityOptional.isPresent()) {
                Optional<AclEntity> aclEntityOptional = aclRepository.findByDeviceId(deviceId);
                if (aclEntityOptional.isPresent()) {
                    AclEntity acl = aclEntityOptional.get();
                    aclConfig = (Map<String, Object>) acl.getConfig();
                }
                Optional<IngressEntity> ingressEntityOptional = ingressRepository.findByDeviceId(deviceId);
                if (ingressEntityOptional.isPresent()) {
                    IngressEntity ingress = ingressEntityOptional.get();
                    ingressConfig = (Map<String, Object>) ingress.getConfig();
                }
                Optional<RuleToActionEntity> ruleToActionEntityOptional = ruleToActionRepository.findByDeviceId(deviceId);
                if (ruleToActionEntityOptional.isPresent()) {
                    RuleToActionEntity ruleToAction = ruleToActionEntityOptional.get();
                    ruleToActionConfig = (Map<String, Object>) ruleToAction.getConfig();
                }

                // Process ACL configurations
                Map<String, Integer> igAclRuleGroups = extractAclRuleGroups(ingressConfig); // (e.g.IG48=48)

                for (Map.Entry<String, Object> aclGroupEntry : aclConfig.entrySet()) {
                    String groupKey = aclGroupEntry.getKey(); // e.g., "group_9"
                    Map<String, Object> aclGroupRules = (Map<String, Object>) aclGroupEntry.getValue();

                    List<AclDTO> ruleList = new ArrayList<>();

                    // Extract number after the underscore from groupKey (e.g., "group_9" -> 9)
                    String groupNumberStr = groupKey.split("_")[1];
                    int groupNumber = Integer.parseInt(groupNumberStr);

                    String igname = igAclRuleGroups.entrySet().stream()
                            .filter(entry -> entry.getValue().equals(groupNumber))
                            .map(Map.Entry::getKey)
                            .findFirst()
                            .orElse(null);

                    // Iterate over each rule in the group
                    for (Map.Entry<String, Object> aclRuleEntry : aclGroupRules.entrySet()) {

                        String ruleKey = aclRuleEntry.getKey(); // e.g., "9", "10", etc.
                        Map<String, Object> ruleDetails = (Map<String, Object>) aclRuleEntry.getValue();

                        // Create AclDTOArray for each rule
                        AclDTO aclDTOArray = new AclDTO();
                        aclDTOArray.setDeviceId(deviceId);
                        aclDTOArray.setFrom(igname);
                        aclDTOArray.setRule(aclRuleEntry); // Set the rule details

                        if (igname != null) {
                            processRuleToAction(aclDTOArray, igname, ruleToActionConfig, ruleKey);
                        }

                        /* for (Map.Entry<String, Object> ruleToActionEntry : ruleToActionConfig.entrySet()) {
                            String igKey = ruleToActionEntry.getKey();  // e.g., "IG48", "IG49"

                            if (igKey.equals(igname)) {
                                Map<String, Object> ingressCfg = (Map<String, Object>) ruleToActionEntry.getValue();
                                Map<String, Object> ruleToActionMap = (Map<String, Object>) ingressCfg.get("ingress_config");
                                Map<String, Object> ruleToAction = (Map<String, Object>) ruleToActionMap.get("rule_to_action");

                                for (Map.Entry<String, Object> ruleToActionPair : ruleToAction.entrySet()) {
                                    String actionKey = ruleToActionPair.getKey(); // ruleKey e.g., 45, 12
                                    Long actionValue = (Long) ruleToActionPair.getValue();

                                    if (actionKey.toString().equals(aclDTOArray.getFrom())) {
                                        // Match found: ruleKey equals getFrom, set the value for setTo
                                        aclDTOArray.setTo(actionValue.toString()); // Set 'to' with the matched action value
                                    }
                                }
                            }
                        } */
                        // Add the rule to the list
                        ruleList.add(aclDTOArray);
                    }
                    // Map the groupKey to the list of rules
                    if (ruleList != null && !ruleList.isEmpty()) {
                        aclGroupRulesMap.put(groupKey, ruleList);
                    }
                }
            }
        }
        object1.put("aclGroupRules", aclGroupRulesMap);
        return object1;
    }

    private Map<String, Integer> extractAclRuleGroups(Map<String, Object> ingressConfig) {
        Map<String, Integer> igAclRuleGroupMap = new HashMap<>();
        for (Map.Entry<String, Object> entry : ingressConfig.entrySet()) {
            String igIndex = entry.getKey(); // Example: "IG48"
            Object config = entry.getValue();

            if (config instanceof Map) {
                Map<String, Object> configMap = (Map<String, Object>) config;
                if (configMap.containsKey("ingress_config")) {
                    Map<String, Object> ingressCfg = (Map<String, Object>) configMap.get("ingress_config");

                    if (ingressCfg.containsKey("acl_rule_group")) {
                        Object aclRuleGroup = ingressCfg.get("acl_rule_group");
                        if (aclRuleGroup instanceof List) {
                            List<Long> aclRuleGroupList = (List<Long>) aclRuleGroup;

                            if (!aclRuleGroupList.isEmpty()) {
                                igAclRuleGroupMap.put(igIndex, aclRuleGroupList.get(0).intValue());
                            }
                        }
                    }
                }
            }
        }
        return igAclRuleGroupMap;
    }
    private void processRuleToAction(AclDTO aclDTO, String igname, Map<String, Object> ruleToActionConfig, String ruleKey) {
        Map<String, Object> ingressCfg = (Map<String, Object>) ruleToActionConfig.get(igname);
        if (ingressCfg != null) {
            Map<String, Object> ruleToActionMap = (Map<String, Object>)
                    ((Map<String, Object>) ingressCfg.get("ingress_config"))
                            .get("rule_to_action");
            if (ruleToActionMap != null && ruleToActionMap.containsKey(ruleKey)) {
                aclDTO.setTo(ruleToActionMap.get(ruleKey).toString());
            }
        }
    }


    private int calculateTotalPages(int totalItems, int pageSize) {
        return (int) Math.ceil((double) totalItems / pageSize);
    }

//    public ResponseEntity<Object> getMapRulePageList(PaginationDTO paginationDTO) {
//        Pageable paging = PageRequest.of(paginationDTO.getPageNo() - 1, paginationDTO.getPageSize());
//        List<String> deviceIds = deviceRepository.findAllDeviceIds();
//        List<MapRuleResponseListDTO> mapRuleResponseList = new ArrayList<>();
//        Map<String, Object> response = new HashMap<>();
//        Page<MapEntity> mapEntityPage = null;
//        int totalItems = 0;  // Accumulator for total items
//        int totalPages = 0;
//
//        if(paginationDTO.getDeviceId()!=null){
//            List<MapEntity> mapEntityList = mapRepository.findByDeviceId(paginationDTO.getDeviceId());
//            for (MapEntity mapEntity : mapEntityList) {
//                MapRuleResponseListDTO mapRuleDTO = new MapRuleResponseListDTO();
//                mapRuleDTO.setDeviceId(mapEntity.getDeviceId());
//                mapRuleDTO.setFrom(mapEntity.getFrom());
//                mapRuleDTO.setTo(mapEntity.getTo());
//                mapRuleDTO.setPushVlan(mapEntity.getPushVlan());
//                mapRuleDTO.setDescription(mapEntity.getDescription());
//                mapRuleDTO.setIsCLI(mapEntity.getIsCLI());
//                mapRuleDTO.setMapId(mapEntity.getMapId());
//
//                List<RuleEntity> ruleEntities = ruleRepository.findByDeviceIdAndMapId(paginationDTO.getDeviceId(), paginationDTO.getMapId());
//                List<RuleResponseDTO> ruleDTOList = new ArrayList<>();
//
//                for (RuleEntity ruleEntity : ruleEntities) {
//                    RuleResponseDTO ruleDTO = new RuleResponseDTO();
//                    ruleDTO.setRuleId(String.valueOf(ruleEntity.getRuleId()));
//                    ruleDTO.setAction(ruleEntity.getAction());
//                    ruleDTO.setIpdst(ruleEntity.getIpdst());
//                    ruleDTO.setTtl(ruleEntity.getTtl());
//                    ruleDTO.setProtocol(ruleEntity.getProtocol());
//                    ruleDTO.setCounters(String.valueOf(ruleEntity.getCounters()));
//                    ruleDTO.setPriority(ruleEntity.getPriority());
//                    ruleDTO.setStats(ruleEntity.getStats());
//                    ruleDTO.setSrcmac(ruleEntity.getSrcmac());
//                    ruleDTO.setDestmac(ruleEntity.getDestmac());
//                    ruleDTO.setEthertype(ruleEntity.getEthertype());
//                    ruleDTO.setIpsrc(ruleEntity.getIpsrc());
//                    ruleDTO.setSrcipv6(ruleEntity.getSrcipv6());
//                    ruleDTO.setSmask(ruleEntity.getSmask());
//                    ruleDTO.setDstipv6(ruleEntity.getDstipv6());
//                    ruleDTO.setDmask(ruleEntity.getDmask());
//                    ruleDTO.setSrc_l4port(ruleEntity.getSrc_l4port());
//                    ruleDTO.setDst_l4port(ruleEntity.getDst_l4port());
////                ruleDTO.setInnervlan(rule.getInnervlan());
////                ruleDTO.setOutervlan(rule.getOutervlan());
////                ruleDTO.setIsMatchAll(rule.getIsMatchAll());
//
//                    ruleDTOList.add(ruleDTO);
//                }
//
//                mapRuleDTO.setRuleList(ruleDTOList);
//                mapRuleResponseList.add(mapRuleDTO);
//            }
//
//
//
//        }else {
//            for (String deviceId : deviceIds) {
//                System.out.println("Processing deviceId: " + deviceId);
//
//                mapEntityPage = mapRepository.findByDeviceId(deviceId, paging);
//                List<MapEntity> mapEntityList = mapEntityPage.getContent();
//                totalItems += mapEntityPage.getTotalElements();
//                totalPages += mapEntityPage.getTotalPages();
//
//                for (MapEntity mapEntity : mapEntityList) {
//                    MapRuleResponseListDTO mapDTO = new MapRuleResponseListDTO();
//                    mapDTO.setDeviceId(mapEntity.getDeviceId());
//                    mapDTO.setFrom(mapEntity.getFrom());
//                    mapDTO.setTo(mapEntity.getTo());
//                    mapDTO.setPushVlan(mapEntity.getPushVlan());
//                    mapDTO.setDescription(mapEntity.getDescription());
//                    mapDTO.setIsCLI(mapEntity.getIsCLI());
//                    mapDTO.setMapId(mapEntity.getMapId());
//
//                    Page<RuleEntity> ruleEntityPage = ruleRepository.findByDeviceIdAndMapId(deviceId, mapEntity.getMapId(), paging);
//                    List<RuleEntity> ruleEntities = ruleEntityPage.getContent();
//                    List<RuleResponseDTO> ruleDTOList = new ArrayList<>();
//
//                    for (RuleEntity ruleEntity : ruleEntities) {
//                        RuleResponseDTO ruleDTO = new RuleResponseDTO();
//                        ruleDTO.setRuleId(String.valueOf(ruleEntity.getRuleId()));
//                        ruleDTO.setAction(ruleEntity.getAction());
//                        ruleDTO.setIpdst(ruleEntity.getIpdst());
//                        ruleDTO.setTtl(ruleEntity.getTtl());
//                        ruleDTO.setProtocol(ruleEntity.getProtocol());
//                        ruleDTO.setCounters(String.valueOf(ruleEntity.getCounters()));
//                        ruleDTO.setPriority(ruleEntity.getPriority());
//                        ruleDTO.setStats(ruleEntity.getStats());
//                        ruleDTO.setSrcmac(ruleEntity.getSrcmac());
//                        ruleDTO.setDestmac(ruleEntity.getDestmac());
//                        ruleDTO.setEthertype(ruleEntity.getEthertype());
//                        ruleDTO.setIpsrc(ruleEntity.getIpsrc());
//                        ruleDTO.setSrcipv6(ruleEntity.getSrcipv6());
//                        ruleDTO.setSmask(ruleEntity.getSmask());
//                        ruleDTO.setDstipv6(ruleEntity.getDstipv6());
//                        ruleDTO.setDmask(ruleEntity.getDmask());
//                        ruleDTO.setSrc_l4port(ruleEntity.getSrc_l4port());
//                        ruleDTO.setDst_l4port(ruleEntity.getDst_l4port());
//
//                        ruleDTOList.add(ruleDTO);
//                    }
//
//                    if (!ruleDTOList.isEmpty()) {
//                        mapDTO.setRuleList(ruleDTOList);
//                        mapRuleResponseList.add(mapDTO);
//                    }
//                }
//            } //for loop device id
//        }//closing else part
//        response.put("devices", mapRuleResponseList);
////        response.put("currentPage", mapEntityPage.getNumber());
//        response.put("totalItems", mapRuleResponseList.size());
//        response.put("totalPages", totalPages);
//        return ResponseEntity.ok(response);
//    }

    @Override
    public ResponseEntity<StatisticsDTO> getInterfaceStatisticsWithFilter(DeviceIfRequestDTO deviceIfRequestDTO) {

        List<InterfaceStatisticsDTO> interfaceStatisticsDTOList = new ArrayList<>();
        Iterable<InterfaceStatisticsEntity> interfaceStatisticsEntityIterable;
        Instant instant = Instant.now();

        // Fetch data based on filter
        if (deviceIfRequestDTO.getFilterBy() != null) {
            interfaceStatisticsEntityIterable = interfaceStatisticsRepository.findByDeviceIdAndTimestampBetween(
                    deviceIfRequestDTO.getDeviceId(), instant, instant.minus(deviceIfRequestDTO.getFilterBy(), ChronoUnit.MINUTES));
        } else {
            interfaceStatisticsEntityIterable = interfaceStatisticsRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId());
        }

        // Process each entity and populate the DTO list
        for (InterfaceStatisticsEntity interfaceStatisticsEntity : interfaceStatisticsEntityIterable) {

            List<HashMap> interfaceMapList = (List<HashMap>) interfaceStatisticsEntity.getInterfaces(); // Ensure getInterfaces() does not return null

            if (interfaceMapList != null) {
                for (HashMap interfaceNode : interfaceMapList) {
                    String name = interfaceNode.get("name").toString();

                    // Check if an interface name is specified
                    if (deviceIfRequestDTO.getName() != null) {
                        // Only proceed if the name matches
                        if (deviceIfRequestDTO.getName().equals(name)) {
                            HashMap countersMap = (HashMap) interfaceNode.get("counters");
                            Boolean isLicensed = (Boolean) interfaceNode.getOrDefault("isLicensed", false);
                            CountersDTO countersDTO = (countersMap != null && !countersMap.isEmpty()) ? new CountersDTO(countersMap) : new CountersDTO();

                            interfaceStatisticsDTOList.add(new InterfaceStatisticsDTO(name, isLicensed, countersDTO, interfaceStatisticsEntity.getTimestamp()));
                            break; // Break after finding the specific interface
                        }
                    } else {
                        // If no name is specified, add all interfaces
                        HashMap countersMap = (HashMap) interfaceNode.get("counters");
                        Boolean isLicensed = (Boolean) interfaceNode.getOrDefault("isLicensed", false);
                        CountersDTO countersDTO = (countersMap != null && !countersMap.isEmpty()) ? new CountersDTO(countersMap) : new CountersDTO();

                        interfaceStatisticsDTOList.add(new InterfaceStatisticsDTO(name, isLicensed, countersDTO, interfaceStatisticsEntity.getTimestamp()));
                    }
                }
            }
/*
            if (interfaceMapList != null) {
                for (HashMap interfaceNode : interfaceMapList) {
                    String name = interfaceNode.get("name").toString();
                    HashMap countersMap = (HashMap) interfaceNode.get("counters");
                    Boolean isLicensed = (Boolean) interfaceNode.getOrDefault("isLicensed", false);
                    CountersDTO countersDTO = (countersMap != null && countersMap.isEmpty()) ? new CountersDTO() : new CountersDTO(countersMap);
                    if (deviceIfRequestDTO.getName() == name) {
                        interfaceStatisticsDTOList.add(new InterfaceStatisticsDTO(name, isLicensed, countersDTO, interfaceStatisticsEntity.getTimestamp()));
                        break;
                    }
                }
            }*/
        }

        StatisticsDTO statisticsDTO = new StatisticsDTO(interfaceStatisticsDTOList);

        return ResponseEntity.ok(statisticsDTO);
    }

    @Override
    public ResponseEntity<StatisticsDTO> getInterfaceStatistics(DeviceInterfacesDTO deviceInterfaceDTO) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId()).get();

        List<InterfaceStatisticsDTO> interfaceStatisticsDTOList = new ArrayList<>();
        Instant instant = Instant.now();


        List<HashMap> interfaceMapList = (List<HashMap>) devicesEntity.getInterfaces();
        if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
            for (HashMap interfaceNode : interfaceMapList) {

                String name = interfaceNode.get("name").toString();
                HashMap countersMap = (HashMap) interfaceNode.get("counters");
                Boolean isLicensed = (Boolean) interfaceNode.getOrDefault("isLicensed", false);
                CountersDTO countersDTO = (countersMap != null && countersMap.isEmpty()) ? new CountersDTO() : new CountersDTO(countersMap);
                interfaceStatisticsDTOList.add(new InterfaceStatisticsDTO(name, isLicensed, countersDTO, instant));
            }
        }
        interfaceStatisticsDTOList.sort(Comparator.comparing(InterfaceStatisticsDTO::extractNumericValue));
        return ResponseEntity.ok(new StatisticsDTO(interfaceStatisticsDTOList));
    }

    @Override
    public ResponseEntity<OpticalMonitoringResponseDTO> getOpticalMonitoringInfo(DeviceIfRequestDTO deviceIfRequestDTO) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId()).get();

        List<PIUResponseDTO> piuResponseDTOList = new ArrayList<>();
        List<DeviceProcessEntity> deviceProcessEntityIterable;
        List<OpticalTransponderResDTO> transponderResponseDTOList = new ArrayList<>();
        List<CustomOidResponseDTO> customOidFieldList = new ArrayList<>();

        Instant instant = Instant.now();
        if (deviceIfRequestDTO.getFilterBy() != null) {
            deviceProcessEntityIterable = (List<DeviceProcessEntity>) deviceProcessInfoRepository.findByDeviceIdAndTimestampBetween(deviceIfRequestDTO.getDeviceId(), instant, instant.minus(deviceIfRequestDTO.getFilterBy(), ChronoUnit.HOURS));
        } else
            deviceProcessEntityIterable = (List<DeviceProcessEntity>) deviceProcessInfoRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId());

        for (int i = 0; i < deviceProcessEntityIterable.size(); i++) {
            if (deviceProcessEntityIterable.get(i).getTransponder() != null) {
                for (int j = 0; j < deviceProcessEntityIterable.get(i).getTransponder().size(); j++)
                    transponderResponseDTOList.add(new OpticalTransponderResDTO(deviceProcessEntityIterable.get(i), deviceProcessEntityIterable.get(i).getTransponder().get(j)));
            }

            if (deviceProcessEntityIterable.get(i).getTransponder() != null) {
                for (int j = 0; j < deviceProcessEntityIterable.get(i).getCustomOidFieldList().size(); j++)
                    customOidFieldList.add(new CustomOidResponseDTO(deviceProcessEntityIterable.get(i), deviceProcessEntityIterable.get(i).getCustomOidFieldList().get(j)));
            }
        }

        return ResponseEntity.ok(new OpticalMonitoringResponseDTO(piuResponseDTOList, transponderResponseDTOList, customOidFieldList));
    }

    @Override
    public ResponseEntity<Object> clearInterfaceCounters(String deviceId) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceId);
        if (devicesEntityOptional.isPresent()) {
            String status = restTemplate.postForObject("https://" + deviceId + ":9898/clearcounters", "", String.class);

            if (status != null && status.contains("errval")) {
                return ResponseEntity.ok(new BaseResponseDTO(status, 400));
            }
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            List<HashMap> interfaceMapList = (List<HashMap>) devicesEntity.getInterfaces();
            if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
                for (HashMap interfaceNode : interfaceMapList) {
                    interfaceNode.put("counters", getNewCountersMap());
                }
            }
            devicesEntity.setInterfaces(interfaceMapList);
            deviceRepository.save(devicesEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Interface counters cleared successfully", 200));
        } else {
            return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
        }
    }

    private HashMap getNewCountersMap() {
        HashMap counters = new HashMap();
        counters.put("inOctets", 0);
        counters.put("inUnicastPkts", 0);
        counters.put("inBroadcastPkts", 0);
        counters.put("inMulticastPkts", 0);
        counters.put("inDiscards", 0);
        counters.put("inErrors", 0);
        counters.put("inUnknownProtos", 0);
        counters.put("outOctets", 0);
        counters.put("outUnicastPkts", 0);
        counters.put("outBroadcastPkts", 0);
        counters.put("outMulticastPkts", 0);
        counters.put("outDiscards", 0);
        counters.put("outErrors", 0);
        return counters;
    }

    @Override
    public ResponseEntity<Object> updateDevicePort(String deviceId) {
        try {
            List<DevicesEntity> devicesEntityList = (List<DevicesEntity>) deviceRepository.findAll();
            DevicePollingRequestDTO devicePollingRequestDTO = new DevicePollingRequestDTO();
            devicePollingRequestDTO.setSyslogId(deviceId);
            if (!devicesEntityList.isEmpty()) {
                // Stopping the scheduler service
                //    Boolean isStopped = stopSchedulerService();

                DevicesEntity devicesEntity = devicesEntityList.get(0);
                devicesEntity.setDeviceId(deviceId);
                deviceRepository.save(devicesEntity);

                List<AlarmEventEntity> alarmEventEntityList = alarmEventRepository.findByDeviceId(deviceId);
                for (AlarmEventEntity alarmEventEntity : alarmEventEntityList) {
                    alarmEventEntity.setDeviceId(deviceId);
                }
                alarmEventRepository.saveAll(alarmEventEntityList);
                // mongo List<AlarmsEntity> alarmsEntity = alarmsRepository.findBySourceIp(deviceId);
                //    List<AllEventsEntity> alarmsEntity = eventsRepository.findBySourceIp(deviceId);
                Optional<DeviceLicenseEntity> deviceLicenseEntityOptional = deviceLicenseRepository.findByDeviceId(deviceId);
                if (deviceLicenseEntityOptional.isPresent()) {
                    DeviceLicenseEntity deviceLicenseEntity = deviceLicenseEntityOptional.get();
                    deviceLicenseEntity.setDeviceId(deviceId);
                    deviceLicenseRepository.save(deviceLicenseEntity);
                }
                List<DeviceProcessEntity> deviceProcessEntityList = deviceProcessInfoRepository.findByDeviceId(deviceId);
                for (DeviceProcessEntity deviceProcessEntity : deviceProcessEntityList) {
                    deviceProcessEntity.setDeviceId(deviceId);
                }
                deviceProcessInfoRepository.saveAll(deviceProcessEntityList);

                List<EventEntity> eventEntityList = alarmRepository.findByDeviceId(deviceId);
                for (EventEntity eventEntity : eventEntityList) {
                    eventEntity.setDeviceId(deviceId);
                }
                alarmRepository.saveAll(eventEntityList);

                List<MapEntity> mapEntityList = mapRepository.findByDeviceId(deviceId);
                for (MapEntity mapEntity : mapEntityList) {
                    mapEntity.setDeviceId(deviceId);
                }
                mapRepository.saveAll(mapEntityList);

                // Need to check the usage in FE
                Optional<PacketBrokerCoordinatesEntity> packetBrokerCoordinatesEntityList = packetBrokerCoordinatesRepository.findByDeviceId(deviceId);

                if (packetBrokerCoordinatesEntityList.isPresent()) {
                    PacketBrokerCoordinatesEntity packetBrokerCoordinatesEntity = packetBrokerCoordinatesEntityList.get();
                    packetBrokerCoordinatesEntity.setDeviceId(deviceId);
                    packetBrokerCoordinatesRepository.save(packetBrokerCoordinatesEntity);
                }

                List<PortChannelEntity> portChannelEntityList = portChannelRepository.findByDeviceId(deviceId);

                for (PortChannelEntity portChannelEntity : portChannelEntityList) {
                    portChannelEntity.setDeviceId(deviceId);
                }
                portChannelRepository.saveAll(portChannelEntityList);

                List<RuleEntity> ruleEntityList = ruleRepository.findByDeviceId(deviceId);

                for (RuleEntity ruleEntity : ruleEntityList) {
                    ruleEntity.setDeviceId(deviceId);
                }
                ruleRepository.saveAll(ruleEntityList);

                List<UserAlertEntity> userAlertEntityList = userAlertRepository.findByDeviceId(deviceId);

                for (UserAlertEntity userAlertEntity : userAlertEntityList) {
                    userAlertEntity.setDeviceId(deviceId);
                }
                userAlertRepository.saveAll(userAlertEntityList);

                // update the scheduler to restart timings
//                if (Boolean.TRUE.equals(isStopped)) {
//                    restartScheduler();
//                }

                updateDevicePolling(devicePollingRequestDTO);
                // Log event
                eventLogger.logEvent(deviceId, EventType.CONFIGURATION_CHANGE, null, null, 200,
                        AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_UPDATED.format("Device Ip"));

            }
            return ResponseEntity.ok(new BaseResponseDTO("Device ip updated successfully", 200));
        } catch (Exception e) {
            LOGGER.error("Error occurred while updating device port: {}", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred while updating device port", 400));
        }
    }

    public ResponseEntity<Object> updateDevicePort(String existingDeviceId, String newDeviceId) {
        try {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(existingDeviceId);
            if (devicesEntityOptional.isPresent()) {
                // Stopping the scheduler service
                //    Boolean isStopped = stopSchedulerService();

                DevicesEntity devicesEntity = devicesEntityOptional.get();
                devicesEntity.setDeviceId(newDeviceId);
                deviceRepository.save(devicesEntity);

                List<AlarmEventEntity> alarmEventEntityList = alarmEventRepository.findByDeviceId(existingDeviceId);
                for (AlarmEventEntity alarmEventEntity : alarmEventEntityList) {
                    alarmEventEntity.setDeviceId(newDeviceId);
                }
                alarmEventRepository.saveAll(alarmEventEntityList);

                Optional<DeviceLicenseEntity> deviceLicenseEntityOptional = deviceLicenseRepository.findByDeviceId(existingDeviceId);
                if (deviceLicenseEntityOptional.isPresent()) {
                    DeviceLicenseEntity deviceLicenseEntity = deviceLicenseEntityOptional.get();
                    deviceLicenseEntity.setDeviceId(newDeviceId);
                    deviceLicenseRepository.save(deviceLicenseEntity);
                }

                List<DeviceProcessEntity> deviceProcessEntityList = deviceProcessInfoRepository.findByDeviceId(existingDeviceId);
                for (DeviceProcessEntity deviceProcessEntity : deviceProcessEntityList) {
                    deviceProcessEntity.setDeviceId(newDeviceId);
                }
                deviceProcessInfoRepository.saveAll(deviceProcessEntityList);

                List<EventEntity> eventEntityList = alarmRepository.findByDeviceId(existingDeviceId);
                for (EventEntity eventEntity : eventEntityList) {
                    eventEntity.setDeviceId(newDeviceId);
                }
                alarmRepository.saveAll(eventEntityList);

                imageRepository.deleteByDeviceId(existingDeviceId);
                mapRepository.deleteByDeviceId(existingDeviceId);
                ruleRepository.deleteByDeviceId(existingDeviceId);
                routeRepository.deleteByDeviceId(existingDeviceId);
                portChannelRepository.deleteByDeviceId(existingDeviceId);
                snmpCommunityRepository.deleteByDeviceId(existingDeviceId);
                snmpTrapRepository.deleteByDeviceId(existingDeviceId);

                List<UserAlertEntity> userAlertEntityList = userAlertRepository.findByDeviceId(existingDeviceId);

                for (UserAlertEntity userAlertEntity : userAlertEntityList) {
                    userAlertEntity.setDeviceId(newDeviceId);
                }
                userAlertRepository.saveAll(userAlertEntityList);

                // update the scheduler to restart timings
//                if (Boolean.TRUE.equals(isStopped)) {
//                    restartScheduler();
//                }
            }
            return ResponseEntity.ok(new BaseResponseDTO("Device ip updated successfully", 200));
        } catch (Exception e) {
            LOGGER.error("Error occurred while updating device port: {}", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred while updating device port", 400));
        }
    }

    @Override
    public ResponseEntity<BaseResponseDTO> configureSnmpCommunity(SNMPCommunityDTO snmpCommunityDTO) {
        Map<String, String> mapRequest = new HashMap<>();
        mapRequest.put("community_string", snmpCommunityDTO.getCommunity());
        mapRequest.put("type", snmpCommunityDTO.getType());

        String url = "https://" + snmpCommunityDTO.getDeviceId() + ":9898/snmpcommunity";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(mapRequest), headers);
        ResponseEntity<String> response;
        response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);

        String status = response.getBody();

        if (!status.contains("errval") && !status.contains("exists")) {
            saveSnmpCommunity(snmpCommunityDTO);

            // Capturing alarms
            eventLogger.logEvent(snmpCommunityDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, toJsonString(mapRequest), url, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_UPDATED.format("SNMP"));
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_COMMUNITY_CONFIG_DESC, AppUtils.SNMP_COMMUNITY_CONFIG_ALARM_TYPE, snmpCommunityDTO.getDeviceId(), status, "200",String.valueOf(entity));
            return ResponseEntity.ok(new BaseResponseDTO("Snmp Community is configured successfully", 200));
        }
        //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_COMMUNITY_CONFIG_FAIL_DESC, AppUtils.SNMP_COMMUNITY_CONFIG_FAIL_ALARM_TYPE, snmpCommunityDTO.getDeviceId(), status, "400",String.valueOf(entity));
        return ResponseEntity.ok(new BaseResponseDTO("Snmp Community configuration failed: " + response.getBody(), 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteSnmpCommunity(SNMPCommunityDTO snmpCommunityDTO) {
        String url = "https://" + snmpCommunityDTO.getDeviceId() + ":9898/snmpcommunity/" + snmpCommunityDTO.getCommunity();
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();
        if (!status.contains("errval")) {
            snmpCommunityRepository.deleteByDeviceIdAndCommunity(snmpCommunityDTO.getDeviceId(), snmpCommunityDTO.getCommunity());
            // Capturing alarms
            eventLogger.logEvent(snmpCommunityDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, null, url, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_DELETED.format("SNMP"));
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_COMMUNITY_DELETE_DESC, AppUtils.SNMP_COMMUNITY_ALARM_TYPE, snmpCommunityDTO.getDeviceId(), status, "200",String.valueOf(snmpCommunityDTO.getCommunity()));
            return ResponseEntity.ok(new BaseResponseDTO("Snmp Community is deleted successfully", 200));
        }
        // Capturing alarms
        //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_COMMUNITY_DELETE_FAIL_DESC, AppUtils.SNMP_COMMUNITY_DELETE_FAIL_ALARM_TYPE, snmpCommunityDTO.getDeviceId(), status, "400",String.valueOf(snmpCommunityDTO.getCommunity()));
        return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
    }

    @Override
    public ResponseEntity<List<SNMPCommunityDTO>> getSnmpCommunityByDeviceId(SNMPCommunityDTO snmpCommunityDTO) {
        List<SNMPCommunityDTO> snmpCommunityDTOList = new ArrayList<>();
        List<SnmpCommunityEntity> snmpCommunityEntityList = snmpCommunityRepository.findByDeviceId(snmpCommunityDTO.getDeviceId());
        snmpCommunityEntityList.forEach(snmpCommunityEntity -> snmpCommunityDTOList.add(new SNMPCommunityDTO(snmpCommunityEntity)));
        return ResponseEntity.ok(snmpCommunityDTOList);
    }

    private void saveSnmpCommunity(SNMPCommunityDTO snmpCommunityDTO) {
        SnmpCommunityEntity snmpCommunityEntity = new SnmpCommunityEntity(snmpCommunityDTO);
        snmpCommunityRepository.save(snmpCommunityEntity);
    }

    @Override
    public ResponseEntity<Object> configSnmpTrap(SnmpTrapDTO snmpTrapDTO) {
        try {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(snmpTrapDTO.getDeviceId());
            if (devicesEntityOptional.isEmpty()) {
                return ResponseEntity.ok(new BaseResponseDTO("Given Device Not Found", 400));
            }
            Map<String, String> map = new HashMap<>();

            Optional.ofNullable(snmpTrapDTO.getDestIpAddress()).ifPresent(destIpAddress -> map.put("DestIp", destIpAddress));
            Optional.ofNullable(snmpTrapDTO.getDestPort()).ifPresent(destPort -> map.put("DestPort", destPort));
            Optional.ofNullable(snmpTrapDTO.getVrf()).ifPresent(vrf -> map.put("vrf", vrf));
            Optional.ofNullable(snmpTrapDTO.getCommunity()).ifPresent(community -> map.put("Community", community));

            String url = "https://" + snmpTrapDTO.getDeviceId() + ":9898/snmptrap/" + snmpTrapDTO.getVersion();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<String> entity = new HttpEntity<>(CommonUtils.toJsonString(map), headers);
            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
            String status = response.getBody() != null ? response.getBody() : "";

            if (!status.contains("errval")) {
                Optional<SnmpTrapEntity> snmpTrapEntityOptional = snmpTrapRepository.findByDeviceIdAndVersion(snmpTrapDTO.getDeviceId(), snmpTrapDTO.getVersion());
                snmpTrapRepository.save(SnmpTrapEntity.getSnmpTrapObject(snmpTrapEntityOptional, snmpTrapDTO));

                // Capturing alarms
                //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_TRAP_CONFIG_DESC, AppUtils.SNMP_TRAP_ALARM_TYPE, snmpTrapDTO.getDeviceId(), status, "200",String.valueOf(entity));
                eventLogger.logEvent(snmpTrapDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, toJsonString(map), url, 200,
                        AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_UPDATED.format("SNMP"));
                return ResponseEntity.ok(new BaseResponseDTO("Snmp Trap is configured successfully", 200));
            }
            // Capturing alarms
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_TRAP_FAIL_DESC, AppUtils.SNMP_TRAP_FAIL_ALARM_TYPE, snmpTrapDTO.getDeviceId(), status, "400",String.valueOf(entity));
            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));

        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred:" + e.getMessage(), 400));
        }
    }

    @Override
    public ResponseEntity<Object> deleteSnmpTrap(SnmpTrapDTO snmpTrapDTO) {
        try {
            String url = "https://" + snmpTrapDTO.getDeviceId() + ":9898/snmptrap/" + snmpTrapDTO.getVersion();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
            String status = response.getBody() != null ? response.getBody() : "";

            if (!status.contains("errval")) {
                Optional<SnmpTrapEntity> snmpTrapEntityOptional = snmpTrapRepository.findByDeviceIdAndVersion(snmpTrapDTO.getDeviceId(), snmpTrapDTO.getVersion());
                if (snmpTrapEntityOptional.isPresent()) {
                    snmpTrapRepository.deleteById(snmpTrapEntityOptional.get().getId());
                }

                // Capturing alarms
                //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_TRAP_DELETE_DESC, AppUtils.SNMP_TRAP_DELETE_ALARM_TYPE, snmpTrapDTO.getDeviceId(), status, "200"," ");
                eventLogger.logEvent(snmpTrapDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, null, url, 200,
                        AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_DELETED.format("SNMP"));
                return ResponseEntity.ok(new BaseResponseDTO("Snmp Trap is deleted successfully", 200));
            }
            // Capturing alarms
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_TRAP_FAIL_DESC, AppUtils.SNMP_TRAP_DELETE_FAIL_ALARM_TYPE, snmpTrapDTO.getDeviceId(), status, "400"," ");
            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred:" + e.getMessage(), 400));
        }
    }

    @Override
    public ResponseEntity<Object> getSnmpTrap(SnmpTrapDTO snmpTrapDTO) {
        try {
            List<SnmpTrapEntity> snmpTrapEntityList = snmpTrapRepository.findByDeviceId(snmpTrapDTO.getDeviceId());
            List<SnmpTrapDTO> snmpTrapDTOList = new ArrayList<>();
            snmpTrapEntityList.forEach(snmpTrapEntity -> {
                snmpTrapDTOList.add(new SnmpTrapDTO(snmpTrapEntity));
            });
            return ResponseEntity.ok(snmpTrapDTOList);
        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred:", 400));
        }
    }

    @Override
    public ResponseEntity<Object> upgradeImage(ImageUpgradeRequestDTO imageUpgradeRequestDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(imageUpgradeRequestDTO.getDeviceId());
        if (devicesEntityOptional.isEmpty()) {
            return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
        }
        Map<String, String> map = new HashMap<>();

        if (imageUpgradeRequestDTO.getCopiedImagePath() != null) {
            Optional.ofNullable(imageUpgradeRequestDTO.getCopiedImagePath()).ifPresent(copiedImagePath -> map.put("copied_image_path", copiedImagePath));
            Optional.ofNullable(imageUpgradeRequestDTO.getSkipMigration()).ifPresent(skipMigration -> map.put("skipmigration", skipMigration.toString()));
        } else {
            Optional.ofNullable(imageUpgradeRequestDTO.getUsername()).ifPresent(username -> map.put("username", username));
            Optional.ofNullable(imageUpgradeRequestDTO.getPassword()).ifPresent(password -> map.put("password", password));
            Optional.ofNullable(imageUpgradeRequestDTO.getPath()).ifPresent(path -> map.put("path", path));
            Optional.ofNullable(imageUpgradeRequestDTO.getSkipMigration()).ifPresent(skipMigration -> map.put("skipmigration", skipMigration.toString()));
        }

        String url = "https://" + devicesEntityOptional.get().getDeviceId() + ":9898/software_image_upgrade";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(CommonUtils.toJsonString(map), headers);
        ResponseEntity<String> response;
        response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
        String status = response.getBody();

        if (status.contains("errval")) {
            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Upgrade successful!", 200));
    }

    @Override
    public ResponseEntity<Object> switchImage(ImageUpgradeRequestDTO imageUpgradeRequestDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(imageUpgradeRequestDTO.getDeviceId());
        if (devicesEntityOptional.isEmpty()) {
            return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
        }
        Map<String, String> map = new TreeMap<>();
        String deviceId = devicesEntityOptional.get().getDeviceId();

        Optional.ofNullable(imageUpgradeRequestDTO.getImageVersion()).ifPresent(imageVersion -> map.put("image_version", imageVersion));
        Optional.ofNullable(imageUpgradeRequestDTO.getReboot()).ifPresent(reboot -> map.put("reboot", reboot.toString()));

        String url = "https://" + deviceId + ":9898/next_boot_image";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(CommonUtils.toJsonString(map), headers);
        ResponseEntity<String> response;
        response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
        String data = response.getBody() != null ? response.getBody() : "";

        if (data.contains("errval")) {
            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
        }
        url = "https://" + deviceId + ":9898/boot_image_list";
        response = restTemplate.exchange(url, HttpMethod.GET, null, String.class);
        data = response.getBody();

        if (data != null) {
            Optional<ImageEntity> imageEntityOptional = imageRepository.findByDeviceId(deviceId);
            ImageEntity imageEntity = ImageEntity.getImageRecord(new JSONObject(data), imageEntityOptional);
            imageRepository.save(imageEntity);
        }
        return ResponseEntity.ok(new BaseResponseDTO("Image switched successfully!", 200));
    }

    @Override
    public ResponseEntity<Object> getImageList(String deviceId) {
        Optional<ImageEntity> imageEntityOptional = imageRepository.findByDeviceId(deviceId);
        return imageEntityOptional.<ResponseEntity<Object>>map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.ok(new BaseResponseDTO("Image record is not found!", 400)));
    }

    @Override
    public ResponseEntity<Object> configRoute(RouteRequestDTO requestDTO) {
        try {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(requestDTO.getDeviceId());
            if (devicesEntityOptional.isEmpty()) {
                return ResponseEntity.ok(new BaseResponseDTO("Given Device Not Found", 400));
            }
            Map<String, String> map = new HashMap<>();

            Optional.ofNullable(requestDTO.getRouteIpAddress()).ifPresent(routeIpAddress -> map.put("route_ip_address", routeIpAddress));

            String url = "https://" + requestDTO.getDeviceId() + ":9898/set_route";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<String> entity = new HttpEntity<>(CommonUtils.toJsonString(map), headers);
            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
            String status = response.getBody() != null ? response.getBody() : "";

            if (!status.contains("errval")) {
                Optional<RouteEntity> routeEntityOptional = routeRepository.findByDeviceIdAndRouteIpAddress(requestDTO.getDeviceId(), requestDTO.getRouteIpAddress());
                routeRepository.save(RouteEntity.getRouteObject(routeEntityOptional, requestDTO));

                // Capturing alarms
                //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.ROUTE_CONFIG_DESC, AppUtils.ROUTE_ALARM_TYPE, requestDTO.getDeviceId(), status, "200"," ");
                return ResponseEntity.ok(new BaseResponseDTO("Route is configured successfully", 200));
            }
            // Capturing alarms
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.ROUTE_CONFIG_FAIL_DESC, AppUtils.ROUTE_FAIL_ALARM_TYPE, requestDTO.getDeviceId(), status, "400"," ");
            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred:" + e.getMessage(), 400));
        }
    }

    @Override
    public ResponseEntity<Object> configMgmtIp(RouteRequestDTO requestDTO) {
        try {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(requestDTO.getDeviceId());
            if (devicesEntityOptional.isEmpty()) {
                return ResponseEntity.ok(new BaseResponseDTO("Given Device Not Found", 400));
            }
            Map<String, String> map = new HashMap<>();

            Optional.ofNullable(requestDTO.getMgmtIpAddress()).ifPresent(mgmtIpAddress -> map.put("mgmt_ip_address", mgmtIpAddress + "/24"));
            Optional.ofNullable(requestDTO.getMgmtGatewayIp()).ifPresent(mgmtGatewayIp -> map.put("mgmt_gateway_ip", mgmtGatewayIp));

            String url = "https://" + requestDTO.getDeviceId() + ":9898/set_mgmt_ip";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<String> entity = new HttpEntity<>(CommonUtils.toJsonString(map), headers);
            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
            String status = response.getBody() != null ? response.getBody() : "";

            if (!status.contains("errval")) {
                Optional<PollingIntervalEntity> pollingIntervalEntityOptional = pollingIntervalRepository.findByDeviceIdAndMgmtIpAddress(requestDTO.getDeviceId(), requestDTO.getMgmtIpAddress());
                pollingIntervalRepository.save(PollingIntervalEntity.getPollingIntervalObject(pollingIntervalEntityOptional, requestDTO));

                updateDevicePort(requestDTO.getDeviceId(), requestDTO.getMgmtIpAddress());
                // Capturing alarms
                //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.MGMT_IP_CONFIG_DESC, AppUtils.MGMT_IP_ALARM_TYPE, requestDTO.getDeviceId(), status, "200",String.valueOf(entity));
                return ResponseEntity.ok(new BaseResponseDTO("Mgmt IP is configured successfully", 200));
            }
            // Capturing alarms
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.MGMT_IP_CONFIG_FAIL_DESC, AppUtils.MGMT_IP_FAIL_ALARM_TYPE, requestDTO.getDeviceId(), status, "400",String.valueOf(entity));
            return ResponseEntity.ok(new BaseResponseDTO(status, 400));
        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred:" + e.getMessage(), 400));
        }
    }

    @Override
    public ResponseEntity<Object> getRouteList(RouteRequestDTO requestDTO) {
        List<RouteEntity> routeEntityList = routeRepository.findByDeviceId(requestDTO.getDeviceId());
        return ResponseEntity.ok(routeEntityList);
    }

    @Override
    public ResponseEntity<Object> deleteRoute(RouteRequestDTO requestDTO) {
        String url = "https://" + requestDTO.getDeviceId() + ":9898/set_route/" + requestDTO.getRouteIpAddress();
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody() != null ? response.getBody() : "";
        if (!status.contains("errval")) {
            RouteEntity routeEntity = routeRepository.findByDeviceIdAndRouteIpAddress(requestDTO.getDeviceId(), requestDTO.getRouteIpAddress()).get();
            routeRepository.delete(routeEntity);
            // Capturing alarms
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.ROUTE_DELETE_DESC, AppUtils.ROUTE_DELETE_ALARM_TYPE, requestDTO.getDeviceId(), status, "200"," ");
            return ResponseEntity.ok(new BaseResponseDTO("Route is deleted successfully", 200));
        }
        // Capturing alarms
        //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.ROUTE_DELETE_FAIL_DESC, AppUtils.ROUTE_DELETE_FAIL_ALARM_TYPE, requestDTO.getDeviceId(), status, "400"," ");
        return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
    }

    @Override
    public ResponseEntity<Object> deleteMgmtIp(RouteRequestDTO requestDTO) {
        String url = "https://" + requestDTO.getDeviceId() + ":9898/set_mgmt_ip";
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody() != null ? response.getBody() : "";
        if (!status.contains("errval")) {
            PollingIntervalEntity pollingIntervalEntity = pollingIntervalRepository.findByDeviceIdAndMgmtIpAddress(requestDTO.getDeviceId(), requestDTO.getMgmtIpAddress()).get();
            pollingIntervalEntity.setMgmtIpAddress(null);
            pollingIntervalEntity.setMgmtGatewayIp(null);
            pollingIntervalRepository.save(pollingIntervalEntity);
            // Capturing alarms
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.MGMT_IP_DELETE_DESC, AppUtils.MGMT_IP_DELETE_ALARM_TYPE, requestDTO.getDeviceId(), status, "200"," ");
            return ResponseEntity.ok(new BaseResponseDTO("Mgmt is deleted successfully", 200));
        }
        // Capturing alarms
        //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.MGMT_IP_DELETE_FAIL_DESC, AppUtils.MGMT_IP_DELETE_FAIL_ALARM_TYPE, requestDTO.getDeviceId(), status, "400"," ");
        return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
    }

    @Override
    public ResponseEntity<Object> getDevicePollingByDeviceId(LicenseDTO licenseDTO) {
        Optional<PollingIntervalEntity> pollingIntervalEntityOptional = pollingIntervalRepository.findByDeviceId(licenseDTO.getDeviceId());
        if (pollingIntervalEntityOptional.isPresent())
            return ResponseEntity.ok(pollingIntervalEntityOptional.get());
        return ResponseEntity.ok(new BaseResponseDTO("Record is not found for given device id", 400));
    }

    @Override
    public ResponseEntity<Object> configLicense(LicenseDTO licenseDTO) {
        try {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(licenseDTO.getDeviceId());
            if (devicesEntityOptional.isEmpty()) {
                return ResponseEntity.ok(new BaseResponseDTO("Given Device Not Found", 400));
            }
            Map<String, String> map = new HashMap<>();

            Optional.ofNullable(licenseDTO.getLicense()).ifPresent(license -> map.put("license", license));

            String url = "https://" + licenseDTO.getDeviceId() + ":9898/license";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<String> entity = new HttpEntity<>(CommonUtils.toJsonString(map), headers);
            ResponseEntity<String> response = null;
            if (licenseDTO.getIsUpdate() != null && Boolean.TRUE.equals(licenseDTO.getIsUpdate()))
                response = restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);
            else
                response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
            String status = response.getBody() != null ? response.getBody() : "";

            if (!status.contains("errval")) {
                // Capturing alarms
                //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_LICENSE_VALIDATION_SUCCESS_DESC, AppUtils.DEVICE_LICENSE_VALIDATION_ALARM_TYPE, licenseDTO.getDeviceId(), status, "200",String.valueOf(entity));
                return ResponseEntity.ok(new BaseResponseDTO("Device license is configured successfully", 200));
            }
            // Capturing alarms
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_LICENSE_VALIDATION_FAIL_DESC, AppUtils.DEVICE_LICENSE_VALIDATION_FAIL_ALARM_TYPE, licenseDTO.getDeviceId(), status, "400",String.valueOf(entity));
            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred:" + e.getMessage(), 400));
        }
    }

    @Override
    public ResponseEntity<Object> validateLicense(LicenseDTO licenseDTO) {

        String url = "https://" + licenseDTO.getDeviceId() + ":9898/system";

        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.GET, null, String.class);
        String status = response.getBody() != null ? response.getBody() : "";

        if (status.contains("errval")) {
            return ResponseEntity.ok(new LicenseValidateDTO("License Validation Failed!", 403, false));
        }
        return ResponseEntity.ok(new LicenseValidateDTO("License Validation Success", 200, true));
    }

    @Override
    public ResponseEntity<Object> configLicenseAddOn(LicenseDTO licenseDTO) {
        try {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(licenseDTO.getDeviceId());
            if (devicesEntityOptional.isEmpty()) {
                return ResponseEntity.ok(new BaseResponseDTO("Given Device Not Found", 400));
            }
            Map<String, String> map = new HashMap<>();

            Optional.ofNullable(licenseDTO.getLicense()).ifPresent(license -> map.put("license-addon", license));

            String url = "https://" + licenseDTO.getDeviceId() + ":9898/license_addon";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<String> entity = new HttpEntity<>(CommonUtils.toJsonString(map), headers);
            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
            String status = response.getBody() != null ? response.getBody() : "";

            if (!status.contains("errval")) {
                // Capturing alarms
                //captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_LICENSE_VALIDATION_SUCCESS_DESC, AppUtils.DEVICE_LICENSE_VALIDATION_ALARM_TYPE, licenseDTO.getDeviceId(), status, "200"," ");
                return ResponseEntity.ok(new BaseResponseDTO("Device license is configured successfully", 200));
            }
            // Capturing alarms
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_LICENSE_VALIDATION_FAIL_DESC, AppUtils.DEVICE_LICENSE_VALIDATION_FAIL_ALARM_TYPE, licenseDTO.getDeviceId(), status, "400"," ");
            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred:" + e.getMessage(), 400));
        }
    }

    @Override
    public ResponseEntity<Object> getLicenseList(LicenseDTO licenseDTO) {
        try {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(licenseDTO.getDeviceId());
            if (devicesEntityOptional.isEmpty()) {
                return ResponseEntity.ok(new BaseResponseDTO("Given Device Not Found", 400));
            }

            String versionStr = getVersionData(licenseDTO.getDeviceId());

            if (versionStr != null && !versionStr.contains("errval")) {
                JSONObject versionObj = new JSONObject(versionStr);
                Map licenseMap = versionObj.has("license_info") ? versionObj.getJSONObject("license_info").toMap() : new HashMap();
                return ResponseEntity.ok(licenseMap);
            }
            return ResponseEntity.ok(new BaseResponseDTO(versionStr, 400));
        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred:" + e.getMessage(), 400));
        }
    }

    private String getVersionData(String deviceId) {
        try {
            return restTemplate.getForObject("https://" + deviceId + ":9898/version", String.class);
        } catch (Exception e) {
            LOGGER.error("Error while getting version for device: " + deviceId, e);
            return null;
        }
    }

    @Override
    public ResponseEntity<Object> deleteLicense(LicenseDTO licenseDTO) {
        try {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(licenseDTO.getDeviceId());
            if (devicesEntityOptional.isEmpty()) {
                return ResponseEntity.ok(new BaseResponseDTO("Given Device Not Found", 400));
            }
            String url = "https://" + licenseDTO.getDeviceId() + ":9898/license";

            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
            String status = response.getBody() != null ? response.getBody() : "";

            if (!status.contains("errval")) {

                commonUtils.rebootDevice(licenseDTO.getDeviceId());
                // Capturing alarms
                //captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_LICENSE_DELETE_SUCCESS_DESC, AppUtils.DEVICE_LICENSE_DELETE_ALARM_TYPE, licenseDTO.getDeviceId(), status, "200"," ");
                return ResponseEntity.ok(new BaseResponseDTO("Device license is deleted successfully", 200));
            }
            // Capturing alarms
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_LICENSE_DELETE_FAIL_DESC, AppUtils.DEVICE_LICENSE_DELETE_FAIL_ALARM_TYPE, licenseDTO.getDeviceId(), status, "400"," ");
            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred:" + e.getMessage(), 400));
        }
    }

    @Override
    public ResponseEntity<Object> deleteLicenseAddon(LicenseDTO licenseDTO) {
        try {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(licenseDTO.getDeviceId());
            if (devicesEntityOptional.isEmpty()) {
                return ResponseEntity.ok(new BaseResponseDTO("Given Device Not Found", 400));
            }

            String url = "https://" + licenseDTO.getDeviceId() + ":9898/license_addon/" + licenseDTO.getLicense();

            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
            String status = response.getBody() != null ? response.getBody() : "";
            if (!status.contains("errval")) {
                // Capturing alarms
                //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_LICENSE_ADDON_DELETE_SUCCESS_DESC, AppUtils.DEVICE_LICENSE_ADDON_DELETE_ALARM_TYPE, licenseDTO.getDeviceId(), status, "200"," ");
                return ResponseEntity.ok(new BaseResponseDTO("Device license addon is deleted successfully", 200));
            }
            // Capturing alarms
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_LICENSE_ADDON_DELETE_FAIL_DESC, AppUtils.DEVICE_LICENSE_ADDON_DELETE_FAIL_ALARM_TYPE, licenseDTO.getDeviceId(), status, "400"," ");
            return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred:" + e.getMessage(), 400));
        }
    }

    /*@Override
    public ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges() {
        List<InterfaceEdgesResponseDTO> interfaceEdgesResponseDTOList = new ArrayList<>();
        List<InterfaceEdgesResponseDTO> link2ResponseDTOList = new ArrayList<>();
        Iterable<InterfaceEdgeEntity> interfaceEdgeIterable = interfaceEdgeRepository.findByStatus("Active");
        interfaceEdgeIterable.forEach(interfaceEdge -> interfaceEdgesResponseDTOList.add(new InterfaceEdgesResponseDTO(interfaceEdge)));

        int k = 0;

        for (int i = 0; i < interfaceEdgesResponseDTOList.size(); i++) {
            SmoothDTO smoothDTO = new SmoothDTO(false, null, null);
            interfaceEdgesResponseDTOList.get(i).setSmooth(smoothDTO);
            interfaceEdgesResponseDTOList.get(i).setArrows("to");
            for (int j = i + 1; j < interfaceEdgesResponseDTOList.size(); j++) {
                if (interfaceEdgesResponseDTOList.get(i).getFrom().equals(interfaceEdgesResponseDTOList.get(j).getTo()) && interfaceEdgesResponseDTOList.get(i).getTo().equals(interfaceEdgesResponseDTOList.get(j).getFrom()) && interfaceEdgesResponseDTOList.get(i).getFromLinkName().equals(interfaceEdgesResponseDTOList.get(j).getToLinkName()) && interfaceEdgesResponseDTOList.get(i).getToLinkName().equals(interfaceEdgesResponseDTOList.get(j).getFromLinkName())) {
                    interfaceEdgesResponseDTOList.get(i).setArrows("from, to");
                    link2ResponseDTOList.add(interfaceEdgesResponseDTOList.get(j));
                }
                if (interfaceEdgesResponseDTOList.get(i).getFrom().equals(interfaceEdgesResponseDTOList.get(j).getFrom()) && interfaceEdgesResponseDTOList.get(i).getTo().equals(interfaceEdgesResponseDTOList.get(j).getTo())) {
                    String roundness = k == 0 ? "0.1" : "0." + (k + 1);
                    smoothDTO = new SmoothDTO(true, "curvedCW", roundness);
                    interfaceEdgesResponseDTOList.get(i).setSmooth(smoothDTO);
                    k++;
                } else {
                    smoothDTO = new SmoothDTO(false, null, null);
                    interfaceEdgesResponseDTOList.get(i).setSmooth(smoothDTO);
                    interfaceEdgesResponseDTOList.get(j).setSmooth(smoothDTO);
                }
            }
        }
        link2ResponseDTOList.forEach(response -> interfaceEdgesResponseDTOList.remove(response));

        return ResponseEntity.ok(interfaceEdgesResponseDTOList);
    }*/
    @Override
    public ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges() {
        System.out.println("get");
        List<InterfaceEdgesResponseDTO> interfaceEdgesResponseDTOList = new ArrayList<>();
        List<InterfaceEdgesResponseDTO> link2ResponseDTOList = new ArrayList<>();
        Iterable<InterfaceEdgeEntity> interfaceEdgeIterable = interfaceEdgeRepository.findByStatus("Active");
        interfaceEdgeIterable.forEach(interfaceEdge -> interfaceEdgesResponseDTOList.add(new InterfaceEdgesResponseDTO(interfaceEdge)));

        int k = 0;

        for (int i = 0; i < interfaceEdgesResponseDTOList.size(); i++) {
            SmoothDTO smoothDTO = new SmoothDTO(false, null, null);
            interfaceEdgesResponseDTOList.get(i).setSmooth(smoothDTO);
            interfaceEdgesResponseDTOList.get(i).setArrows("to");
            for (int j = i + 1; j < interfaceEdgesResponseDTOList.size(); j++) {
                if (interfaceEdgesResponseDTOList.get(i).getFrom().equals(interfaceEdgesResponseDTOList.get(j).getTo()) && interfaceEdgesResponseDTOList.get(i).getTo().equals(interfaceEdgesResponseDTOList.get(j).getFrom()) && interfaceEdgesResponseDTOList.get(i).getFromLinkName().equals(interfaceEdgesResponseDTOList.get(j).getToLinkName()) && interfaceEdgesResponseDTOList.get(i).getToLinkName().equals(interfaceEdgesResponseDTOList.get(j).getFromLinkName())) {
                    interfaceEdgesResponseDTOList.get(i).setArrows("from, to");
                    link2ResponseDTOList.add(interfaceEdgesResponseDTOList.get(j));
                }
                if (interfaceEdgesResponseDTOList.get(i).getFrom().equals(interfaceEdgesResponseDTOList.get(j).getFrom()) && interfaceEdgesResponseDTOList.get(i).getTo().equals(interfaceEdgesResponseDTOList.get(j).getTo())) {
                    String roundness = k == 0 ? "0.1" : "0." + (k + 1);
                    smoothDTO = new SmoothDTO(true, "curvedCW", roundness);
                    interfaceEdgesResponseDTOList.get(i).setSmooth(smoothDTO);
                    k++;
                } else {
                    smoothDTO = new SmoothDTO(false, null, null);
                    interfaceEdgesResponseDTOList.get(i).setSmooth(smoothDTO);
                    interfaceEdgesResponseDTOList.get(j).setSmooth(smoothDTO);
                }
            }
        }
        link2ResponseDTOList.forEach(response -> interfaceEdgesResponseDTOList.remove(response));

        return ResponseEntity.ok(interfaceEdgesResponseDTOList);
    }

    @Override
    public ResponseEntity<List<InterfaceResponseDTO>> getInterfaces() {
//        Iterable<InterfacesEntity> interfaceList = interfacesRepository.findByDirection("from");
        Set<InterfaceResponseDTO> interfaceResponseDTOList = new HashSet<>();
        List<DevicesEntity> devicesEntityList = (List<DevicesEntity>) deviceRepository.findAll();

        devicesEntityList.forEach(devicesEntity -> {
            //    if (devicesEntity.getStatus().equalsIgnoreCase("Reachable"))
            interfaceResponseDTOList.add(new InterfaceResponseDTO(devicesEntity));
        });
        return ResponseEntity.ok(new ArrayList<>(interfaceResponseDTOList));
    }

    public ResponseEntity<Object> getLldpResponse() {
        List<Object> lldpResponseDTOList = new ArrayList<>();
        Iterable<DevicesEntity> devicesEntities = devicesRepository.findAll();

        devicesEntities.forEach(device -> {
            if (device.getLldp() != null) {
                String systemName = device.getSystemName();
                String systemDescription = device.getSystemDescription();
                String version = device.getVersion();
                String systemModel = device.getSystemModel();
                List<LldpEntity> filteredLldpEntities = new ArrayList<>();
                for (LldpEntity lldpEntity : device.getLldp()) {
                    if (lldpEntity.getName().startsWith("Ethernet")) {
                        filteredLldpEntities.add(lldpEntity);
                    }
                }
                if (!filteredLldpEntities.isEmpty()) {
                    lldpResponseDTOList.add(new LldpDTO(device.getDeviceId(),
                            systemName, systemDescription, version,
                            systemModel, filteredLldpEntities
                    ));
                }
            }
        });
        //OCteontx LLDP
        List<AdvlldpEntity> lldpList = (List<AdvlldpEntity>) advLldpRepository.findAll();

        for (AdvlldpEntity entity : lldpList) {
            String deviceId = entity.getDeviceId();
            Optional<SystemEntity> systemEntityOpt = systemRepository.findByDeviceId(deviceId);
            String platform = null;
            String hostName = null;
            String release_version = null;

            if (systemEntityOpt.isPresent()) {
                SystemEntity system = systemEntityOpt.get();
                Object systemInfoObj = system.getInfo();

                if (systemInfoObj instanceof Map) {
                    Map<String, Object> sysInfoMap = (Map<String, Object>) systemInfoObj;

                    platform = (String) sysInfoMap.getOrDefault("platform_name", null);
                    hostName = (String) sysInfoMap.getOrDefault("host_name", null);
                    release_version = (String) sysInfoMap.getOrDefault("release_version", null);
                }
            }
            Object statObj = entity.getStat();

            Map<String, Object> stringObjectMap = (Map<String, Object>) entity.getStat();

            LldpTopologyDTO lldpTopologyDTO = new LldpTopologyDTO(deviceId, platform, hostName, release_version, stringObjectMap);
            lldpResponseDTOList.add(lldpTopologyDTO);
        }
        return ResponseEntity.ok(lldpResponseDTOList);
    }

    public ResponseEntity<Object> saveConfig(String deviceId) {
        ResponseEntity<String> response = null;
        try {
            String url = "https://" + deviceId + ":9898/saveconfig";
            response = restTemplate.exchange(url, HttpMethod.POST, null, String.class);
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
        return ResponseEntity
                .status(response.getStatusCode().value())
                .body(new BaseResponseDTO(response.getBody(), response.getStatusCode().value()));

    }


}