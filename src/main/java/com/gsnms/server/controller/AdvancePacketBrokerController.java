package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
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
import com.gsnms.server.service.advancePacketBroker.AdvancePackerBrokerService;
import com.gsnms.server.service.advancePacketBroker.AdvanceResponseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/advance")
public class AdvancePacketBrokerController {
    @Autowired
    AdvancePackerBrokerService advanceService;

    @Autowired
    AdvanceResponseService advanceResponseService;

    @PostMapping //Checked
    public ResponseEntity<BaseResponseDTO> addDevices(@RequestBody AdvanceDeviceDTO advanceDeviceDTO) throws Exception {
        return advanceService.saveAdvanceDevices(advanceDeviceDTO);
    }

    @PostMapping("/list") //unused
    public ResponseEntity<AdvanceDevicePagingResponseDTO> listDevicesWithPagination(@RequestBody PaginationDTO paginationDTO) {
        return advanceService.fetchDevicesWithPagination(paginationDTO, true);
    }

    @PostMapping("/all/list") //Checked
    public ResponseEntity<AdvanceDevicePagingResponseDTO> listOfAllDevicesWithPagination(@RequestBody PaginationDTO paginationDTO) {
        return advanceService.fetchAllDevicesWithPagination(paginationDTO, true);
    }

    @PostMapping("/system/info")  //Checked
    public ResponseEntity<Object> getSystemInfo(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemInfo(baseDTO.getDeviceId());
    }

    @PostMapping("/system/status") //Checked
    public ResponseEntity<Object> getSystemStatus(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemStatus(baseDTO.getDeviceId());
    }

    @PostMapping("/system/status/historicaldata") //Checked
    public ResponseEntity<Object> getSystemStatusWithFilter(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getSystemStatusWithFilter(deviceIfRequestDTO);
    }


    @PostMapping("/system/sfrestmem") //Checked
    public ResponseEntity<Object> getSystemFrestMem(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemFrestMem(baseDTO.getDeviceId());
    }

    @PostMapping("/system/mode") //Checked
    public ResponseEntity<Object> getSystemMode(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemMode(baseDTO.getDeviceId());
    }

    @PostMapping("/system/setsysmode") //POST SYSTEM SYSMODE
    public ResponseEntity<Object> addSystemSysmode(@RequestBody SystemModeDTO configDTO) {
        return advanceService.addSystemSysmode(configDTO);
    }

    @PostMapping("/system/slot") //Checked
    public ResponseEntity<Object> getSystemSlot(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemSlot(baseDTO.getDeviceId());
    }

    @PostMapping("/system/sfcfg") //Checked
    public ResponseEntity<Object> getSystemSfcfg(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemSfcfg(baseDTO.getDeviceId());
    }

    @PostMapping("/interface/config") //Checked          //INTERFACE MODULE
    public ResponseEntity<Object> getInterfaceConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfaceConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/interface/setconfig") //Checked       //INTERFACE MODULE PUT
    public ResponseEntity<Object> setInterfaceConfig(@RequestBody SetInterfaceConfigListDTO interfaceConfigListDTO) {
        return advanceService.setInterfaceConfig(interfaceConfigListDTO);
    }

    @PostMapping("/interfaces/updateconfig") //Checked
    public ResponseEntity<Object> updateInterfacesConfig(@RequestBody InterfaceConfigDTO deviceBaseDTO) {
        return advanceService.updateInterfacesConfig(deviceBaseDTO);
    }

    @PostMapping("/interface/setConfig") //Checked       //INTERFACE MODULE PUT
    public ResponseEntity<Object> setInterfaceConfigMode(@RequestBody InterfaceConfigDTO interfaceConfigListDTO) {
        return advanceService.setInterfaceConfigMode(interfaceConfigListDTO);
    }

    @PostMapping("/interface/stat") //Checked
    public ResponseEntity<Object> getInterfaceStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfaceStat(baseDTO.getDeviceId());
    }
    @PostMapping("/interface/historicaldata")
    public ResponseEntity<Object> getInterfaceStatistics(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
        return advanceResponseService.getInterfaceStatisticsWithFilter(deviceIfRequestDTO);
    }
    @PostMapping("/interface/clearAllStat") //Checked  //INTERFACE MODULE
    public ResponseEntity<Object> clearAllStat(@RequestBody AdvanceDeviceBaseDTO configListDTO) {
        return advanceService.clearAllStat(configListDTO);
    }
    @PostMapping("/interface/clearOneStat") //Checked  //INTERFACE MODULE
    public ResponseEntity<Object> clearOneStat(@RequestBody AdvanceDeviceBaseDTO configListDTO) {
        return advanceService.clearOneStat(configListDTO);
    }
    @PostMapping("/interface/status") //Checked
    public ResponseEntity<Object> getInterfaceStatus(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfaceStatus(baseDTO.getDeviceId());
    }

    @PostMapping("/interface/phystat") //Checked
    public ResponseEntity<Object> getInterfacePhyStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfacePhyStat(baseDTO.getDeviceId());
    }
/*
    @PostMapping("/interface/phy") //Checked
    public ResponseEntity<Object> getInterfacePhysicalInfo(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfacePhysicalInfo(baseDTO.getDeviceId());
    }
*/

    @PostMapping("/interface/intfconfig") //Checked          //INTERFACE MODULE
    public ResponseEntity<Object> getInterfaceintfConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfaceintfConfig(baseDTO.getDeviceId(), baseDTO.getId());
    }

    @PostMapping("/interface/setintfconfig") //Checked       //INTERFACE MODULE PUT
    public ResponseEntity<Object> setInterfaceIntfMode(@RequestBody InterfaceIntfConfigListDTO interfaceintfConfigListDTO) {
        return advanceService.setInterfaceIntfMode(interfaceintfConfigListDTO);
    }

    @PostMapping("/interface/intfinfo") //Checked          //INTERFACE MODULE
    public ResponseEntity<Object> getInterfaceintfInfo(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfaceintfInfo(baseDTO.getDeviceId());
    }

    @PostMapping("/interface/pcap_status") //Checked          //INTERFACE MODULE
    public ResponseEntity<Object> getInterfacePcapStatus(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfacePcapStatus(baseDTO.getDeviceId());
    }

    @PostMapping("/lldp/getconfig") //Checked
    public ResponseEntity<Object> getlldpconfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getlldpconfig(baseDTO.getDeviceId());
    }

    @PostMapping("/lldp/getstats")
    public ResponseEntity<Object> getLldpStats(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getLldpStats(baseDTO.getDeviceId());
    }

    @PostMapping("/netflow/config") //Checked              //Module netflow
    public ResponseEntity<Object> getNflowConfig(@RequestBody AdvanceDeviceBaseDTO deviceBaseDTO) {
        return advanceResponseService.getNetflowConfig(deviceBaseDTO.getDeviceId());
    }
    @PostMapping("/netflow/updateconfig") //Checked             //Module netflow patch
    public ResponseEntity<Object> updateNflowConfig(@RequestBody NetflowConfigDTO deviceBaseDTO) {
        return advanceService.updateNflowConfig(deviceBaseDTO);
    }

    @PostMapping("/netflow/updatestat") //Checked             //Module netflow patch
    public ResponseEntity<Object> updateNflowConfig(@RequestBody NetflowStatDTO deviceBaseDTO) {
        return advanceService.updateNflowStat(deviceBaseDTO);
    }

    @PostMapping("/netflow/clearallstat") //Checked  //INTERFACE MODULE
    public ResponseEntity<Object> clearAllnetflowStat(@RequestBody AdvanceDeviceBaseDTO configListDTO) {
        return advanceService.clearAllnetflowStat(configListDTO);
    }

    @PostMapping("/ipreass/clearstat") //Checked
    public ResponseEntity<Object> updateIpReassStat(@RequestBody IpReassStatDTO deviceBaseDTO) {
        return advanceService.updateIpReassStat(deviceBaseDTO);
    }

    @PostMapping("/acl/clearstat")
    public ResponseEntity<Object> clearAclStat(@RequestBody Map<String, Object> requestData) {
        return advanceService.clearAclStat(requestData);
    }

    @PostMapping("/elag/clearstat")
    public ResponseEntity<Object> clearElagStat(@RequestBody Map<String, Object> requestData) {
        return advanceService.clearElagStat(requestData);
    }


    @PostMapping("/netflow/stat") //Checked     //Module netflow
    public ResponseEntity<Object> getNflowStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getNetflowStat(baseDTO.getDeviceId());
    }
    @PostMapping("/netflow/clearstat") //Checked  //netflow MODULE
    public ResponseEntity<Object> clearNetflowStat(@RequestBody AdvanceDeviceBaseDTO configListDTO) {
        return advanceService.clearNetflowStat(configListDTO);
    }

    @PostMapping("/flowregex/updateconfig") //Checked             //Module netflow patch
    public ResponseEntity<Object> updateflowRegexConfig(@RequestBody FlowRegexConfigDTO deviceBaseDTO) {
        System.out.println("Converting DTO to Map:");
        return advanceService.updateflowRegexConfig(deviceBaseDTO);
    }


    @PostMapping("/flowregex/updatestat") //Checked             //Module netflow patch
    public ResponseEntity<Object> updateflowRegexStat(@RequestBody FlowRegexStatDTO deviceBaseDTO) {
        System.out.println("Converting DTO to Map:");
        return advanceService.updateflowRegexStat(deviceBaseDTO);
    }

    @PostMapping("/flowregex/clearallstat") //Checked  //INTERFACE MODULE
    public ResponseEntity<Object> clearAllStatFlowRegex(@RequestBody AdvanceDeviceBaseDTO configListDTO) {
        return advanceService.clearAllStatFlowRegex(configListDTO);
    }


    @PostMapping("/flow/updateconfig") //Checked
    public ResponseEntity<Object> updateFlowConfig(@RequestBody FlowConfigDTO deviceBaseDTO) {
        return advanceService.updateFlowConfig(deviceBaseDTO);
    }

    @PostMapping("/sflow/config") //Checked
    public ResponseEntity<Object> getSflowConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSflowConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/sflow/stat") //Checked
    public ResponseEntity<Object> getSflowStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSflowStat(baseDTO.getDeviceId());
    }



//    @PostMapping("/sflow/updateintfconfig/{dynamicPart}") // dynamicPart refers to "C1"
//    public ResponseEntity<Object> updateIntfSflowConfig(@PathVariable("dynamicPart") String dynamicPart,
//                                                        @RequestBody SflowConfigDTO deviceBaseDTO) {
//        System.out.println("Received dynamic path variable: " + dynamicPart);
//
//        // Pass the dynamic part (C1) to the service method if needed
//        return advanceService.updateIntfSflowConfig(deviceBaseDTO, dynamicPart);
//    }



    @PostMapping("/loginTest")
    public ResponseEntity<Object> getLogin(@RequestBody DeviceRequestDTO deviceRequestDTO) {
        return advanceService.getLogin(deviceRequestDTO.getDeviceId());
    }

    @PostMapping("/tcpreass/config") //Checked
    public ResponseEntity<Object> getTcpReassConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpReassConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpreass/stat") //Checked
    public ResponseEntity<Object> getTcpReassStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpReassStat(baseDTO.getDeviceId());
    }


    /* tcp encap*/

    @PostMapping("/tcpencap/configserver") //Checked            //Module TCP encap
    public ResponseEntity<Object> getTcpEncapConfigServers(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpEncapConfigServers(baseDTO.getDeviceId());
    }

    @DeleteMapping("/tcpencap/configserver") //TcpEncap Module Delete
    public ResponseEntity<BaseResponseDTO> deleteTcpEncapConfigServer(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteTcpEncapConfigServer(baseDTO);
    }

    @PostMapping("/tcpencap/configintf") //Checked          //Module TCP encap
    public ResponseEntity<Object> getTcpEncapConfigIntf(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpEncapConfigIntf(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpencap/setconfigintf")       //Module TCP encap PUT
    public ResponseEntity<Object> setTcpEncapConfigIntf(@RequestBody TcpEncapConfigIntfDTO configDTO) {
        return advanceService.setTcpEncapConfigIntf(configDTO);
    }

    @PostMapping("/tcpencap/setconfigserver") //tcp encap
    public ResponseEntity<Object> setTcpEncapConfigServers(@RequestBody TcpEncapConfigServerDTO configDTO) {
        return advanceService.setTcpEncapConfigServers(configDTO);
    }

    @PostMapping("/tcpencap/statserver") //Checked          //Module TCP encap
    public ResponseEntity<Object> getTcpEncapStatServer(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpEncapStatServer(baseDTO.getDeviceId());
    }

    @DeleteMapping("/tcpencap/statserver") //TcpEncap Module Delete
    public ResponseEntity<BaseResponseDTO> deleteTcpEncapStatServer(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteTcpEncapStatServer(baseDTO);
    }

    @PostMapping("/tcpencap/statintf") //Checked            //Module TCP encap
    public ResponseEntity<Object> getTcpEncapStatIntf(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpEncapStatIntf(baseDTO.getDeviceId());
    }

    @DeleteMapping("/tcpencap/statintf") //TcpEncap Module Delete
    public ResponseEntity<BaseResponseDTO> deleteTcpEncapStatIntf(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteTcpEncapStatIntf(baseDTO);
    }

    @PostMapping("/tcpencap/common") //Checked              //Module TCP encap
    public ResponseEntity<Object> getTcpEncapCommon(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpEncapCommon(baseDTO.getDeviceId());
    }

    /* flow */

    @PostMapping("/flow/config") //Checked
    public ResponseEntity<Object> getFlowConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getFlowConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/gtpv2/config") //Checked
    public ResponseEntity<Object> getGtpvConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getGtpvConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/gtpv2/stat") //Checkede
    public ResponseEntity<Object> getGtpvStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getGtpvStat(baseDTO.getDeviceId());
    }

    @PostMapping("/elag/config")//ELAG Module   //Checked
    public ResponseEntity<Object> getElagConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getElagConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/elag/confignew")//ELAG Module
    public ResponseEntity<Object> addElagConfig(@RequestBody ElagConfigDTO baseDTO) {
        return advanceService.addElagConfig(baseDTO);
    }

    @DeleteMapping("/elag") //Elag Module Delete
    public ResponseEntity<BaseResponseDTO> deleteElagConfig(@RequestBody AdvanceDeviceBaseDTO elagDTO) {
        return advanceService.deleteElagConfig(elagDTO);
    }

    @PostMapping("/elag/stat")                //Checked
    public ResponseEntity<Object> getElagStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getElagStat(baseDTO.getDeviceId());
    }

    @PostMapping("/elag/updatestat") //Checked             //Module http patch
    public ResponseEntity<Object> updateElagStat(@RequestBody ElagStatDTO deviceBaseDTO) {
        return advanceService.updateElagStat(deviceBaseDTO);
    }

    @PostMapping("/dns/configage") //Checked
    public ResponseEntity<Object> getDnsConfigAge(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getDnsConfigAge(baseDTO.getDeviceId());
    }

    @PostMapping("/dns/configdomain") //Checked
    public ResponseEntity<Object> getDnsConfigDomain(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getDnsConfigDomain(baseDTO.getDeviceId());
    }

    @PostMapping("/dns/sync") //Checked
    public ResponseEntity<Object> getDnsSync(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getDnsSync(baseDTO.getDeviceId());
    }

    @PostMapping("/flowregex/config") //Checked
        public ResponseEntity<Object> getFlowRegexConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getFlowRegexConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/flowregex/stat") //Checked
    public ResponseEntity<Object> getFlowRegexStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getFlowRegexStat(baseDTO.getDeviceId());
    }

    @PostMapping("/http/config") //Checked
    public ResponseEntity<Object> getHttpConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getHttpConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/http/stat") //Checked
    public ResponseEntity<Object> getHttpStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getHttpStat(baseDTO.getDeviceId());
    }

    @PostMapping("/hwdpdk/stat") //Checked
    public ResponseEntity<Object> getHwdpdkStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getHwdpdkStat(baseDTO.getDeviceId());
    }

    @PostMapping("/sip/config") //Checked
    public ResponseEntity<Object> getSipConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSipConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/sip/stat") //Checked
    public ResponseEntity<Object> getSipStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSipStat(baseDTO.getDeviceId());
    }

    @PostMapping("/license") //Checked
    public ResponseEntity<Object> getAllLicense(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAllLicense(baseDTO.getDeviceId());
    }


    @PostMapping("/license_raw_txt") //Checked
    public ResponseEntity<Object> getAllLicenseRawTxt(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAllLicenseRawTxt(baseDTO.getDeviceId());
    }

    @PostMapping("/license/addconfig") //Checked
    public ResponseEntity<Object> setLicenseConfig(@RequestBody LicenseAllDTO licenseConfigDTO) {
        return advanceService.setLicenseConfig(licenseConfigDTO);
    }

    @PostMapping("/actions/config") //Checked
    public ResponseEntity<Object> getActionConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getActionConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/actions/id") //Checked
    public ResponseEntity<Object> getActionById(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getActionById(baseDTO.getDeviceId(),baseDTO.getId());
    }

    @PostMapping("/actions/list") //Checked
    public ResponseEntity<Object> getActionList(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getActionList(baseDTO.getDeviceId());
    }

    @PostMapping("/actions") //Checked             //Module netflow patch
    public ResponseEntity<Object> updateActionsConfig(@RequestBody ActionsConfigDTO deviceBaseDTO) {
        return advanceService.updateActionsConfig(deviceBaseDTO);
    }

    @PostMapping("/actions/addconfig") //Checked
    public ResponseEntity<Object> setActionsConfig(@RequestBody ActionsConfigDTO actionsConfigDTO) {
        return advanceService.setActionsConfig(actionsConfigDTO);
    }
    @DeleteMapping("/actions/deleteconfig") //Checked
    public ResponseEntity<Object> deleteActionsConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteActionsConfig(baseDTO);
    }

    @PostMapping("/tcpip/config") //Checked
    public ResponseEntity<Object> getTcpIpConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpIpConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpip/common") //Checked
    public ResponseEntity<Object> getTcpIpCommon(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpIpCommon(baseDTO.getDeviceId());
    }

    @PostMapping("/tcpip/globalcfg") //Checked
    public ResponseEntity<Object> getTcpIpGlobalCfg(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getTcpIpGlobalCfg(baseDTO.getDeviceId());
    }

    @PostMapping("/ipreass/stat") //Checked
    public ResponseEntity<Object> getIpReassStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getIpReassStat(baseDTO.getDeviceId());
    }


    @PostMapping("/ruletoaction/config") //Checked
    public ResponseEntity<Object> getRuleToActionConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getRuleToActionConfig(baseDTO.getDeviceId());

    }

    @PostMapping("/debug/mem_check") //Checked
    public ResponseEntity<Object> getSystemDebug(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemDebug(baseDTO.getDeviceId());
    }

    @PostMapping("/gre/config") //Checked
    public ResponseEntity<Object> getGreConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getGreConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/acl/confignew")//ACL MODULES  POST
    public ResponseEntity<Object> addAclConfig(@RequestBody AclConfigDTO configDTO) {
        return advanceService.addAclConfig(configDTO);
    }

    @PostMapping("/acl/setconfigrulemap") //Checked
    public ResponseEntity<Object> setAclConfigRuleMap(@RequestBody AclConfigRuleMapDTO configDTO) {
        return advanceService.setAclConfigRuleMap(configDTO);
    }

    @PostMapping("/acl/getconfigrulemap") //Checked
    public ResponseEntity<Object> getAclConfigRuleMap(@RequestBody AclConfigRuleMapDTO baseDTO) {
        return advanceResponseService.getAclConfigRuleMap(baseDTO.getDeviceId());
    }

    @PostMapping("/acl/config") //ACL MODULE GET
    public ResponseEntity<Object> getAclConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAclConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/acl/groupId") //IF NEED USE IT GET BY GROUP ID OR INDEX NEED TO PROCESS THE METHOD
    public ResponseEntity<Object> getAclConfigByGroupId(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAclConfigByGroupId(baseDTO.getDeviceId(),baseDTO.getId());
    }

    @PostMapping("/acl/groupId/ruleId")
    public ResponseEntity<Object> getAclConfigByGroupRuleId(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAclConfigByGroupRuleId(baseDTO.getDeviceId(),baseDTO.getGroup(), baseDTO.getId());
    }

    @PostMapping("/acl/groupId/ruleList")
    public ResponseEntity<Object> getAclConfigByGroupRuleList(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAclConfigByGroupRuleList(baseDTO.getDeviceId(),baseDTO.getGroup());
    }

    @PostMapping("/acl/statGroupId")
    public ResponseEntity<Object> getAclStatByGroupId(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAclStatByGroupId(baseDTO.getDeviceId(),baseDTO.getGroup());
    }

    @PostMapping("/acl/priority/groupId")
    public ResponseEntity<Object> getAclConfigRuleMapByGroupId(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getAclConfigRuleMapByGroupId(baseDTO.getDeviceId(),baseDTO.getGroup());
    }

    @DeleteMapping("/acl/config") //TcpEncap Module Delete
    public ResponseEntity<BaseResponseDTO> deleteAclConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteAclConfig(baseDTO);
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

    @PostMapping("/ingress_group/config") //Checked
    public ResponseEntity<Object> getIngressGroup(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getIngressGroup(baseDTO.getDeviceId());
    }

    @PostMapping("/ingress_group/id") //Checked
    public ResponseEntity<Object> getIngressGroupById(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getIngressGroupById(baseDTO.getDeviceId(),baseDTO.getId());
    }

    @DeleteMapping("/ingress_group/id") //Checked
    public ResponseEntity<Object> deleteIngressGroupById(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteIngressGroupById(baseDTO.getDeviceId(),baseDTO.getId());
    }


      @PostMapping("/ingress_group/updateconfig") //Checked
    public ResponseEntity<Object> updateIngressConfig(@RequestBody IngressConfigDTO deviceBaseDTO) {
        return advanceService.updateIngressConfig(deviceBaseDTO);
    }

    @PostMapping("/ingress_group/updatestat") //Checked
    public ResponseEntity<Object> updateHttpConfig(@RequestBody IngressStatDTO deviceBaseDTO) {
        return advanceService.updateIngressStat(deviceBaseDTO);
    }

    @PostMapping("/ingress_group/clearStat") //Checked
    public ResponseEntity<Object> clearStat(@RequestBody AdvanceDeviceBaseDTO advanceDeviceBaseDTO) {
        return advanceService.clearIngressStat(advanceDeviceBaseDTO);
    }

//    @PostMapping("/ingress_group/stat")
//    public ResponseEntity<Object> getIngressGroupStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
//        return advanceResponseService.getIngressGroupStat(deviceIfRequestDTO.getDeviceId());
//    }


    @PostMapping("/dns/setconfigage") //Checked
    public ResponseEntity<Object> setVideoIpManage(@RequestBody DnsConfigAgeDTO configDTO) {
        return advanceService.setVideoIpManage(configDTO);
    }


    @PostMapping("/ingress_group/status") //Checked
    public ResponseEntity<Object> getIngressGroupStatus(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getIngressGroupStatus(baseDTO.getDeviceId());
    }

    @PostMapping("/setingress_group/config") //Checked
    public ResponseEntity<Object> setIngressGroup(@RequestBody IngressConfigDTO configDTO) {
        return advanceService.setIngressGroup(configDTO);
    }

    @PostMapping("/tcpipstack/setconfig") //Checked
    public ResponseEntity<Object> setTcpIpStackConfig(@RequestBody TcpIpConfigDTO configDTO) {
        return advanceService.setTcpIpStackConfig(configDTO);
    }

    @PostMapping("/tcpipstack/setglobalcfg") //Checked
    public ResponseEntity<Object> setTcpIpStackGlobal(@RequestBody TcpIpGlobalCfgDTO configDTO) {
        return advanceService.setTcpIpStackGlobal(configDTO);
    }

    @PostMapping("/flowregex/setconfig") //Checked
    public ResponseEntity<Object> setFlowRegexConfig(@RequestBody FlowRegexConfigDTO configDTO) {
        return advanceService.setFlowRegexConfig(configDTO);
    }

    @PostMapping("/gtpv2/setconfig") //Checked
    public ResponseEntity<Object> setGtpv2Config(@RequestBody Gtpv2ConfigDTO configDTO) {
        return advanceService.setGtpv2Config(configDTO);
    }

    @PostMapping("/sfrsyslog/setconfig") //Checked
    public ResponseEntity<Object> setSfrsyslogConfig(@RequestBody SfrsyslogConfigDTO configDTO) {
        return advanceService.setSfrsyslogConfig(configDTO);
    }

    @PostMapping("/sip/setconfig") //Checked
    public ResponseEntity<Object> setSipConfig(@RequestBody SipConfigDTO configDTO) {
        return advanceService.setSipConfig(configDTO);
    }

    @PostMapping("/gre/setconfig") //Checked
    public ResponseEntity<Object> setGreConfig(@RequestBody GreConfigDTO configDTO) {
        return advanceService.setGreConfig(configDTO);
    }


    //UN CHECKED GET CODES.............................................
    @PostMapping("/system/config/status")
    public ResponseEntity<Object> getSystemCfgSts(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemCfgSts(baseDTO.getDeviceId());
    }

    @PostMapping("/system/sync_drop")
    public ResponseEntity<Object> getSystemSyncdrop(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemSyncdrop(baseDTO.getDeviceId());
    }

    @PostMapping("/system/setsync_drop") //Checked             //Module netflow patch
    public ResponseEntity<Object> setSystemSyncdrop(@RequestBody SystemSyncDropDTO deviceBaseDTO) {
        return advanceService.setSystemSyncdrop(deviceBaseDTO);
    }

    @PostMapping("/system/clearallconfig") //Checked  //INTERFACE MODULE
    public ResponseEntity<Object> clearAllConfig(@RequestBody AdvanceDeviceBaseDTO configListDTO) {
        return advanceService.clearAllConfig(configListDTO);
    }

    @GetMapping("/alarms")
    public ResponseEntity<List<AlarmResponseDTO>> getAlarms() {
        return advanceService.getAlarms();
    }

    @PostMapping("/setnetflow/config")
    public ResponseEntity<Object> setNetflowConfig(@RequestBody NetflowConfigDTO netflowConfigDTO) {
        return advanceService.setNetflowConfig(netflowConfigDTO);
    }

    @PostMapping("/setsflow/config")
    public ResponseEntity<Object> setSflowConfig(@RequestBody SflowConfigDTO configureSflowConfigDTO) {
        return advanceService.setSflowConfig(configureSflowConfigDTO);
    }

    @PostMapping("/setsflow/configInterface")
    public ResponseEntity<Object> setSflowConfigInterface(@RequestBody SflowConfigInterfaceDTO sflowConfigDTO) {
        return advanceService.setSflowConfigInterface(sflowConfigDTO);
    }

//    @PostMapping("/setsflow/statInterface")
//    //THIS is NOT WORKING from POSTMAN... if its not worked remove the complete method.
//    public ResponseEntity<Object> setSflowStatInterface(@RequestBody ConfigSflowStatInterface sflowStatDTO) {
//        return advanceService.setSflowStatInterface(sflowStatDTO);
//    }

    @PostMapping("/setsflow/statInterface")
    //THIS is NOT WORKING from POSTMAN... if its not worked remove the complete method.
    public ResponseEntity<Object> setSflowStatInterface(@RequestBody ConfigSflowStatInterface sflowStatDTO) {
        return advanceService.setSflowStatInterface(sflowStatDTO);
    }

//    @PostMapping("/rule2action/config")
//    public ResponseEntity<Object> getRuleToActionConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
//        return advanceResponseService.getRuleToActionConfig(baseDTO.getDeviceId());
//    }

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


//    @PostMapping("/system/debug")//no data
//    public ResponseEntity<Object> getSystemDebug(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
//        return advanceResponseService.getSystemDebug(baseDTO.getDeviceId());
//    }






//    @PostMapping("/acl/stat")
//    public ResponseEntity<Object> getAclStat(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
//        return advanceResponseService.getAclStat(deviceIfRequestDTO.getDeviceId());
//    }

//    @PostMapping("/acl/common")
//    public ResponseEntity<Object> getAclCommon(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
//        return advanceResponseService.getAclCommon(deviceIfRequestDTO.getDeviceId());
//    }


//    @PostMapping("/acl/runtime")
//    public ResponseEntity<Object> getAclRuntime(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
//        return advanceResponseService.getAclRuntime(deviceIfRequestDTO.getDeviceId());
//    }
//
//    @PostMapping("/acl/sync")
//    public ResponseEntity<Object> getAclSync(@RequestBody DeviceIfRequestDTO deviceIfRequestDTO) {
//        return advanceResponseService.getAclSync(deviceIfRequestDTO.getDeviceId());
//    }



    @PostMapping("/ingress_group/stat")
    public ResponseEntity<Object> getIngressGroupStat(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getIngressGroupStat(baseDTO.getDeviceId());
    }


    @PostMapping("/sf_tm/common")
    public ResponseEntity<Object> getSftmCommon(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSftmCommon(baseDTO.getDeviceId());
    }

    @PostMapping("/sfrsyslog/config")
    public ResponseEntity<Object> getSfrSyslogConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSfrSyslogConfig(baseDTO.getDeviceId());
    }






//    @PostMapping("/tcpipstack/setglobalcfg")
//    public ResponseEntity<Object> setTcpIpStackGlobal(@RequestBody TcpIpGlobalCfgDTO configDTO) {
//        return advanceService.setTcpIpStackGlobal(configDTO);
//    }
//
//    @PostMapping("/flowregex/setconfig")
//    public ResponseEntity<Object> setFlowRegexConfig(@RequestBody FlowRegexConfigDTO configDTO) {
//        return advanceService.setFlowRegexConfig(configDTO);
//    }
//
//    @PostMapping("/gtpv2/setconfig")
//    public ResponseEntity<Object> setGtpv2Config(@RequestBody Gtpv2ConfigDTO configDTO) {
//        return advanceService.setGtpv2Config(configDTO);
//    }

//    @PostMapping("/sfrsyslog/setconfig")
//    public ResponseEntity<Object> setSfrsyslogConfig(@RequestBody SfrsyslogConfigDTO configDTO) {
//        return advanceService.setSfrsyslogConfig(configDTO);
//    }
//
//    @PostMapping("/sip/setconfig")
//    public ResponseEntity<Object> setSipConfig(@RequestBody SipConfigDTO configDTO) {
//        return advanceService.setSipConfig(configDTO);
//    }


//    @PostMapping("/elag/setconfig")
//    public ResponseEntity<Object> setElagConfig(@RequestBody ElagConfigListDTO configDTO) {
//        return advanceService.setElagConfig(configDTO);
//    }

    @PostMapping("/interface/setingress")
    public ResponseEntity<Object> setInterfaceIngressConfig(@RequestBody InterfaceIngressConfigDTO interfaceDTO) {
        return advanceService.setInterfaceIngressConfig(interfaceDTO);
    }

    //UN CHECKED SET CODES.............................................
    @PostMapping("/tcpencap/setstatservers")
    public ResponseEntity<Object> setTcpEncapStatServers(@RequestBody TcpEncapStatServersListDTO configDTO) {
        return advanceService.setTcpEncapStatServers(configDTO);
    }

    @PostMapping("/tcpencap/setstatintf")
    public ResponseEntity<Object> setTcpEncapStatIntf(@RequestBody TcpEncapStatIntfListDTO configDTO) {
        return advanceService.setTcpEncapStatIntf(configDTO);
    }

    @PostMapping("/dns/setsync")
    public ResponseEntity<Object> setDnsSync(@RequestBody DnsSyncDTO configDTO) {
        return advanceService.setDnsSync(configDTO);
    }

    @PostMapping("/http/updateconfig") //Checked             //Module http patch
    public ResponseEntity<Object> updateHttpConfig(@RequestBody HttpConfigDTO deviceBaseDTO) {
        return advanceService.updateHttpConfig(deviceBaseDTO);
    }

    @PostMapping("/http/clearstat") //Checked             //Module http patch
    public ResponseEntity<Object> updateHttpStat(@RequestBody HttpStatDTO deviceBaseDTO) {
        return advanceService.clearHttpStat(deviceBaseDTO);
    }

    @PostMapping("/http/clearAllStat") //Checked  //INTERFACE MODULE
    public ResponseEntity<Object> clearAllStatHttp(@RequestBody AdvanceDeviceBaseDTO configListDTO) {
        return advanceService.clearAllStatHttp(configListDTO);
    }

    @PostMapping("/gtpv2/updateconfig") //Checked             //Module http patch
    public ResponseEntity<Object> updateGtpv2Config(@RequestBody Gtpv2ConfigDTO deviceBaseDTO) {
        return advanceService.updateGtpv2Config(deviceBaseDTO);
    }

    @PostMapping("/gtpv2/clearstat") //Checked             //Module http patch
    public ResponseEntity<Object> clearGtpv2Stat(@RequestBody Gtpv2StatDTO deviceBaseDTO) {
        return advanceService.clearGtpv2Stat(deviceBaseDTO);
    }

    @PostMapping("/sip/updateconfig") //Checked             //Module http patch
    public ResponseEntity<Object> updateSipConfig(@RequestBody SipConfigDTO deviceBaseDTO) {
        return advanceService.updateSipConfig(deviceBaseDTO);
    }

    @PostMapping("/gre/updateconfig") //Checked             //Module http patch
    public ResponseEntity<Object> updateGreConfig(@RequestBody GreConfigDTO deviceBaseDTO) {
        return advanceService.updateGreConfig(deviceBaseDTO);
    }

    @PostMapping("/tcpreass/updateconfig") //Checked
    public ResponseEntity<Object> updateTcpReassConfig(@RequestBody TcpReassConfigDTO deviceBaseDTO) {
        return advanceService.updateTcpReassConfig(deviceBaseDTO);
    }

    @PostMapping("/tcpreass/clearstat") //Checked
    public ResponseEntity<Object> clearTcpReassStat(@RequestBody TcpReassStatDTO deviceBaseDTO) {
        return advanceService.clearTcpReassStat(deviceBaseDTO);
    }

    @PostMapping("/system/updateslot") //Checked             //Module http patch
    public ResponseEntity<Object> updateSystemSlot(@RequestBody SystemSlotDTO deviceBaseDTO) {
        return advanceService.updateSystemSlot(deviceBaseDTO);
    }

    @PostMapping("/sflow/updateconfig") //Checked             //Module netflow patch
    public ResponseEntity<Object> updateSflowConfig(@RequestBody SflowConfigDTO deviceBaseDTO) {
        return advanceService.updateSflowConfig(deviceBaseDTO);
    }


    @PostMapping("/sflow/updatestat") //Checked             //Module netflow patch
    public ResponseEntity<Object> updateSflowStat(@RequestBody SflowStatDTO deviceBaseDTO) {
        return advanceService.updateSflowStat(deviceBaseDTO);
    }

    @PostMapping("/elag/updateconfig") //Checked             //Module netflow patch
    public ResponseEntity<Object> updateElagConfig(@RequestBody ElagConfigDTO deviceBaseDTO) {
        return advanceService.updateElagConfig(deviceBaseDTO);
    }

    @PostMapping("/snmp/trapsconfignew")//snmp post traps
    public ResponseEntity<Object> addSnmpTraps(@RequestBody SnmpTrapsDTO baseDTO) {
        return advanceService.addSnmpTraps(baseDTO);
    }

    @DeleteMapping("/snmp/onetraps")
    public ResponseEntity<BaseResponseDTO> deleteSnmpTrapsOne(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteSnmpTrapsOne(baseDTO);
    }

    @DeleteMapping("/snmp/traps")
    public ResponseEntity<BaseResponseDTO> deleteSnmpTraps(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteSnmpTraps(baseDTO);
    }

    @PostMapping("/snmp/informsconfignew")//snmp post traps
    public ResponseEntity<Object> addSnmpInforms(@RequestBody SnmpInformDTO baseDTO) {
        return advanceService.addSnmpInforms(baseDTO);
    }

    @DeleteMapping("/snmp/oneinforms")
    public ResponseEntity<BaseResponseDTO> deleteSnmpInformsOne(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteSnmpInformsOne(baseDTO);
    }

    @DeleteMapping("/snmp/informs")
    public ResponseEntity<BaseResponseDTO> deleteSnmpInforms(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteSnmpInforms(baseDTO);
    }

    @PostMapping("/snmp/communityconfignew")//snmp post traps
    public ResponseEntity<Object> addSnmpCommunity(@RequestBody SnmpCommunityDTO baseDTO) {
        return advanceService.addSnmpCommunity(baseDTO);
    }

    @DeleteMapping("/snmp/onecommunity")
    public ResponseEntity<BaseResponseDTO> deleteSnmpCommunityOne(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteSnmpCommunityOne(baseDTO);
    }

    @DeleteMapping("/snmp/community")
    public ResponseEntity<BaseResponseDTO> deleteSnmpCommunity(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteSnmpCommunity(baseDTO);
    }

    @PostMapping("/snmp/usmuserconfignew")//snmp post traps
    public ResponseEntity<Object> addSnmpUser(@RequestBody SnmpUsmUserDTO baseDTO) {
        return advanceService.addSnmpUser(baseDTO);
    }

    @DeleteMapping("/snmp/oneusmuser")
    public ResponseEntity<BaseResponseDTO> deleteSnmpUserOne(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteSnmpUserOne(baseDTO);
    }

    @DeleteMapping("/snmp/usmuser")
    public ResponseEntity<BaseResponseDTO> deleteSnmpUser(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteSnmpUser(baseDTO);
    }

    @PostMapping("/snmp/updateconfig")
    public ResponseEntity<Object> updateSnmpConfig(@RequestBody SnmpConfigDTO deviceBaseDTO) {
        return advanceService.updateSnmpConfig(deviceBaseDTO);
    }

    @PostMapping("/system/fusionnos")  //Checked
    public ResponseEntity<Object> getSystemFusionNos(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getSystemFusionnos(baseDTO.getDeviceId());
    }

    @DeleteMapping("/interfaces/phyconfig")
    public ResponseEntity<BaseResponseDTO> deleteInterfacePhyConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceService.deleteInterfacePhyConfig(baseDTO);
    }


    @PostMapping("/interfaces/setphyconfig")
    public ResponseEntity<Object> setInterfacePhyConfig(@RequestBody InterfacePhyConfigDTO configDTO) {
        return advanceService.setInterfacePhyConfig(configDTO);
    }

    @PostMapping("/interfaces/phyconfig")
    public ResponseEntity<Object> getInterfacePhyConfig(@RequestBody AdvanceDeviceBaseDTO baseDTO) {
        return advanceResponseService.getInterfacePhyConfig(baseDTO.getDeviceId());
    }

    @PostMapping("/updateconfig")    // Trigger to update device config
    public ResponseEntity<String> updateDeviceConfig() {
        return advanceResponseService.UpdateDeviceConfigurations();
    }

    @GetMapping ("/get/search")    // searching APB feature
    public ResponseEntity<Object> getSearch() {
        return advanceResponseService.getSearch();
    }

    @GetMapping ("/aclstat/action")    // specific acl stats for an action
    public ResponseEntity<Object> getAclStatByAction(@RequestParam String deviceId, @RequestParam String groupId, @RequestParam String actionId) {
        return advanceResponseService.getAclStatByAction(deviceId, groupId, actionId);
    }
}
