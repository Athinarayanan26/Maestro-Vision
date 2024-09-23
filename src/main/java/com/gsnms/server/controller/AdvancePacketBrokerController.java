package com.gsnms.server.controller;

import com.gsnms.server.dto.AlarmResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.DeviceIfRequestDTO;
import com.gsnms.server.dto.PaginationDTO;
import com.gsnms.server.dto.advancePacketBroker.*;
import com.gsnms.server.dto.advanceResponse.SfrsyslogConfigDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsConfigAgeDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsSyncDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigListDTO;
import com.gsnms.server.dto.advanceResponse.flowRegex.FlowRegexConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.NetflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigInterfaceDTO;
import com.gsnms.server.dto.advanceResponse.gtpv.Gtpv2ConfigDTO;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfaceConfigListDTO;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfaceIngressConfigDTO;
import com.gsnms.server.dto.advanceResponse.sip.SipConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassStatDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapConfigIntfListDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapConfigServerListDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapStatIntfListDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapStatServersListDTO;
import com.gsnms.server.dto.advanceResponse.tcpip.TcpIpConfigListDTO;
import com.gsnms.server.dto.advanceResponse.tcpip.TcpIpGlobalCfgDTO;
import com.gsnms.server.service.advancePacketBroker.AdvancePackerBrokerService;
import com.gsnms.server.service.advancePacketBroker.AdvanceResponseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/advance")
public class  AdvancePacketBrokerController {
    @Autowired
    AdvancePackerBrokerService advanceService;

    @Autowired
    AdvanceResponseService advanceResponseService;

    @PostMapping
    public ResponseEntity<BaseResponseDTO> addDevices(@RequestBody AdvanceDeviceDTO advanceDeviceDTO) throws Exception {
        return advanceService.saveAdvanceDevices(advanceDeviceDTO);
    }

    @PostMapping("/list")
    public ResponseEntity<AdvanceDevicePagingResponseDTO> listDevicesWithPagination(@RequestBody PaginationDTO paginationDTO) {
        return advanceService.fetchDevicesWithPagination(paginationDTO, true);
    }

    @PostMapping("/all/list")
    public ResponseEntity<AdvanceDevicePagingResponseDTO> listOfAllDevicesWithPagination(@RequestBody PaginationDTO paginationDTO) {
        return advanceService.fetchAllDevicesWithPagination(paginationDTO, true);
    }

    @PostMapping("/system/info")  //changed to map
    public ResponseEntity<Object> getSystemInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemInfo(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/status")
    public ResponseEntity<Object> getSystemStatus(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemStatus(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/sfrestmem")
    public ResponseEntity<Object> getSystemFrestMem(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemFrestMem(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/mode")
    public ResponseEntity<Object> getSystemMode(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemMode(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/slot")
    public ResponseEntity<Object> getSystemSlot(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemSlot(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/sfcfg")
    public ResponseEntity<Object> getSystemSfcfg(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemSfcfg(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/system/config/status")
    public ResponseEntity<Object> getSystemCfgSts(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemCfgSts(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/config") //done
    public ResponseEntity<Object> getInterfaceConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getInterfaceConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/stat")
    public ResponseEntity<Object> getInterfaceStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getInterfaceStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/status")
    public ResponseEntity<Object> getInterfaceStatus(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getInterfaceStatus(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/phy")
    public ResponseEntity<Object> getInterfacePhysicalInfo(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getInterfacePhysicalInfo(deviceIfRequestDTO.getDeviceId());
    }

    @GetMapping("/alarms")
    public ResponseEntity<List<AlarmResponseDTO>> getAlarms() {
        return advanceService.getAlarms();
    }


    @PostMapping("/netflow/config")
    public ResponseEntity<Object> getNflowConfig(@RequestBody DeviceIfRequestDTO deviceBaseDTO) {
        return advanceResponseService.getNetflowConfig(deviceBaseDTO.getDeviceId());
    }

    @PostMapping("/setnetflow/config")
    public ResponseEntity<Object> setNetflowConfig(@RequestBody NetflowConfigDTO netflowConfigDTO) {
        return advanceService.setNetflowConfig(netflowConfigDTO);
    }

    @PostMapping("/netflow/stat")
    public ResponseEntity<Object> getNflowStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getNetflowStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/sflow/config")
    public ResponseEntity<Object> getSflowConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSflowConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/setsflow/config")
    public ResponseEntity<Object> setSflowConfig(@RequestBody SflowConfigDTO configureSflowConfigDTO) {
        return advanceService.setSflowConfig(configureSflowConfigDTO);
    }

    @PostMapping("/setsflow/configInterface")
    public ResponseEntity<Object> setSflowConfigInterface(@RequestBody SflowConfigInterfaceDTO sflowConfigDTO) {
        return advanceService.setSflowConfigInterface(sflowConfigDTO);
    }

    @PostMapping("/sflow/stat")
    public ResponseEntity<Object> getSflowStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSflowStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/setsflow/statInterface")
    //THIS is NOT WORKING from POSTMAN... if its not worked remove the complete method.
    public ResponseEntity<Object> setSflowStatInterface(@RequestBody ConfigSflowStatInterface sflowStatDTO) {
        return advanceService.setSflowStatInterface(sflowStatDTO);
    }

    @PostMapping("/loginTest")
    public ResponseEntity<Object> getLogin(@RequestBody DeviceRequestDTO deviceRequestDTO) {
        return advanceService.getLogin(deviceRequestDTO.getDeviceId());
    }

    @PostMapping("/tcpreass/config")
    public ResponseEntity<Object> getTcpReassConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getTcpReassConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/tcpreass/stat")
    public ResponseEntity<Object> getTcpReassStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getTcpReassStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/tcpencap/configserver")
    public ResponseEntity<Object> getTcpEncapConfigServers(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getTcpEncapConfigServers(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/tcpencap/configintf")
    public ResponseEntity<Object> getTcpEncapConfigIntf(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getTcpEncapConfigIntf(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/tcpencap/statserver")
    public ResponseEntity<Object> getTcpEncapStatServer(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getTcpEncapStatServer(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/tcpencap/statintf")
    public ResponseEntity<Object> getTcpEncapStatIntf(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getTcpEncapStatIntf(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/tcpencap/common")
    public ResponseEntity<Object> getTcpEncapCommon(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getTcpEncapCommon(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/flow/config")
    public ResponseEntity<Object> getFlowConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getFlowConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/gtpv2/config")
    public ResponseEntity<Object> getGtpvConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getGtpvConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/gtpv2/stat")
    public ResponseEntity<Object> getGtpvStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getGtpvStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/elag/config")
    public ResponseEntity<Object> getElagConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getElagConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/elag/stat")
    public ResponseEntity<Object> getElagStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getElagStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/dns/configage")
    public ResponseEntity<Object> getDnsConfigAge(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getDnsConfigAge(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/dns/configdomain")
    public ResponseEntity<Object> getDnsConfigDomain(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getDnsConfigDomain(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/dns/sync")
    public ResponseEntity<Object> getDnsSync(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getDnsSync(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/flowregex/config")
    public ResponseEntity<Object> getFlowRegexConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getFlowRegexConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/flowregex/stat")
    public ResponseEntity<Object> getFlowRegexStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getFlowRegexStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/http/config")
    public ResponseEntity<Object> getHttpConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getHttpConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/http/stat")
    public ResponseEntity<Object> getHttpStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getHttpStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/hwdpdk/stat")
    public ResponseEntity<Object> getHwdpdkStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getHwdpdkStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/sip/config")
    public ResponseEntity<Object> getSipConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSipConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/sip/stat")
    public ResponseEntity<Object> getSipStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSipStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/license")
    public ResponseEntity<Object> getAllLicense(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getAllLicense(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/actions/config")
    public ResponseEntity<Object> getActionConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getActionConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/tcpip/config")
    public ResponseEntity<Object> getTcpIpConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getTcpIpConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/tcpip/common")
    public ResponseEntity<Object> getTcpIpCommon(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getTcpIpCommon(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/tcpip/globalcfg")
    public ResponseEntity<Object> getTcpIpGlobalCfg(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getTcpIpGlobalCfg(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/ipreass/stat")
    public ResponseEntity<Object> getIpReassStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getIpReassStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/rule2action/config")
    public ResponseEntity<Object> getRuleToActionConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getRuleToActionConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("debug/mem_check")
    public ResponseEntity<Object> MemCheckDTO(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getMemCheck(deviceIfRequestDTO.getDeviceId());
    }


    @PostMapping("/gre/config")
    public ResponseEntity<Object> getGreConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getGreConfig(deviceIfRequestDTO.getDeviceId());
    }
    @PostMapping("/snmp/config")
    public ResponseEntity<Object> getSnmpConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSnmpConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/snmp/community")
    public ResponseEntity<Object> getSnmpCommunity(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSnmpCommunity(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/snmp/inform")
    public ResponseEntity<Object> getSnmpInform(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSnmpInform(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/snmp/trap")
    public ResponseEntity<Object> getSnmpTrap(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSnmpTrap(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/snmp/usm")
    public ResponseEntity<Object> getSnmpUsm(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSnmpUsm(deviceIfRequestDTO.getDeviceId());
    }





    @PostMapping("/system/debug")//no data
    public ResponseEntity<Object> getSystemDebug(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemDebug(deviceIfRequestDTO.getDeviceId());
    }





    @PostMapping("/acl/config")
    public ResponseEntity<Object> getAclConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getAclConfig(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/acl/stat")
    public ResponseEntity<Object> getAclStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getAclStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/acl/common")
    public ResponseEntity<Object> getAclCommon(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getAclCommon(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/acl/runtime")
    public ResponseEntity<Object> getAclRuntime(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getAclRuntime(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/acl/sync")
    public ResponseEntity<Object> getAclSync(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getAclSync(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/ingress_group/config")
    public ResponseEntity<Object> getIngressGroup(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getIngressGroup(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/ingress_group/stat")
    public ResponseEntity<Object> getIngressGroupStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getIngressGroupStat(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/ingress_group/status")
    public ResponseEntity<Object> getIngressGroupStatus(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getIngressGroupStatus(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/sf_tm/common")
    public ResponseEntity<Object> getSftmCommon(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSftmCommon(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/sfrsyslog/config")
    public ResponseEntity<Object> getSfrSyslogConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSfrSyslogConfig(deviceIfRequestDTO.getDeviceId());
    }









    @PostMapping("/interface/setconfig")
    public ResponseEntity<Object> setInterfaceConfig(@RequestBody InterfaceConfigListDTO interfaceConfigListDTO) {
        return advanceService.setInterfaceConfig(interfaceConfigListDTO);
    }
    @PostMapping("/tcpipstack/setconfig")
    public ResponseEntity<Object> setTcpIpStackConfig(@RequestBody TcpIpConfigSetDTO configDTO) {
        return advanceService.setTcpIpStackConfig(configDTO);
    }
    @PostMapping("/tcpipstack/setglobalcfg")
    public ResponseEntity<Object> setTcpIpStackGlobal(@RequestBody TcpIpGlobalCfgDTO configDTO) {
        return advanceService.setTcpIpStackGlobal(configDTO);
    }
    @PostMapping("/flowregex/setconfig")
    public ResponseEntity<Object> setFlowRegexConfig(@RequestBody FlowRegexConfigDTO configDTO) {
        return advanceService.setFlowRegexConfig(configDTO);
    }
    @PostMapping("/gtpv2/setconfig")
    public ResponseEntity<Object> setGtpv2Config(@RequestBody Gtpv2ConfigDTO configDTO) {
        return advanceService.setGtpv2Config(configDTO);
    }
    @PostMapping("/sfrsyslog/setconfig")
    public ResponseEntity<Object> setSfrsyslogConfig(@RequestBody SfrsyslogConfigDTO configDTO) {
        return advanceService.setSfrsyslogConfig(configDTO);
    }
    @PostMapping("/sip/setconfig")
    public ResponseEntity<Object> setSipConfig(@RequestBody SipConfigDTO configDTO) {
        return advanceService.setSipConfig(configDTO);
    }










    @PostMapping("/elag/setconfig")
    public ResponseEntity<Object> setElagConfig(@RequestBody ElagConfigListDTO configDTO) {
        return advanceService.setElagConfig(configDTO);
    }
    @PostMapping("/interface/setingress")
    public ResponseEntity<Object> setInterfaceIngressConfig(@RequestBody InterfaceIngressConfigDTO interfaceDTO) {
        return advanceService.setInterfaceIngressConfig(interfaceDTO);
    }
    @PostMapping("/tcpreass/setconfig")
    public ResponseEntity<Object> setTcpReassConfig(@RequestBody TcpReassConfigDTO configDTO) {
        return advanceService.setTcpReassConfig(configDTO);
    }

    @PostMapping("/tcpreass/setstat")
    public ResponseEntity<Object> setTcpReassStat(@RequestBody TcpReassStatDTO configDTO) {
        return advanceService.setTcpReassStat(configDTO);
    }

    @PostMapping("/tcpencap/setconfigserver")
    public ResponseEntity<Object> setTcpEncapConfigServers(@RequestBody TcpEncapConfigServerListDTO configDTO) {
        return advanceService.setTcpEncapConfigServers(configDTO);
    }

    @PostMapping("/tcpencap/setconfigintf")
    public ResponseEntity<Object> setTcpEncapConfigIntf(@RequestBody TcpEncapConfigIntfListDTO configDTO) {
        return advanceService.setTcpEncapConfigIntf(configDTO);
    }

    @PostMapping("/tcpencap/setstatservers")
    public ResponseEntity<Object> setTcpEncapStatServers(@RequestBody TcpEncapStatServersListDTO configDTO) {
        return advanceService.setTcpEncapStatServers(configDTO);
    }

    @PostMapping("/tcpencap/setstatintf")
    public ResponseEntity<Object> setTcpEncapStatIntf(@RequestBody TcpEncapStatIntfListDTO configDTO) {
        return advanceService.setTcpEncapStatIntf(configDTO);
    }




    @PostMapping("/dns/setconfig")
    public ResponseEntity<Object> setDnsConfig(@RequestBody DnsConfigAgeDTO configDTO) {
        return advanceService.setDnsConfig(configDTO);
    }

    @PostMapping("/dns/setsync")
    public ResponseEntity<Object> setDnsSync(@RequestBody DnsSyncDTO configDTO) {
        return advanceService.setDnsSync(configDTO);
    }



}
