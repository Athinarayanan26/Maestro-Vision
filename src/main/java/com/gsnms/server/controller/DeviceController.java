package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.service.device.DeviceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/device")
public class DeviceController {

    @Autowired
    private DeviceService deviceService;

    @PostMapping
    public ResponseEntity<BaseResponseDTO> addDevices(@RequestBody DeviceDTO deviceDTO) throws Exception {
        return deviceService.saveDevices(deviceDTO);
    }

    @PutMapping
    public ResponseEntity<BaseResponseDTO> updateDevice(@RequestBody DeviceDTO deviceDTO) {
        return deviceService.updateDevice(deviceDTO);
    }

    @GetMapping
    public ResponseEntity<List<DeviceListResponseDTO>> listDevices() {
        return deviceService.fetchDevices();
    }

    @GetMapping("/nodes")
    public ResponseEntity<List<InterfaceResponseDTO>> getInterfaces() {
        return deviceService.getInterfaces();
    }

    @GetMapping("/links")
    public ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges() {
        return deviceService.getInterfaceEdges();
    }

    @PostMapping("/id")
    public ResponseEntity<Object> getInterfacesByDeviceId(@RequestBody InterfaceListRequestDTO interfaceListRequestDTO) throws Exception {
        return deviceService.getInterfacesByDeviceId(interfaceListRequestDTO.getDeviceId());
    }

    @DeleteMapping
    public ResponseEntity<BaseResponseDTO> deleteDeviceByDeviceId(@RequestBody DeviceListRequestDTO deviceListRequestDTO) {
        return deviceService.deleteDeviceByDeviceId(deviceListRequestDTO);
    }

    @PostMapping("/interfaces")
    public ResponseEntity<Object> getInterfaceByDeviceId(@RequestBody InterfaceListRequestDTO interfaceListRequestDTO) {
        return deviceService.getInterfaceByDeviceId(interfaceListRequestDTO);
    }

    @PostMapping("/interfaces/update")
    public ResponseEntity<Object> setInterfaceByDevice(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.setInterfaceByDevice(deviceIfRequestDTO);
    }

    @PostMapping("/netconf")
    public ResponseEntity<Object> performNetconf(@RequestBody NetConfRequestDTO netConfRequestDTO) {
        return deviceService.performNetconf(netConfRequestDTO);
    }

    @GetMapping("/alarms")
    public ResponseEntity<List<AlarmResponseDTO>> getAlarms() {
        return deviceService.fetchAlarms();
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponseDTO> getDashboardInfo() {
        return deviceService.getDashboardInfo();
    }

    @PostMapping("/process/info")
    public ResponseEntity<List<SystemProcessInfoResponseDTO>> getSystemProcessInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.getSystemProcessInfo(deviceIfRequestDTO);
    }

    @PostMapping("/system/info")
    public ResponseEntity<Object> getSystemInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.getSystemInfo(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/optical-monitoring/info")
    public ResponseEntity<OpticalMonitoringResponseDTO> getOpticalMonitoringInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.getOpticalMonitoringInfo(deviceIfRequestDTO);
    }

    @PostMapping("/interface/statistics")
    public ResponseEntity<StatisticsDTO> getInterfaceStatistics(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.getInterfaceStatistics(deviceInterfaceDTO);
    }

    @PostMapping("/custom/graph")
    public ResponseEntity<BaseResponseDTO> updateCustomGraphList(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.updateCustomGraphList(deviceInterfaceDTO);
    }

    @PostMapping("/custom/graph/list")
    public ResponseEntity<Object> getCustomGraphList(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.getCustomGraphList(deviceInterfaceDTO);
    }

    @PostMapping("/custom/oid")
    public ResponseEntity<BaseResponseDTO> updateOidList(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.updateCustomOidList(deviceInterfaceDTO);
    }

    @PostMapping("/custom/oid/list")
    public ResponseEntity<Object> getOidList(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.getOidList(deviceInterfaceDTO);
    }

    @DeleteMapping("/custom/oid")
    public ResponseEntity<Object> deleteOidList(@RequestBody DeviceInterfacesDTO deviceInterfaceDTO) {
        return deviceService.deleteOidList(deviceInterfaceDTO);
    }

    @PostMapping("/polling")
    public ResponseEntity<Object> updateDevicePolling(@RequestBody DevicePollingRequestDTO devicePollingRequestDTO) {
        return deviceService.updateDevicePolling(devicePollingRequestDTO);
    }

    @PostMapping("/polling/list")
    public ResponseEntity<Object> getDevicePolling() {
        return deviceService.getDevicePolling();
    }

    @PostMapping("/info")
    public ResponseEntity<Object> getDeviceCredentials(@RequestBody InterfaceListRequestDTO requestDTO) {
        return deviceService.getDeviceCredentials(requestDTO);
    }

    @PostMapping("/license")
    public ResponseEntity<Object> configureLicense(@RequestBody LicenseDTO licenseDTO) {
        return deviceService.configureLicense(licenseDTO);
    }

    @PostMapping("/reboot")
    public ResponseEntity<Object> rebootDevice(@RequestBody RebootDTO rebootDTO) {
        return deviceService.rebootDevice(rebootDTO);
    }

    @PostMapping("/register")
    public ResponseEntity<Object> registerAPI(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return deviceService.registerDevice(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/ocnos/ospf/instance")
    public ResponseEntity<Object> configureOspfInstance(@RequestBody OspfInstanceRequestDTO ospfDTO) {
        return deviceService.configureOspfInstance(ospfDTO);
    }

    @PostMapping("/ocnos/ospf/interface")
    public ResponseEntity<Object> configureOspfInterface(@RequestBody OspfInterfaceRequestDTO ospfDTO) {
        return deviceService.configureOspfInterface(ospfDTO);
    }

    @PostMapping("/ocnos/ospf/list")
    public ResponseEntity<Object> getOSPFConfiguration(@RequestBody OspfInterfaceRequestDTO ospfDTO) {
        return deviceService.getOSPFConfiguration(ospfDTO);
    }

    @PostMapping("/ocnos/isis-instance")
    public ResponseEntity<Object> configureIsisInstance(@RequestBody ISISInstanceDTO instanceDTO) {
        return deviceService.configureIsisInstance(instanceDTO);
    }

    @PostMapping("/ocnos/isis-interface")
    public ResponseEntity<Object> configureIsisInterface(@RequestBody ISISInterfaceDTO interfaceDTO) {
        return deviceService.configureIsisInterface(interfaceDTO);
    }

    @PostMapping("/ocnos/ldp/instance")
    public ResponseEntity<Object> configureLdpInstance(@RequestBody LdpInstanceDTO ldpInstanceDTO) {
        return deviceService.configureLdpInstance(ldpInstanceDTO);
    }

    @PostMapping("/ocnos/ldp/peers")
    public ResponseEntity<Object> configureLdpPeers(@RequestBody LdpPeersDTO ldpPeersDTO) {
        return deviceService.configureLdpPeers(ldpPeersDTO);
    }

    @PostMapping("/ocnos/ldp/interface")
    public ResponseEntity<Object> configureLdpInterface(@RequestBody LdpInterfaceDTO ldpInterfaceDTO) {
        return deviceService.configureLdpInterface(ldpInterfaceDTO);
    }

    @PostMapping("/ocnos/ldp/transport-address")
    public ResponseEntity<Object> configureLdpTransportAddress(@RequestBody OcnosLdpTransportAddressDTO transportAddressDTO) {
        return deviceService.configureLdpTransportAddress(transportAddressDTO);
    }

    @PostMapping("/ocnos/ldp/l2vpn")
    public ResponseEntity<Object> configureLdpL2VPN(@RequestBody OcnosLdpL2VPNDTO ldpL2VPNDTO) {
        return deviceService.configureLdpL2VPN(ldpL2VPNDTO);
    }

    @PostMapping("/ocnos/ldp/l2vpn/list")
    public ResponseEntity<Object> getLdpL2VPNList(@RequestBody OcnosLdpL2VPNDTO ldpL2VPNDTO) {
        return deviceService.getLdpL2VPNList(ldpL2VPNDTO);
    }

    @PostMapping("/ocnos/ldp/service-template")
    public ResponseEntity<Object> configureL2vpnServiceTemplate(@RequestBody OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO) {
        return deviceService.configureL2vpnServiceTemplate(ocnosL2VPNServiceTemplateDTO);
    }

    @PostMapping("/ocnos/ldp/service-template/list")
    public ResponseEntity<Object> getL2vpnServiceTemplate(@RequestBody OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO) {
        return deviceService.getL2vpnServiceTemplate(ocnosL2VPNServiceTemplateDTO);
    }

    @PostMapping("/map/list")
    public ResponseEntity<Object> getMapList(@RequestBody ConfigureMapRequestDTO configureMapRequestDTO) {
        return deviceService.getMapList(configureMapRequestDTO.getDeviceId());
    }

    @PostMapping("/ocnos/l3vpn/bgp")
    public ResponseEntity<Object> configureOcnosL3VPNBGP(@RequestBody L3VPNBgpRequestDTO l3VPNBgpRequestDTO) {
        return deviceService.configureOcnosL3VPNBGP(l3VPNBgpRequestDTO);
    }

    @PostMapping("/ocnos/ldp/list")
    public ResponseEntity<Object> getOcnosLdpList(@RequestBody LdpInterfaceDTO ldpInterfaceDTO) {
        return deviceService.getOcnosLdpList(ldpInterfaceDTO);
    }

    @PostMapping("/ocnos/isis/list")
    public ResponseEntity<Object> getOcnosIsisList(@RequestBody OspfInstanceRequestDTO ospfInstanceRequestDTO) {
        return deviceService.getOcnosIsisList(ospfInstanceRequestDTO);
    }

    @PostMapping("/ocnos/ldp/targeted-peer")
    public ResponseEntity<Object> configureLdpTargetedPeer(@RequestBody LdpTargetedPeerDTO ldpTargetedPeerDTO) {
        return deviceService.configureLdpTargetedPeer(ldpTargetedPeerDTO);
    }

    @DeleteMapping("/ocnos/ldp/targeted-peer")
    public ResponseEntity<Object> deleteLdpTargetedPeer(@RequestBody LdpTargetedPeerDTO ldpTargetedPeerDTO) {
        return deviceService.deleteLdpTargetedPeer(ldpTargetedPeerDTO);
    }

    @DeleteMapping("/ocnos/ldp/interface")
    public ResponseEntity<Object> deleteLdpInterface(@RequestBody LdpInterfaceDTO ldpInterfaceDTO) {
        return deviceService.deleteLdpInterface(ldpInterfaceDTO);
    }

    @DeleteMapping("/ocnos/ldp/instance")
    public ResponseEntity<Object> deleteLdpInstance(@RequestBody LdpInstanceDTO ldpInstanceDTO) {
        return deviceService.deleteLdpInstance(ldpInstanceDTO);
    }
}
