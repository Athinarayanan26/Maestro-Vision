package com.gsnms.server.service.device;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.DevicesEntity;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;

public interface DeviceService {

    ResponseEntity<BaseResponseDTO> saveDevices(DeviceDTO deviceDTO) throws IOException;

    ResponseEntity<List<DeviceListResponseDTO>> fetchDevices();

    ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges();

    ResponseEntity<List<InterfaceResponseDTO>> getInterfaces();

    ResponseEntity<Object> getInterfacesByDeviceId(String deviceId);

    ResponseEntity<BaseResponseDTO> deleteDeviceByDeviceId(DeviceListRequestDTO deviceListRequestDTO);

    ResponseEntity<Object> getInterfaceByDeviceId(InterfaceListRequestDTO interfaceListRequestDTO);

    ResponseEntity<Object> setInterfaceByDevice(DeviceIfRequestDTO deviceIfRequestDTO);

    ResponseEntity<Object> performNetconf(NetConfRequestDTO netConfRequestDTO);

    ResponseEntity<List<AlarmResponseDTO>> fetchAlarms();

    ResponseEntity<DashboardResponseDTO> getDashboardInfo();

    ResponseEntity<List<SystemProcessInfoResponseDTO>> getSystemProcessInfo(DeviceIfRequestDTO deviceId);

    ResponseEntity<Object> getSystemInfo(String deviceId);

    ResponseEntity<OpticalMonitoringResponseDTO> getOpticalMonitoringInfo(DeviceIfRequestDTO deviceIfRequestDTO);

    ResponseEntity<StatisticsDTO> getInterfaceStatistics(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<BaseResponseDTO> updateDevice(DeviceDTO deviceDTO);

    ResponseEntity<BaseResponseDTO> updateCustomGraphList(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<Object> getCustomGraphList(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<BaseResponseDTO> updateCustomOidList(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<Object> getOidList(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<Object> deleteOidList(DeviceInterfacesDTO deviceInterfaceDTO);

    ResponseEntity<Object> updateDevicePolling(DevicePollingRequestDTO devicePollingRequestDTO);

    ResponseEntity<Object> getDevicePolling();

    ResponseEntity<Object> getDeviceCredentials(InterfaceListRequestDTO requestDTO);

    ResponseEntity<Object> configureLicense(LicenseDTO licenseDTO);

    ResponseEntity<Object> rebootDevice(RebootDTO rebootDTO);

    ResponseEntity<Object> registerDevice(String deviceId);

    ResponseEntity<Object> configureOspfInstance(OspfInstanceRequestDTO ospfDTO);

    ResponseEntity<Object> configureIsisInstance(ISISInstanceDTO instanceDTO);

    ResponseEntity<Object> configureOspfInterface(OspfInterfaceRequestDTO ospfDTO);

    ResponseEntity<Object> getOSPFConfiguration(OspfInterfaceRequestDTO ospfDTO);

    ResponseEntity<Object> configureLdpInstance(LdpInstanceDTO ldpInstanceDTO);

    ResponseEntity<Object> configureLdpPeers(LdpPeersDTO ldpPeersDTO);

    ResponseEntity<Object> configureLdpInterface(LdpInterfaceDTO ldpInterfaceDTO);

    ResponseEntity<Object> configureLdpTransportAddress(OcnosLdpTransportAddressDTO transportAddressDTO);

    ResponseEntity<Object> configureLdpL2VPN(OcnosLdpL2VPNDTO transportAddressDTO);

    ResponseEntity<Object> getLdpL2VPNList(OcnosLdpL2VPNDTO ldpL2VPNDTO);

    ResponseEntity<Object> configureL2vpnServiceTemplate(OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO);

    ResponseEntity<Object> getL2vpnServiceTemplate(OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO);

    ResponseEntity<Object> getMapList(String deviceId);

    ResponseEntity<Object> configureIsisInterface(ISISInterfaceDTO interfaceDTO);

    ResponseEntity<Object> configureOcnosL3VPNBGP(L3VPNBgpRequestDTO l3VPNBgpRequestDTO);

    ResponseEntity<Object> getOcnosLdpList(LdpInterfaceDTO ldpInterfaceDTO);

    ResponseEntity<Object> getOcnosIsisList(OspfInstanceRequestDTO ospfInstanceRequestDTO);

    ResponseEntity<Object> configureLdpTargetedPeer(LdpTargetedPeerDTO ldpTargetedPeerDTO);

    ResponseEntity<Object> deleteLdpTargetedPeer(LdpTargetedPeerDTO ldpTargetedPeerDTO);

    ResponseEntity<Object> deleteLdpInterface(LdpInterfaceDTO ldpInterfaceDTO);

    ResponseEntity<Object> deleteLdpInstance(LdpInstanceDTO ldpInstanceDTO);
}