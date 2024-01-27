package com.gsnms.server.service.device;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.*;
import com.gsnms.server.entity.*;
import com.gsnms.server.repository.*;
import com.gsnms.server.utils.*;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.utils.AppUtils;
import com.gsnms.server.utils.ObjectToDtoConverter;
import net.juniper.netconf.Device;
import net.juniper.netconf.NetconfException;
import net.juniper.netconf.XML;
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
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class DeviceServiceImpl implements DeviceService {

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

    private static final Logger LOGGER = LoggerFactory.getLogger(DeviceServiceImpl.class);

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

    @Override
    public ResponseEntity<BaseResponseDTO> saveDevices(DeviceDTO deviceDTO) throws IOException {
        if (deviceDTO.getIpAddress() != null) {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceDTO.getIpAddress());
            if (!devicesEntityOptional.isEmpty())
                return ResponseEntity.ok(new BaseResponseDTO("Given device is already exist!", 400));
        }

        // Capturing device details
        commonUtils.updateDeviceDetails(deviceDTO);

        return ResponseEntity.ok(new BaseResponseDTO("Given device is added successfully", 200));
    }

    @Override
    public ResponseEntity<List<DeviceListResponseDTO>> fetchDevices() {
        List<DeviceListResponseDTO> deviceListResponseDTOList = new ArrayList<>();
        Iterable<DevicesEntity> devicesEntityIterable = deviceRepository.findAll();
        devicesEntityIterable.forEach(devicesEntity -> {
            //     if (!devicesEntity.getStatus().equals("Not Reachable")) {
            deviceListResponseDTOList.add(new DeviceListResponseDTO(devicesEntity));
            //     }
        });
        return ResponseEntity.ok(deviceListResponseDTOList);
    }

    @Override
    public ResponseEntity<DevicePagingResponseDTO> fetchDevicesWithPagination(PaginationDTO paginationDTO, Boolean isValid) {
        List<DeviceListResponseDTO> deviceListResponseDTOList = new ArrayList<>();
        List<String> validOsVerionList = Arrays.asList("sonic", "ocnos", "goldstone", "registered");
        Long reachableCount = 0L, unReachableCount = 0L;
        Sort sortBy = null;
        String sortField = paginationDTO.getSortBy() != null ? paginationDTO.getSortBy() : "deviceId";
        if (paginationDTO.getSortOrder() != null) {
            if (paginationDTO.getSortOrder().equals("ASC")) {
                sortBy = paginationDTO.getSortBy().equals(sortField) ? Sort.by(paginationDTO.getSortBy()).ascending() : Sort.by(paginationDTO.getSortBy()).ascending();
            } else if (paginationDTO.getSortOrder().equals("DESC")) {
                sortBy = paginationDTO.getSortBy().equals(sortField) ? Sort.by(paginationDTO.getSortBy()).descending() : Sort.by(paginationDTO.getSortBy()).descending();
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
        List<InterfacesEntity> interfacesEntityList = new ArrayList<>();
        List<InterfaceEdgeEntity> interfaceEdgeEntityList = new ArrayList<>();

        // stop scheduler
        Boolean isStopped = stopSchedulerService();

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
        }

        // capture Alarm
        commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DELETE_DEVICE_ALARM_DESC, AppUtils.DELETE_DEVICE_ALARM_TYPE, deviceListRequestDTO.getDeviceId().toString(), null, "200");

        // update the scheduler to restart timings
        if (Boolean.TRUE.equals(isStopped)) {
            restartScheduler();
        }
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
    public ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges() {
        List<InterfaceEdgesResponseDTO> interfaceEdgesResponseDTOList = new ArrayList<>();
        List<InterfaceEdgesResponseDTO> link2ResponseDTOList = new ArrayList<>();
        Iterable<InterfaceEdgeEntity> interfaceEdgeIterable = interfaceEdgeRepository.findByStatus("Active");
        interfaceEdgeIterable.forEach(interfaceEdge -> {
            if (!interfaceEdge.getTo().getFromLinkName().equals("eth0"))
                interfaceEdgesResponseDTOList.add(new InterfaceEdgesResponseDTO(interfaceEdge));
        });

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
        status = restTemplate.postForObject("http://" + deviceIfRequestDTO.getDeviceId() + ":9898/interfaces/" + deviceIfRequestDTO.getName(), map, String.class);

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

        if (deviceIfRequestDTO.getLagValue() != null) {
            if (deviceIfRequestDTO.getIsLagRemoved() != null && deviceIfRequestDTO.getIsLagRemoved()) {
                updatePortChannelList(devicesEntity, deviceIfRequestDTO);
                return ResponseEntity.ok(new BaseResponseDTO("Device Updated Successfully", 200));
            }
            return portChannelGrouping(devicesEntity, devicesEntity.getPortChannelInterfaceList() != null ? devicesEntity.getPortChannelInterfaceList() : null, deviceIfRequestDTO);
        }
        return ResponseEntity.ok(new BaseResponseDTO("Device Updated Successfully", 200));
    }

    private String getSpeedFromGBPS(String speed) {
        if (speed.equalsIgnoreCase("10"))
            return "10000";
        else if (speed.equalsIgnoreCase("100"))
            return "100000";
        else if (speed.equalsIgnoreCase("1000"))
            return "1000000";
        else if (speed.equalsIgnoreCase("2500"))
            return "2500000";
        else if (speed.equalsIgnoreCase("5000"))
            return "5000000";
        else if (speed.equalsIgnoreCase("10000"))
            return "10000000";
        else
            return "";
    }

    private void updatePortChannelList(DevicesEntity devicesEntity, DeviceIfRequestDTO deviceIfRequestDTO) {
        String portId = deviceIfRequestDTO.getLagValue().toString();
        String url = "http://" + devicesEntity.getDeviceId() + ":9898/channelgroup/" + portId + "/" + deviceIfRequestDTO.getName();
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
        String status = restTemplate.postForObject("http://" + deviceIfRequestDTO.getDeviceId() + ":9898/channelgroup/" + deviceIfRequestDTO.getLagValue(), map,
                String.class);
        if (!status.contains("errval")) {
            deviceRepository.save(devicesEntity);
            LOGGER.info("PortChannel configured successfully!");
            return ResponseEntity.ok(new BaseResponseDTO("Device Updated Successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO(status, 400));
    }

    @Override
    public ResponseEntity<Object> performNetconf(NetConfRequestDTO netConfRequestDTO) {
        return ResponseEntity.ok(getConfiguration(netConfRequestDTO).toString());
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
    public ResponseEntity<DashboardResponseDTO> getDashboardInfo() {
        List<String> reachableDevices = new ArrayList<>(), notReachableDevices = new ArrayList<>(), hardwareDistributionList = new ArrayList<>();
        Integer reachableCount = 0, notReachableCount = 0, transponderCount = 0, transceiverCount = 0;
        Map<String, Double> cpuInfoMap = new HashMap<>(), transponderSnrMap = new HashMap<>();
        Map<String, Integer> memoryInfoMap = new HashMap<>(), pingDelayMap = new HashMap<>();
        Map<String, String> uptimeMap = new HashMap<>();

        List<DevicesEntity> devicesEntityList = (List<DevicesEntity>) deviceRepository.findAll();
        Map<String, Long> osDistributionCount = devicesEntityList.stream()
                .collect(Collectors.groupingBy(DevicesEntity::getOsVersion, Collectors.counting()));

        for (DevicesEntity devicesEntity : devicesEntityList) {
            Boolean reachable = devicesEntity.getStatus().equalsIgnoreCase("Reachable");
            if (reachable) {
                reachableCount++;
                reachableDevices.add(devicesEntity.getDeviceId());
            } else {
                notReachableCount++;
                notReachableDevices.add(devicesEntity.getDeviceId());
            }
            if (devicesEntity.getSystemInfo() != null) {
                ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
                if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
                    PlatformDTO platformDTO = objectToDtoConverter.convertObjectToPlatformDTODTO(devicesEntity.getSystemInfo());
                    if (platformDTO.getSysVersionInfo() != null) {
                        if (platformDTO.getSysVersionInfo().getVendorName() != null)
                            hardwareDistributionList.add(platformDTO.getSysVersionInfo().getVendorName());
                    }
                    if (platformDTO.getTransceiverInfo() != null) {
                        transceiverCount += platformDTO.getTransceiverInfo().size();
                    }
                }
            }

            List<DeviceProcessEntity> deviceProcessEntityList = deviceProcessInfoRepository.findByDeviceId(devicesEntity.getDeviceId());
            DeviceProcessEntity latestDeviceProcessRecord = deviceProcessEntityList.stream()
                    .max(Comparator.comparing(DeviceProcessEntity::getTimestamp))
                    .orElse(null);
            if (latestDeviceProcessRecord != null) {
                if (latestDeviceProcessRecord.getCpuInfo() != null) {
                    cpuInfoMap.put(devicesEntity.getDeviceId(), latestDeviceProcessRecord.getCpuInfo().getUsed() != null ? Double.valueOf(latestDeviceProcessRecord.getCpuInfo().getUsed()) : 0.0);
                    uptimeMap.put(devicesEntity.getDeviceId(), latestDeviceProcessRecord.getCpuInfo().getUptime() != null ? latestDeviceProcessRecord.getCpuInfo().getUptime() : "0");
                }

                if (latestDeviceProcessRecord.getMemoryInfo() != null)
                    memoryInfoMap.put(devicesEntity.getDeviceId(), latestDeviceProcessRecord.getMemoryInfo().getUsed() == null ? 0 : Integer.valueOf(latestDeviceProcessRecord.getMemoryInfo().getUsed()));
                if (latestDeviceProcessRecord.getTransponder() != null) {
                    for (TransponderResponseDTO transponderResponseDTO : latestDeviceProcessRecord.getTransponder()) {
                        transponderSnrMap.put(devicesEntity.getDeviceId() + " / " + transponderResponseDTO.getPiuName(), transponderResponseDTO.getCurrentSnr().isBlank() ? 0.0 : Double.valueOf(transponderResponseDTO.getCurrentSnr()));
                    }
                }
            }
            if (devicesEntity.getPingTime() != null)
                pingDelayMap.put(devicesEntity.getDeviceId(), devicesEntity.getPingTime().isBlank() ? 0 : Integer.valueOf(devicesEntity.getPingTime()));
        }
        DeviceStatusDTO deviceStatusDTO = new DeviceStatusDTO(reachableCount, notReachableCount, reachableDevices, notReachableDevices);
        Map<String, Long> hardwareDistributionCount = hardwareDistributionList.stream()
                .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));
        cpuInfoMap = sortMapDouble(cpuInfoMap);
        memoryInfoMap = sortMap(memoryInfoMap);
        pingDelayMap = sortMap(pingDelayMap);
        transponderSnrMap = transponderSnrMap.entrySet().stream()
                .sorted(Map.Entry.comparingByValue())
                .limit(5)
                .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue,
                        (oldValue, newValue) -> oldValue, LinkedHashMap::new));

        uptimeMap = uptimeMap.entrySet().stream()
                .sorted(Map.Entry.comparingByValue(Comparator.reverseOrder()))
                .limit(5)
                .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue,
                        (oldValue, newValue) -> oldValue, LinkedHashMap::new));

        return ResponseEntity.ok(new DashboardResponseDTO(devicesEntityList.size(), transponderCount, deviceStatusDTO, null, osDistributionCount, hardwareDistributionCount, getUptimeInfo(uptimeMap), cpuInfoMap, memoryInfoMap, pingDelayMap, transponderSnrMap, transceiverCount));
    }

    private Map<String, Double> sortMapDouble(Map<String, Double> cpuInfoMap) {
        return cpuInfoMap.entrySet().stream()
                .sorted(Map.Entry.comparingByValue(Comparator.reverseOrder()))
                .limit(5)
                .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue,
                        (oldValue, newValue) -> oldValue, LinkedHashMap::new));
    }

    private DashboardUptimeDTO getUptimeInfo(Map<String, String> uptimeMap) {
        Map<String, String> days = new HashMap<>(), weeks = new HashMap<>(), months = new HashMap<>(), lessThanDay = new HashMap<>();
        for (var entry : uptimeMap.entrySet()) {
            if (!entry.getValue().isBlank()) {
                Integer hours = 0;
                if (entry.getValue().contains(":"))
                    hours = Integer.valueOf(entry.getValue().split(":")[0]);
                else if (!entry.getValue().contains(":") && !entry.getValue().contains(".") && !entry.getValue().contains("-") && !entry.getValue().contains("day") && !entry.getValue().contains("min"))
                    hours = Integer.valueOf(entry.getValue());
                if (hours >= 730) {
                    months.put(entry.getKey(), entry.getValue());
                } else if (hours >= 168) {
                    weeks.put(entry.getKey(), entry.getValue());
                } else if (hours >= 24) {
                    days.put(entry.getKey(), entry.getValue());
                } else if (hours < 24) {
                    lessThanDay.put(entry.getKey(), entry.getValue());
                }
            }
        }
        return new DashboardUptimeDTO(lessThanDay, days, weeks, months);
    }

    private Map<String, Integer> sortMap(Map<String, Integer> unsortedMap) {
        return unsortedMap.entrySet().stream()
                .sorted(Map.Entry.comparingByValue(Comparator.reverseOrder()))
                .limit(5)
                .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue,
                        (oldValue, newValue) -> oldValue, LinkedHashMap::new));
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

    public StringBuilder getConfiguration(NetConfRequestDTO request) {
        StringBuilder sb = new StringBuilder();
        try {
            String command = request.getCommand();
            switch (command) {
                case "EXECMD":
                    sb.append(executeThroughNetConf(request));
                    break;
                default:
                    break;
            }
        } catch (Exception ex) {
            System.out.println("Error: " + ex.getMessage());
            sb.append("Error: " + ex.getMessage());
        }
        return sb;
    }

    private String executeThroughNetConf(NetConfRequestDTO request) {
        StringBuilder sb = new StringBuilder();
        try {
            Device device = connectDevice(request);
            device.connect();

            XML rpc_reply = device.executeRPC(request.getCommandText());

            sb.append(rpc_reply);
        } catch (Exception ex) {
            System.out.println("Error: " + ex.getMessage());
            sb.append(ex.getMessage());
        }
        return sb.toString();
    }

    private NetConfRequestDTO createNetconfRequest(DevicesEntity device, String cmdText) {
        NetConfRequestDTO netConfRequestDTO = new NetConfRequestDTO();
        netConfRequestDTO.setHost(device.getDeviceId());
        netConfRequestDTO.setUser(device.getUsername());
        netConfRequestDTO.setPassword(device.getPassword());
        netConfRequestDTO.setCommand(AppUtils.EXECMD);
        netConfRequestDTO.setCommandText(cmdText);
        return netConfRequestDTO;
    }

    private Device connectDevice(NetConfRequestDTO request) throws NetconfException {
        return Device.builder()
                .hostName(request.getHost())
                .userName(request.getUser())
                .password(request.getPassword())
                .keyBasedAuthentication(false)
                .strictHostKeyChecking(false)
                .build();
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
        }
        return ResponseEntity.ok(new SystemInfoResponseDTO(thermalList, fanList, sysInfo, piuList, psuList, portList));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> updateDevice(DeviceDTO deviceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceDTO.getId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            devicesEntity.setUsername(deviceDTO.getUsername());
            devicesEntity.setPassword(deviceDTO.getPassword());
            deviceRepository.save(devicesEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Given device is updated successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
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
            pollingIntervalRepository.save(pollingIntervalEntity);

            List<DevicesEntity> devicesEntityList = (List<DevicesEntity>) deviceRepository.findAll();

            // Update System log polling interval
            commonUtils.updateSysLogsWithDevice(devicePollingRequestDTO.getSyslogId(), devicesEntityList);
        }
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
                String url = "http://" + licenseDTO.getDeviceId() + ":9898/license";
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
                String url = "http://" + rebootDTO.getDeviceId() + ":9898/reboot";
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
        return ResponseEntity.ok(mapEntityList);
    }

    @Override
    public ResponseEntity<StatisticsDTO> getInterfaceStatistics(DeviceInterfacesDTO deviceInterfaceDTO) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId()).get();
        List<InterfaceStatisticsDTO> interfaceStatisticsDTOList = new ArrayList<>();
        List<HashMap> interfaceMapList = (List<HashMap>) devicesEntity.getInterfaces();
        if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
            for (HashMap interfaceNode : interfaceMapList) {
                String name = interfaceNode.get("name").toString();
                HashMap countersMap = (HashMap) interfaceNode.get("counters");
                CountersDTO countersDTO = (countersMap != null && countersMap.isEmpty()) ? new CountersDTO() : new CountersDTO(countersMap);
                interfaceStatisticsDTOList.add(new InterfaceStatisticsDTO(name, countersDTO));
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
            String status = restTemplate.postForObject("http://" + deviceId + ":9898/clearcounters", "", String.class);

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

                return ResponseEntity.ok(new BaseResponseDTO("Device ip updated successfully", 200));
            } else {
                DevicesEntity devicesEntity = new DevicesEntity();
                devicesEntity.setDeviceId(deviceId);
                devicesEntity.setOsVersion("sonic");
                devicesEntity.setStatus("Reachable");

                deviceRepository.save(devicesEntity);

                updateDevicePolling(devicePollingRequestDTO);

                return ResponseEntity.ok(new BaseResponseDTO("Device added successfully", 200));
            }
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

        String url = "http://" + snmpCommunityDTO.getDeviceId() + ":9898/snmpcommunity";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(mapRequest), headers);
        ResponseEntity<String> response;
        response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);

        String status = response.getBody();

        if (!status.contains("errval") && !status.contains("exists")) {
            saveSnmpCommunity(snmpCommunityDTO);

            // Capturing alarms
            commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_COMMUNITY_CONFIG_DESC, AppUtils.SNMP_COMMUNITY_CONFIG_ALARM_TYPE, snmpCommunityDTO.getDeviceId(), status, "200");
            return ResponseEntity.ok(new BaseResponseDTO("Snmp Community is configured successfully", 200));
        }
        commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_COMMUNITY_CONFIG_FAIL_DESC, AppUtils.SNMP_COMMUNITY_CONFIG_FAIL_ALARM_TYPE, snmpCommunityDTO.getDeviceId(), status, "400");
        return ResponseEntity.ok(new BaseResponseDTO("Snmp Community configuration failed: " + response.getBody(), 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteSnmpCommunity(SNMPCommunityDTO snmpCommunityDTO) {
        String url = "http://" + snmpCommunityDTO.getDeviceId() + ":9898/snmpcommunity/" + snmpCommunityDTO.getCommunity();
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();
        if (!status.contains("errval")) {
            snmpCommunityRepository.deleteByDeviceIdAndCommunity(snmpCommunityDTO.getDeviceId(), snmpCommunityDTO.getCommunity());
            // Capturing alarms
            commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_COMMUNITY_DELETE_DESC, AppUtils.SNMP_COMMUNITY_ALARM_TYPE, snmpCommunityDTO.getDeviceId(), status, "200");
            return ResponseEntity.ok(new BaseResponseDTO("Snmp Community is deleted successfully", 200));
        }
        // Capturing alarms
        commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SNMP_COMMUNITY_DELETE_FAIL_DESC, AppUtils.SNMP_COMMUNITY_DELETE_FAIL_ALARM_TYPE, snmpCommunityDTO.getDeviceId(), status, "400");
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
}