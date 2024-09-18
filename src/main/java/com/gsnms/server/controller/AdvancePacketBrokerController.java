package com.gsnms.server.controller;

import com.gsnms.server.dto.AlarmResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.DeviceIfRequestDTO;
import com.gsnms.server.dto.PaginationDTO;
import com.gsnms.server.dto.advancePacketBroker.*;
import com.gsnms.server.dto.advanceResponse.GreConfigDTO;
import com.gsnms.server.dto.advanceResponse.SfrsyslogConfigDTO;
import com.gsnms.server.dto.advanceResponse.acl.AclConfigDTO;
import com.gsnms.server.dto.advanceResponse.acl.AclConfigGroupRuleDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsConfigAgeDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsSyncDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigDTO;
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
    public ResponseEntity<Object> getSystemInfo(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemInfo(baseDTO.getDeviceId());
    }

    @PostMapping("/system/status")
    public ResponseEntity<Object> getSystemStatus(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemStatus(baseDTO.getDeviceId());
    }

    @PostMapping("/system/sfrestmem")
    public ResponseEntity<Object> getSystemFrestMem(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemFrestMem(baseDTO.getDeviceId());
    }

    @PostMapping("/system/mode")
    public ResponseEntity<Object> getSystemMode(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemMode(baseDTO.getDeviceId());
    }

    @PostMapping("/system/slot")
    public ResponseEntity<Object> getSystemSlot(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemSlot(baseDTO.getDeviceId());
    }

    @PostMapping("/system/sfcfg")
    public ResponseEntity<Object> getSystemSfcfg(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemSfcfg(baseDTO.getDeviceId());
    }

    @PostMapping("/system/config/status")
    public ResponseEntity<Object> getSystemCfgSts(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemCfgSts(deviceIfRequestDTO.getDeviceId());
    }

    @PostMapping("/interface/config") //done
    public ResponseEntity<Object> getInterfaceConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfaceConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/interface/stat")
    public ResponseEntity<Object> getInterfaceStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfaceStat(baseDTO.getDeviceId());
    }

    @PostMapping("/interface/status")
    public ResponseEntity<Object> getInterfaceStatus(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfaceStatus(baseDTO.getDeviceId());
    }

    @PostMapping("/interface/phy")
    public ResponseEntity<Object> getInterfacePhysicalInfo(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfacePhysicalInfo(baseDTO.getDeviceId());
    }

    @GetMapping("/alarms")
    public ResponseEntity<List<AlarmResponseDTO>> getAlarms() {
        return advanceService.getAlarms();
    }


    @PostMapping("/netflow/config")
    public ResponseEntity<Object> getNflowConfig(@RequestBody AdvanceDeviceBaseDTO deviceBaseDTO) {
        return advanceResponseService.getNetflowConfig(deviceBaseDTO.getDeviceId());
    }

    @PostMapping("/setnetflow/config")
    public ResponseEntity<Object> setNetflowConfig(@RequestBody NetflowConfigDTO netflowConfigDTO) {
        return advanceService.setNetflowConfig(netflowConfigDTO);
    }

    @PostMapping("/netflow/stat")
    public ResponseEntity<Object> getNflowStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getNetflowStat(baseDTO.getDeviceId());
    }

    @PostMapping("/sflow/config")
    public ResponseEntity<Object> getSflowConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSflowConfig(baseDTO.getDeviceId());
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
    public ResponseEntity<Object> getSflowStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSflowStat(baseDTO.getDeviceId());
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
    public ResponseEntity<Object> getTcpReassConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpReassConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpreass/stat")
    public ResponseEntity<Object> getTcpReassStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpReassStat(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpencap/configserver")
    public ResponseEntity<Object> getTcpEncapConfigServers(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpEncapConfigServers(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpencap/configintf")
    public ResponseEntity<Object> getTcpEncapConfigIntf(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpEncapConfigIntf(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpencap/statserver")
    public ResponseEntity<Object> getTcpEncapStatServer(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpEncapStatServer(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpencap/statintf")
    public ResponseEntity<Object> getTcpEncapStatIntf(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpEncapStatIntf(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpencap/common")
    public ResponseEntity<Object> getTcpEncapCommon(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpEncapCommon(baseDTO.getDeviceId());
    }

    @PostMapping("/flow/config")
    public ResponseEntity<Object> getFlowConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getFlowConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/gtpv2/config")
    public ResponseEntity<Object> getGtpvConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getGtpvConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/gtpv2/stat")
    public ResponseEntity<Object> getGtpvStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getGtpvStat(baseDTO.getDeviceId());
    }

    @PostMapping("/elag/config")//ELAG Module
    public ResponseEntity<Object> getElagConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getElagConfig(baseDTO.getDeviceId());
    }
    @PostMapping("/elag/newconfig")//ELAG Module
    public ResponseEntity<Object> addElagConfig(@RequestBody ElagConfigDTO baseDTO) {
        return advanceService.addElagConfig(baseDTO);
    }


    @PostMapping("/elag/stat")
    public ResponseEntity<Object> getElagStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getElagStat(baseDTO.getDeviceId());
    }

    @PostMapping("/dns/configage")
    public ResponseEntity<Object> getDnsConfigAge(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getDnsConfigAge(baseDTO.getDeviceId());
    }

    @PostMapping("/dns/configdomain")
    public ResponseEntity<Object> getDnsConfigDomain(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getDnsConfigDomain(baseDTO.getDeviceId());
    }

    @PostMapping("/dns/sync")
    public ResponseEntity<Object> getDnsSync(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getDnsSync(baseDTO.getDeviceId());
    }

    @PostMapping("/flowregex/config")
    public ResponseEntity<Object> getFlowRegexConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getFlowRegexConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/flowregex/stat")
    public ResponseEntity<Object> getFlowRegexStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getFlowRegexStat(baseDTO.getDeviceId());
    }

    @PostMapping("/http/config")
    public ResponseEntity<Object> getHttpConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getHttpConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/http/stat")
    public ResponseEntity<Object> getHttpStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getHttpStat(baseDTO.getDeviceId());
    }

    @PostMapping("/hwdpdk/stat")
    public ResponseEntity<Object> getHwdpdkStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getHwdpdkStat(baseDTO.getDeviceId());
    }

    @PostMapping("/sip/config")
    public ResponseEntity<Object> getSipConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSipConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/sip/stat")
    public ResponseEntity<Object> getSipStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSipStat(baseDTO.getDeviceId());
    }

    @PostMapping("/license")
    public ResponseEntity<Object> getAllLicense(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAllLicense(baseDTO.getDeviceId());
    }

    @PostMapping("/actions/config")
    public ResponseEntity<Object> getActionConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getActionConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpip/config")
    public ResponseEntity<Object> getTcpIpConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpIpConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpip/common")
    public ResponseEntity<Object> getTcpIpCommon(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpIpCommon(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpip/globalcfg")
    public ResponseEntity<Object> getTcpIpGlobalCfg(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpIpGlobalCfg(baseDTO.getDeviceId());
    }

    @PostMapping("/ipreass/stat")
    public ResponseEntity<Object> getIpReassStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getIpReassStat(baseDTO.getDeviceId());
    }

<<<<<<< Updated upstream
    @PostMapping("/rule2action/config")
    public ResponseEntity<Object> getRuleToActionConfig(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getRuleToActionConfig(deviceIfRequestDTO.getDeviceId());
=======
    @PostMapping("/ruletoaction/config")
    public ResponseEntity<Object> getRuleToActionConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getRuleToActionConfig(baseDTO.getDeviceId());
>>>>>>> Stashed changes
    }

    @PostMapping("debug/mem_check")
    public ResponseEntity<Object> MemCheckDTO(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getMemCheck(baseDTO.getDeviceId());
    }


    @PostMapping("/gre/config")
    public ResponseEntity<Object> getGreConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getGreConfig(baseDTO.getDeviceId());
    }
    @PostMapping("/snmp/config")
    public ResponseEntity<Object> getSnmpConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSnmpConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/snmp/community")
    public ResponseEntity<Object> getSnmpCommunity(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSnmpCommunity(baseDTO.getDeviceId());
    }

    @PostMapping("/snmp/inform")
    public ResponseEntity<Object> getSnmpInform(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSnmpInform(baseDTO.getDeviceId());
    }

    @PostMapping("/snmp/trap")
    public ResponseEntity<Object> getSnmpTrap(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSnmpTrap(baseDTO.getDeviceId());
    }

    @PostMapping("/snmp/usm")
    public ResponseEntity<Object> getSnmpUsm(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSnmpUsm(baseDTO.getDeviceId());
    }





    @PostMapping("/system/debug")//no data
    public ResponseEntity<Object> getSystemDebug(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemDebug(baseDTO.getDeviceId());
    }





    @PostMapping("/acl/config")//ACL MODULES
    public ResponseEntity<Object> getAclConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAclConfig(baseDTO.getDeviceId());
    }
    @PostMapping("/acl/confignew")//ACL MODULES
    public ResponseEntity<Object> addAclConfig(@RequestBody AclConfigDTO configDTO) {
        return advanceService.addAclConfig(configDTO);
    }




    @PostMapping("/acl/stat")
    public ResponseEntity<Object> getAclStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAclStat(baseDTO.getDeviceId());
    }

    @PostMapping("/acl/common")
    public ResponseEntity<Object> getAclCommon(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAclCommon(baseDTO.getDeviceId());
    }

    @PostMapping("/acl/runtime")
    public ResponseEntity<Object> getAclRuntime(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAclRuntime(baseDTO.getDeviceId());
    }

    @PostMapping("/acl/sync")
    public ResponseEntity<Object> getAclSync(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAclSync(baseDTO.getDeviceId());
    }

    @PostMapping("/ingress_group/config")
    public ResponseEntity<Object> getIngressGroup(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getIngressGroup(deviceIfRequestDTO.getDeviceId());
    }

//    @PostMapping("/ingress_group/stat")
//    public ResponseEntity<Object> getIngressGroupStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
//        return advanceResponseService.getIngressGroupStat(deviceIfRequestDTO.getDeviceId());
//    }

    @PostMapping("/ingress_group/status")
    public ResponseEntity<Object> getIngressGroupStatus(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getIngressGroupStatus(deviceIfRequestDTO.getDeviceId());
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
    @PostMapping("/gre/setconfig")
    public ResponseEntity<Object> setGreConfig(@RequestBody GreConfigDTO configDTO) {
        return advanceService.setGreConfig(configDTO);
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
