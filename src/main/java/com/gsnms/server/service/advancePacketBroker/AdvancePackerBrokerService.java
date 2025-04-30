package com.gsnms.server.service.advancePacketBroker;

import com.gsnms.server.dto.AlarmResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.DeviceListRequestDTO;
import com.gsnms.server.dto.PaginationDTO;
import com.gsnms.server.dto.advancePacketBroker.*;

import com.gsnms.server.dto.advancePacketBroker.interfaces.SetInterfaceConfigListDTO;
import com.gsnms.server.dto.advanceResponse.GreConfigDTO;
import com.gsnms.server.dto.advanceResponse.IpReassStatDTO;
import com.gsnms.server.dto.advanceResponse.SfrsyslogConfigDTO;
import com.gsnms.server.dto.advanceResponse.acl.AclConfigDTO;
import com.gsnms.server.dto.advanceResponse.actions.ActionsConfigDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsConfigAgeDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsSyncDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigListDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagStatDTO;
import com.gsnms.server.dto.advanceResponse.flowRegex.FlowRegexConfigDTO;
import com.gsnms.server.dto.advanceResponse.flowRegex.FlowRegexStatDTO;
import com.gsnms.server.dto.advanceResponse.flows.*;
import com.gsnms.server.dto.advanceResponse.gtpv.Gtpv2ConfigDTO;
import com.gsnms.server.dto.advanceResponse.gtpv.Gtpv2StatDTO;
import com.gsnms.server.dto.advanceResponse.http.HttpConfigDTO;
import com.gsnms.server.dto.advanceResponse.http.HttpStatDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressStatDTO;
import com.gsnms.server.dto.advanceResponse.interfaces.*;
import com.gsnms.server.dto.advanceResponse.license.LicenseAllDTO;
import com.gsnms.server.dto.advanceResponse.sip.SipConfigDTO;
import com.gsnms.server.dto.advanceResponse.snmp.*;
import com.gsnms.server.dto.advanceResponse.system.SystemModeDTO;
import com.gsnms.server.dto.advanceResponse.system.SystemSlotDTO;
import com.gsnms.server.dto.advanceResponse.system.SystemSyncDropDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassStatDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.*;
import com.gsnms.server.dto.advanceResponse.tcpip.TcpIpConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcpip.TcpIpGlobalCfgDTO;
import com.gsnms.server.dto.advanceResponse.acl.AclConfigRuleMapDTO;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;
import java.util.Map;

public interface AdvancePackerBrokerService {
    ResponseEntity<BaseResponseDTO> saveAdvanceDevices(AdvanceDeviceDTO advanceDeviceDTO) throws IOException;

    ResponseEntity<List<AlarmResponseDTO>> getAlarms();

    ResponseEntity<AdvanceDevicePagingResponseDTO> fetchDevicesWithPagination(PaginationDTO paginationDTO, boolean b);

    ResponseEntity<Object> setSflowConfig(SflowConfigDTO configureSflowConfigDTO);

    ResponseEntity<Object> getLogin(String deviceId);

    ResponseEntity<Object> setSflowConfigInterface(SflowConfigInterfaceDTO sflowConfigDTO);

    ResponseEntity<Object> setSflowStatInterface(ConfigSflowStatInterface sflowStatDTO);

    ResponseEntity<Object> setNetflowConfig(NetflowConfigDTO netflowConfigDTO);

    ResponseEntity<AdvanceDevicePagingResponseDTO> fetchAllDevicesWithPagination(PaginationDTO paginationDTO, boolean b);

    ResponseEntity<Object> setInterfaceConfig(SetInterfaceConfigListDTO interfaceConfigListDTO);

    ResponseEntity<Object> setInterfaceIngressConfig(InterfaceIngressConfigDTO interfaceDTO);

    ResponseEntity<Object> setTcpReassConfig(TcpReassConfigDTO configDTO);

    ResponseEntity<Object> setTcpReassStat(TcpReassStatDTO configDTO);

    ResponseEntity<Object> setTcpEncapConfigServers(TcpEncapConfigServerDTO configDTO);

    ResponseEntity<Object> setTcpEncapConfigIntf(TcpEncapConfigIntfDTO configDTO);

    ResponseEntity<Object> setTcpEncapStatServers(TcpEncapStatServersListDTO configDTO);

    ResponseEntity<Object> setTcpEncapStatIntf(TcpEncapStatIntfListDTO configDTO);

    ResponseEntity<Object> setTcpIpStackConfig(TcpIpConfigDTO configDTO);

    ResponseEntity<Object> setTcpIpStackGlobal(TcpIpGlobalCfgDTO configDTO);

    ResponseEntity<Object> setDnsSync(DnsSyncDTO configDTO);

    ResponseEntity<Object> setFlowRegexConfig(FlowRegexConfigDTO configDTO);

    ResponseEntity<Object> setGtpv2Config(Gtpv2ConfigDTO configDTO);

    ResponseEntity<Object> setSfrsyslogConfig(SfrsyslogConfigDTO configDTO);

    ResponseEntity<Object> setSipConfig(SipConfigDTO configDTO);

    ResponseEntity<Object> setGreConfig(GreConfigDTO configDTO);

    ResponseEntity<Object> addAclConfig(AclConfigDTO configDTO);  //POST METHOD

    ResponseEntity<Object> addElagConfig(ElagConfigDTO deviceId); //POST METHOD


    ResponseEntity<BaseResponseDTO> deleteElagConfig(AdvanceDeviceBaseDTO elagDTO);

    ResponseEntity<BaseResponseDTO> deleteTcpEncapConfigServer(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<BaseResponseDTO> deleteTcpEncapStatServer(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<BaseResponseDTO> deleteTcpEncapStatIntf(AdvanceDeviceBaseDTO baseDTO);
    ResponseEntity<Object> clearAllStat(AdvanceDeviceBaseDTO configListDTO);

    ResponseEntity<Object> clearOneStat(AdvanceDeviceBaseDTO configListDTO);



    ResponseEntity<Object> clearNetflowStat(AdvanceDeviceBaseDTO configListDTO);

    ResponseEntity<Object> updateNflowConfig(NetflowConfigDTO deviceBaseDTO);

    ResponseEntity<Object> updateNflowStat(NetflowStatDTO deviceBaseDTO);

    ResponseEntity<Object> updateSflowConfig(SflowConfigDTO deviceBaseDTO);

    ResponseEntity<Object> updateIpReassStat(IpReassStatDTO deviceBaseDTO);

    ResponseEntity<Object> updateflowRegexConfig(FlowRegexConfigDTO deviceBaseDTO);

    ResponseEntity<Object> updateFlowConfig(FlowConfigDTO deviceBaseDTO);

    //ResponseEntity<Object> updateIntfSflowConfig(SflowConfigInterfaceDTO deviceBaseDTO);

  //  ResponseEntity<Object> updateIntfSflowConfig(SflowConfigDTO deviceBaseDTO, String dynamicPart);

    ResponseEntity<Object> updateHttpConfig(HttpConfigDTO deviceBaseDTO);

    ResponseEntity<Object> clearHttpStat(HttpStatDTO deviceBaseDTO);

    ResponseEntity<Object> updateGtpv2Config(Gtpv2ConfigDTO deviceBaseDTO);

    ResponseEntity<Object> clearGtpv2Stat(Gtpv2StatDTO deviceBaseDTO);

    ResponseEntity<Object> updateSipConfig(SipConfigDTO deviceBaseDTO);

    ResponseEntity<Object> updateGreConfig(GreConfigDTO deviceBaseDTO);

    ResponseEntity<Object> updateTcpReassConfig(TcpReassConfigDTO deviceBaseDTO);

    ResponseEntity<Object> clearTcpReassStat(TcpReassStatDTO deviceBaseDTO);

    ResponseEntity<Object> updateSystemSlot(SystemSlotDTO deviceBaseDTO);

    ResponseEntity<BaseResponseDTO> deleteAclConfig(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<Object> clearAclStat(Map<String, Object> requestData);

    ResponseEntity<Object> setAclConfigRuleMap(AclConfigRuleMapDTO configDTO);

    ResponseEntity<Object> updateActionsConfig(ActionsConfigDTO deviceBaseDTO);

    ResponseEntity<Object> setVideoIpManage(DnsConfigAgeDTO configDTO);

    ResponseEntity<Object> updateElagConfig(ElagConfigDTO deviceBaseDTO);

    ResponseEntity<Object> updateElagStat(ElagStatDTO configDTO);

    ResponseEntity<Object> clearElagStat(Map<String, Object> requestData);

 //   ResponseEntity<Object> setIngressGroup(IngressConfigDTO configDTO);

  //  ResponseEntity<Object> updateIngressConfig(IngressConfigDTO deviceBaseDTO);

    ResponseEntity<Object> setActionsConfig(ActionsConfigDTO actionsConfigDTO);

    ResponseEntity<Object> deleteActionsConfig(AdvanceDeviceBaseDTO actionsConfigDTO);

    ResponseEntity<Object> setIngressGroup(IngressConfigDTO configDTO);

    ResponseEntity<Object> updateIngressConfig(IngressConfigDTO deviceBaseDTO);

    ResponseEntity<Object> updateIngressStat(IngressStatDTO deviceBaseDTO);

    ResponseEntity<Object> clearIngressStat(AdvanceDeviceBaseDTO advanceDeviceBaseDTO);

    ResponseEntity<Object> clearAllnetflowStat(AdvanceDeviceBaseDTO configListDTO);

    ResponseEntity<Object> updateSflowStat(SflowStatDTO deviceBaseDTO);

    ResponseEntity<Object> updateflowRegexStat(FlowRegexStatDTO deviceBaseDTO);

    ResponseEntity<Object> addSnmpTraps(SnmpTrapsDTO deviceId);

    ResponseEntity<Object> addSnmpInforms(SnmpInformDTO deviceId);

    ResponseEntity<Object> addSnmpCommunity(SnmpCommunityDTO deviceId);

    ResponseEntity<Object> addSnmpUser(SnmpUsmUserDTO deviceId);

    ResponseEntity<BaseResponseDTO> deleteSnmpTraps(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<BaseResponseDTO> deleteSnmpTrapsOne(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<BaseResponseDTO> deleteSnmpInforms(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<BaseResponseDTO> deleteSnmpInformsOne(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<BaseResponseDTO> deleteSnmpCommunity(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<BaseResponseDTO> deleteSnmpCommunityOne(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<BaseResponseDTO> deleteSnmpUser(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<BaseResponseDTO> deleteSnmpUserOne(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<Object> deleteIngressGroupById(String deviceId, String id);

    ResponseEntity<Object> addSystemSysmode(SystemModeDTO configDTO);

    ResponseEntity<Object> clearAllConfig(AdvanceDeviceBaseDTO configListDTO);

    ResponseEntity<Object> clearAllStatFlowRegex(AdvanceDeviceBaseDTO configListDTO);

    ResponseEntity<Object> setInterfaceConfigMode(InterfaceConfigDTO interfaceConfigListDTO);

    ResponseEntity<Object> setInterfaceIntfMode(InterfaceIntfConfigListDTO interfaceIntfConfigDTO);

    ResponseEntity<Object> setLicenseConfig(LicenseAllDTO licenseConfigDTO);

    ResponseEntity<Object> clearAllStatHttp(AdvanceDeviceBaseDTO configListDTO);

    ResponseEntity<Object> updateSnmpConfig(SnmpConfigDTO deviceBaseDTO);

    ResponseEntity<Object> updateInterfacesConfig(InterfaceConfigDTO deviceBaseDTO);

  //  ResponseEntity<Object> setInterfaceIntfMode(InterfaceIntfConfigListDTO interfaceintfConfigListDTO);

    ResponseEntity<BaseResponseDTO> deleteInterfacePhyConfig(AdvanceDeviceBaseDTO baseDTO);

    ResponseEntity<Object> setInterfacePhyConfig(InterfacePhyConfigDTO configDTO);

    ResponseEntity<Object> setSystemSyncdrop(SystemSyncDropDTO deviceBaseDTO);
}
