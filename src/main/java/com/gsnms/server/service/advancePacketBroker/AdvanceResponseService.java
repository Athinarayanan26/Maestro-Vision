package com.gsnms.server.service.advancePacketBroker;

import com.gsnms.server.dto.DeviceIfRequestDTO;
import org.springframework.http.ResponseEntity;

public interface AdvanceResponseService {
    ResponseEntity<Object> getNetflowConfig(String deviceId);

    ResponseEntity<Object> getNetflowStat(String deviceId);

    ResponseEntity<Object> getSflowConfig(String deviceId);

    ResponseEntity<Object> getSflowStat(String deviceId);

    ResponseEntity<Object> getSystemInfo(String deviceId);

    ResponseEntity<Object> getSystemFusionnos(String deviceId);

    ResponseEntity<Object> getSystemStatus(String deviceId);

    ResponseEntity<Object> getInterfaceConfig(String deviceId);

    ResponseEntity<Object> getInterfaceStat(String deviceId);

    ResponseEntity<Object> getInterfaceStatisticsWithFilter(DeviceIfRequestDTO deviceIfRequestDTO);

    ResponseEntity<Object> getInterfaceStatus(String deviceId);

    // ResponseEntity<Object> getInterfacePhysicalInfo(String deviceId);

    ResponseEntity<Object> getSystemFrestMem(String deviceId);

    ResponseEntity<Object> getSystemMode(String deviceId);

    ResponseEntity<Object> getSystemSlot(String deviceId);

    ResponseEntity<Object> getSystemSfcfg(String deviceId);

    ResponseEntity<Object> getSystemCfgSts(String deviceId);

    ResponseEntity<Object> getTcpReassConfig(String deviceId);

    ResponseEntity<Object> getTcpReassStat(String deviceId);

    ResponseEntity<Object> getFlowConfig(String deviceId);

    ResponseEntity<Object> getTcpIpConfig(String deviceId);

    ResponseEntity<Object> getTcpIpCommon(String deviceId);

    ResponseEntity<Object> getTcpIpGlobalCfg(String deviceId);

    ResponseEntity<Object> getGtpvConfig(String deviceId);

    ResponseEntity<Object> getGtpvStat(String deviceId);

    ResponseEntity<Object> getElagConfig(String deviceId);

    ResponseEntity<Object> getElagStat(String deviceId);

    ResponseEntity<Object> getFlowRegexConfig(String deviceId);

    ResponseEntity<Object> getFlowRegexStat(String deviceId);

    ResponseEntity<Object> getHttpConfig(String deviceId);

    ResponseEntity<Object> getHttpStat(String deviceId);

    ResponseEntity<Object> getHwdpdkStat(String deviceId);

    ResponseEntity<Object> getSystemDebug(String deviceId);

    ResponseEntity<Object> getSipConfig(String deviceId);

    ResponseEntity<Object> getSipStat(String deviceId);

    ResponseEntity<Object> getIpReassStat(String deviceId);

    ResponseEntity<Object>  getGreConfig(String deviceId);

    ResponseEntity<Object> getAllLicense(String deviceId);

    ResponseEntity<Object> getAclConfig(String deviceId);

    ResponseEntity<Object> getAclStat(String deviceId);

    ResponseEntity<Object> getAclCommon(String deviceId);

    ResponseEntity<Object> getAclRuntime(String deviceId);

    ResponseEntity<Object> getAclSync(String deviceId);

    ResponseEntity<Object> getSnmpConfig(String deviceId);

    ResponseEntity<Object> getSnmpCommunity(String deviceId);

    ResponseEntity<Object> getSnmpInform(String deviceId);

    ResponseEntity<Object> getSnmpTrap(String deviceId);

    ResponseEntity<Object> getSnmpUsm(String deviceId);

    ResponseEntity<Object> getTcpEncapConfigServers(String deviceId);

    ResponseEntity<Object> getTcpEncapConfigIntf(String deviceId);

    ResponseEntity<Object> getTcpEncapStatIntf(String deviceId);

    ResponseEntity<Object> getTcpEncapStatServer(String deviceId);

    ResponseEntity<Object> getTcpEncapCommon(String deviceId);

    ResponseEntity<Object> getDnsConfigAge(String deviceId);

    ResponseEntity<Object> getDnsConfigDomain(String deviceId);

    ResponseEntity<Object> getDnsSync(String deviceId);

    ResponseEntity<Object> getActionConfig(String deviceId);

    ResponseEntity<Object> getRuleToActionConfig(String deviceId);

    ResponseEntity<Object> getIngressGroup(String deviceId);

    ResponseEntity<Object> getIngressGroupStat(String deviceId);

    ResponseEntity<Object> getIngressGroupStatus(String deviceId);

    ResponseEntity<Object> getSftmCommon(String deviceId);

    ResponseEntity<Object> getSfrSyslogConfig(String deviceId);

    ResponseEntity<Object> getAclConfigRuleMap(String deviceId);

    ResponseEntity<Object> getAllLicenseRawTxt(String deviceId);

    ResponseEntity<Object> getSystemStatusWithFilter(DeviceIfRequestDTO deviceIfRequestDTO);

    ResponseEntity<Object> getInterfaceintfConfig(String deviceId, String id);

    ResponseEntity<Object> getInterfaceintfInfo(String deviceId);

    ResponseEntity<Object> getInterfacePhyStat(String deviceId);

    ResponseEntity<Object> getInterfacePhyConfig(String deviceId);

    ResponseEntity<Object> getInterfacePcapStatus(String deviceId);

    ResponseEntity<Object> getlldpconfig(String deviceId);

    ResponseEntity<Object> getLldpStats(String deviceId);

    ResponseEntity<Object> getSystemSyncdrop(String deviceId);

    ResponseEntity<Object> getIngressGroupById(String deviceId, String id);

    ResponseEntity<Object> getActionById(String deviceId, String id);

    ResponseEntity<Object> getAclConfigByGroupId(String deviceId, String id);

    ResponseEntity<Object> getAclConfigByGroupRuleId(String deviceId, String groupId, String id);

    ResponseEntity<Object> getAclConfigByGroupRuleList(String deviceId, String groupId);

    ResponseEntity<Object> getAclStatByGroupId(String deviceId, String groupId);

    ResponseEntity<Object> getActionList(String deviceId);

    ResponseEntity<Object> getAclConfigRuleMapByGroupId(String deviceId, String id);

    ResponseEntity<String> UpdateDeviceConfigurations();

    ResponseEntity<Object> getSearch();

    ResponseEntity<Object> getAclStatByAction(String deviceId, String groupId, String actionId);
}
