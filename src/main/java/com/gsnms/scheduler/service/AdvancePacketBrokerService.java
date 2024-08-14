package com.gsnms.scheduler.service;

import com.gsnms.scheduler.entity.advancePacketBroker.*;
import com.gsnms.scheduler.repository.*;
import com.gsnms.scheduler.repository.advancePacketBroker.*;
import com.gsnms.scheduler.service.connection.DeviceGetCallConnection;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;


@Service
public class AdvancePacketBrokerService {

    private static final Logger LOGGER = LoggerFactory.getLogger(AdvancePacketBrokerService.class);
    @Autowired
    private RestTemplate restTemplate;
    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    @Autowired
    private DeviceGetCallConnection deviceGetCall;

    @Autowired
    private NetFlowRepository netFlowRepository;

    @Autowired
    private SFlowRepository sFlowRepository;

    @Autowired
    private FlowRegexRepository flowRegexRepository;

    @Autowired
    private TcpReassRepository tcpReassRepository;

    @Autowired
    private ElagRepository elagRepository;

    @Autowired
    private HttpRepository httpRepository;

    @Autowired
    private Gtpv2Repository gtpv2Repository;

    @Autowired
    private SipRepository sipRepository;

    @Autowired
    private IpReassRepository ipReassRepository;

    @Autowired
    private TcpipStackRepository tcpipStackRepository;

    @Autowired
    private SysDebugRepository sysDebugRepository;

    @Autowired
    private GreRepository greRepository;

    @Autowired
    private LicenseRepository licenseRepository;

    @Autowired
    private IngressGroupRepository ingressGroupRepository;

    @Autowired
    private SystemRepository systemRepository;

    @Autowired
    private InterfaceRepository interfaceRepository;

    @Autowired
    private AclRepository aclRepository;

    @Autowired
    private SnmpRepository snmpRepository;

    @Async
    public void updateDeviceStatistic(String deviceId) {
        try {
            deviceGetCall.getUserLogin(deviceId);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateNetflow(String deviceId) {
        try {
            Optional<NetflowEntity> existingNetflowOpt = netFlowRepository.findByDeviceId(deviceId);
            NetflowEntity netflow;
            if (existingNetflowOpt.isPresent()) {
                netflow = existingNetflowOpt.get();
            } else {
                netflow = new NetflowEntity();
                netflow.setDeviceId(deviceId);
            }

            //Netflow
            JSONObject netflowConfigNode = deviceGetCall.invokeREST(deviceId, "netflow/config");
            netflow.setConfig(netflowConfigNode.toMap());
            JSONObject netflowStatNode = deviceGetCall.invokeREST(deviceId, "netflow/stat");
            netflow.setStat(netflowStatNode.toMap());
            netFlowRepository.save(netflow);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateFlowRegex(String deviceId) {
        //FlowRegex
        try {
            Optional<FlowRegexEntity> existingFlowRegexOpt = flowRegexRepository.findByDeviceId(deviceId);
            FlowRegexEntity flowRegex;
            if (existingFlowRegexOpt.isPresent()) {
                flowRegex = existingFlowRegexOpt.get();
            } else {
                flowRegex = new FlowRegexEntity();
                flowRegex.setDeviceId(deviceId);
            }

            JSONObject flowRegexConfigNode = deviceGetCall.invokeREST(deviceId, "flow_regex/config");
            flowRegex.setConfig(flowRegexConfigNode.toMap());
            JSONObject flowRegexStatNode = deviceGetCall.invokeREST(deviceId, "flow_regex/stat");
            flowRegex.setStat(flowRegexStatNode.toMap());
            flowRegexRepository.save(flowRegex);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateTcpReass(String deviceId) {
        //tcpReass
        try {
            Optional<TcpReassEntity> existingTcpReassOpt = tcpReassRepository.findByDeviceId(deviceId);
            TcpReassEntity tcpReass;
            if (existingTcpReassOpt.isPresent()) {
                tcpReass = existingTcpReassOpt.get();
            } else {
                tcpReass = new TcpReassEntity();
                tcpReass.setDeviceId(deviceId);
            }

            JSONObject tcpReassConfigNode = deviceGetCall.invokeREST(deviceId, "tcp_reass/config");
            tcpReass.setConfig(tcpReassConfigNode.toMap());
            JSONObject tcpReassStatNode = deviceGetCall.invokeREST(deviceId, "tcp_reass/stat");
            tcpReass.setStat(tcpReassStatNode.toMap());
            tcpReassRepository.save(tcpReass);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateHttp(String deviceId) {
        //http
        try {
            Optional<HttpEntity> existingHttpOpt = httpRepository.findByDeviceId(deviceId);
            HttpEntity http;
            if (existingHttpOpt.isPresent()) {
                http = existingHttpOpt.get();
            } else {
                http = new HttpEntity();
                http.setDeviceId(deviceId);
            }

            JSONObject httpConfigNode = deviceGetCall.invokeREST(deviceId, "http/config");
            http.setConfig(httpConfigNode.toMap());
            JSONObject httpStatNode = deviceGetCall.invokeREST(deviceId, "http/stat");
            http.setStat(httpStatNode.toMap());
            httpRepository.save(http);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateGtpv2(String deviceId) {
        //gtpv2
        try {
            Optional<Gtpv2Entity> existingGtpv2Opt = gtpv2Repository.findByDeviceId(deviceId);
            Gtpv2Entity gtpv2;
            if (existingGtpv2Opt.isPresent()) {
                gtpv2 = existingGtpv2Opt.get();
            } else {
                gtpv2 = new Gtpv2Entity();
                gtpv2.setDeviceId(deviceId);
            }

            JSONObject gtpv2ConfigNode = deviceGetCall.invokeREST(deviceId, "gtpv2/config");
            gtpv2.setConfig(gtpv2ConfigNode.toMap());
            JSONObject gtpv2StatNode = deviceGetCall.invokeREST(deviceId, "gtpv2/stat");
            gtpv2.setStat(gtpv2StatNode.toMap());
            gtpv2Repository.save(gtpv2);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateSip(String deviceId) {
        //sip
        try {
            Optional<SipEntity> existingSipOpt = sipRepository.findByDeviceId(deviceId);
            SipEntity sip;
            if (existingSipOpt.isPresent()) {
                sip = existingSipOpt.get();
            } else {
                sip = new SipEntity();
                sip.setDeviceId(deviceId);
            }

            JSONObject sipConfigNode = deviceGetCall.invokeREST(deviceId, "sip/config");
            sip.setConfig(sipConfigNode.toMap());
            JSONObject sipStatNode = deviceGetCall.invokeREST(deviceId, "sip/stat");
            sip.setStat(sipStatNode.toMap());
            sipRepository.save(sip);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateIpReass(String deviceId) {
        //ipReass
        try {
            Optional<IpReassEntity> existingIpReassOpt = ipReassRepository.findByDeviceId(deviceId);
            IpReassEntity ipReass;
            if (existingIpReassOpt.isPresent()) {
                ipReass = existingIpReassOpt.get();
            } else {
                ipReass = new IpReassEntity();
                ipReass.setDeviceId(deviceId);
            }

            JSONObject ipReassStatNode = deviceGetCall.invokeREST(deviceId, "ip_reass/stat");
            ipReass.setStat(ipReassStatNode.toMap());
            ipReassRepository.save(ipReass);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateSysDebug(String deviceId) {
        //sys_debug
        try {
            Optional<SysDebugEntity> existingSysDebugOpt = sysDebugRepository.findByDeviceId(deviceId);
            SysDebugEntity sysDebug;
            if (existingSysDebugOpt.isPresent()) {
                sysDebug = existingSysDebugOpt.get();
            } else {
                sysDebug = new SysDebugEntity();
                sysDebug.setDeviceId(deviceId);
            }

            JSONObject sysDebugMemcheckNode = deviceGetCall.invokeREST(deviceId, "debug/mem_check");
            sysDebug.setMemcheck(sysDebugMemcheckNode.toMap());
            sysDebugRepository.save(sysDebug);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateGre(String deviceId) {
        //gre
        try {
            Optional<GreEntity> existingGreOpt = greRepository.findByDeviceId(deviceId);
            GreEntity gre;
            if (existingGreOpt.isPresent()) {
                gre = existingGreOpt.get();
            } else {
                gre = new GreEntity();
                gre.setDeviceId(deviceId);
            }

            JSONObject greConfigNode = deviceGetCall.invokeREST(deviceId, "gre/config");
            gre.setConfig(greConfigNode.toMap());
            greRepository.save(gre);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateLicense(String deviceId) {
        //license
        try {
            Optional<LicenseEntity> existingLicenseOpt = licenseRepository.findByDeviceId(deviceId);
            LicenseEntity license;
            if (existingLicenseOpt.isPresent()) {
                license = existingLicenseOpt.get();
            } else {
                license = new LicenseEntity();
                license.setDeviceId(deviceId);
            }

            JSONObject licenseListNode = deviceGetCall.invokeREST(deviceId, "license");
            license.setList(licenseListNode.toMap());
            licenseRepository.save(license);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateSystem(String deviceId) {
        //system
        try {
            Optional<SystemEntity> existingSystemOpt = systemRepository.findByDeviceId(deviceId);
            SystemEntity system;
            if (existingSystemOpt.isPresent()) {
                system = existingSystemOpt.get();
            } else {
                system = new SystemEntity();
                system.setDeviceId(deviceId);
            }

            JSONObject systemInfoNode = deviceGetCall.invokeREST(deviceId, "system/info");
            system.setInfo(systemInfoNode.toMap());
            JSONObject systemSlotNode = deviceGetCall.invokeREST(deviceId, "system/slot");
            system.setSlot(systemSlotNode.toMap());
            JSONObject systemSystemstatusNode = deviceGetCall.invokeREST(deviceId, "system/status");
            system.setSystemstatus(systemSystemstatusNode.toMap());
            JSONObject systemSfcfgNode = deviceGetCall.invokeREST(deviceId, "system/sfcfg");
            system.setSfcfg(systemSfcfgNode.toMap());
            JSONObject systemSfrestmemNode = deviceGetCall.invokeREST(deviceId, "system/sfrestmem");
            system.setSfrestmem(systemSfrestmemNode.toMap());
            JSONObject systemSysmodeNode = deviceGetCall.invokeREST(deviceId, "system/sysmode");
            system.setSysmode(systemSysmodeNode.toMap());
            systemRepository.save(system);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateSflow(String deviceId) {
        // Sflow
        try {
            Optional<SflowEntity> existingSflowOpt = sFlowRepository.findByDeviceId(deviceId);
            SflowEntity sflow;
            if (existingSflowOpt.isPresent()) {
                sflow = existingSflowOpt.get();
            } else {
                sflow = new SflowEntity();
                sflow.setDeviceId(deviceId);
            }

            JSONObject sflowConfigObj = deviceGetCall.invokeREST(deviceId, "sflow/config");
            JSONObject sflowConfigNode = sflowConfigObj;

            String substring = "/sflow/config/";
            List<String> extractedValues = new ArrayList<>();

            for (String key : sflowConfigObj.keySet()) {
                if (sflowConfigObj.get(key) instanceof String) {
                    String value = sflowConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject sflowConfigIntf = deviceGetCall.invokeREST(deviceId, "sflow/config/" + extractedValue);
                        merge(sflowConfigNode, sflowConfigIntf);
                    }
                }
            }
            sflow.setConfig(sflowConfigNode.toMap());
            JSONObject sflowStatNode = deviceGetCall.invokeREST(deviceId, "sflow/stat");
            sflow.setStat(sflowStatNode.toMap());
            sFlowRepository.save(sflow);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateElag(String deviceId) {
        // Elag
        try {
            Optional<ElagEntity> existingElagOpt = elagRepository.findByDeviceId(deviceId);
            ElagEntity elag;
            if (existingElagOpt.isPresent()) {
                elag = existingElagOpt.get();
            } else {
                elag = new ElagEntity();
                elag.setDeviceId(deviceId);
            }

            JSONObject elagConfigObj = deviceGetCall.invokeREST(deviceId, "elag/config");
            JSONObject elagConfigNode = elagConfigObj;

            String substring = "/elag/config/";
            List<String> extractedValues = new ArrayList<>();
            for (String key : elagConfigObj.keySet()) {
                if (elagConfigObj.get(key) instanceof String) {
                    String value = elagConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject elagConfigIntf = deviceGetCall.invokeREST(deviceId, "elag/config/" + extractedValue);
                        merge(elagConfigNode, elagConfigIntf);
                    }
                }
            }
            elag.setConfig(elagConfigNode.toMap());
            JSONObject elagStatNode = deviceGetCall.invokeREST(deviceId, "elag/stat");
            elag.setStat(elagStatNode.toMap());
            elagRepository.save(elag);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateTcpipStack(String deviceId) {
        // Tcpipstack
        try {
            Optional<TcpipStackEntity> existingTcpipStackOpt = tcpipStackRepository.findByDeviceId(deviceId);
            TcpipStackEntity tcpipStack;
            if (existingTcpipStackOpt.isPresent()) {
                tcpipStack = existingTcpipStackOpt.get();
            } else {
                tcpipStack = new TcpipStackEntity();
                tcpipStack.setDeviceId(deviceId);
            }

            JSONObject tcpipStackConfigObj = deviceGetCall.invokeREST(deviceId, "tcpip_stack/config");
            JSONObject tcpipStackConfigNode = tcpipStackConfigObj;

            String substring = "/tcpip_stack/config/";
            List<String> extractedValues = new ArrayList<>();

            for (String key : tcpipStackConfigObj.keySet()) {
                if (tcpipStackConfigObj.get(key) instanceof String) {
                    String value = tcpipStackConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject tcpipStackConfigIntf = deviceGetCall.invokeREST(deviceId, "tcpip_stack/config/" + extractedValue);
                        merge(tcpipStackConfigNode, tcpipStackConfigIntf);
                    }
                }
            }
            tcpipStack.setConfig(tcpipStackConfigNode.toMap());

            JSONObject tcpipStackCommonNode = deviceGetCall.invokeREST(deviceId, "tcpip_stack/common");
            tcpipStack.setCommon(tcpipStackCommonNode.toMap());

            JSONObject tcpipStackGlobalcfgNode = deviceGetCall.invokeREST(deviceId, "tcpip_stack/globalcfg");
            tcpipStack.setGlobalcfg(tcpipStackGlobalcfgNode.toMap());
            tcpipStackRepository.save(tcpipStack);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateIngressGroup(String deviceId) {
        // ingress_group
        try {
            Optional<IngressGroupEntity> existingIngressGroupOpt = ingressGroupRepository.findByDeviceId(deviceId);
            IngressGroupEntity ingressGroup;
            if (existingIngressGroupOpt.isPresent()) {
                ingressGroup = existingIngressGroupOpt.get();
            } else {
                ingressGroup = new IngressGroupEntity();
                ingressGroup.setDeviceId(deviceId);
            }

            JSONObject ingressGroupConfigObj = deviceGetCall.invokeREST(deviceId, "ingress_group/config");
            JSONObject ingressGroupConfigNode = ingressGroupConfigObj;

            String substring = "/ingress_group/config/";
            List<String> extractedValues = new ArrayList<>();
            for (String key : ingressGroupConfigObj.keySet()) {
                if (ingressGroupConfigObj.get(key) instanceof String) {
                    String value = ingressGroupConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject ingressGroupConfigIntf = deviceGetCall.invokeREST(deviceId, "ingress_group/config/" + extractedValue);
                        merge(ingressGroupConfigNode, ingressGroupConfigIntf);
                    }
                }
            }
            ingressGroup.setConfig(ingressGroupConfigNode.toMap());

            JSONObject ingressGroupStatNode = deviceGetCall.invokeREST(deviceId, "ingress_group/stat");
            ingressGroup.setStat(ingressGroupStatNode.toMap());

            JSONObject ingressGroupStatusNode = deviceGetCall.invokeREST(deviceId, "ingress_group/status");
            ingressGroup.setGroupstatus(ingressGroupStatusNode.toMap());

            // Save the updated entity back to the repository
            ingressGroupRepository.save(ingressGroup);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateInterfaces(String deviceId) {
        // Interfaces
        try {
            Optional<InterfacesEntity> existingInterfacesOpt = interfaceRepository.findByDeviceId(deviceId);
            InterfacesEntity interfaces;
            if (existingInterfacesOpt.isPresent()) {
                interfaces = existingInterfacesOpt.get();
            } else {
                interfaces = new InterfacesEntity();
                interfaces.setDeviceId(deviceId);
            }

            JSONObject interfacesConfigObj = deviceGetCall.invokeREST(deviceId, "interfaces/config");
            JSONObject interfacesConfigNode = interfacesConfigObj;
            System.out.println("interconobj" + interfacesConfigObj);
            System.out.println("intfnode" + interfacesConfigNode);

            String substring = "/interfaces/config/";
            List<String> extractedValues = new ArrayList<>();

            for (String key : interfacesConfigObj.keySet()) {
                if (interfacesConfigObj.get(key) instanceof String) {
                    String value = interfacesConfigObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject interfacesConfigIntf = deviceGetCall.invokeREST(deviceId, "interfaces/config/" + extractedValue);
                        System.out.println("interfacesConfigNode " + interfacesConfigNode );
                        System.out.println("interfacesConfigIntf" + interfacesConfigIntf);
                        merge(interfacesConfigNode, interfacesConfigIntf);
                    }
                }
            }
            interfaces.setConfig(interfacesConfigNode.toMap());

            JSONObject interfacesStatNode = deviceGetCall.invokeREST(deviceId, "interfaces/stat");
            interfaces.setStat(interfacesStatNode.toMap());

            JSONObject interfacesStatusNode = deviceGetCall.invokeREST(deviceId, "interfaces/status");
            interfaces.setInterfacestatus(interfacesStatusNode.toMap());

            JSONObject interfacesPhyinfoNode = deviceGetCall.invokeREST(deviceId, "interfaces/phy_info");
            interfaces.setPhyinfo(interfacesPhyinfoNode.toMap());

            interfaceRepository.save(interfaces);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateSnmp(String deviceId) {
        // snmp
        try {
            Optional<SnmpEntity> existingSnmpOpt = snmpRepository.findByDeviceId(deviceId);
            SnmpEntity snmp;
            if (existingSnmpOpt.isPresent()) {
                snmp = existingSnmpOpt.get();
            } else {
                snmp = new SnmpEntity();
                snmp.setDeviceId(deviceId);
            }

            JSONObject snmpCommunityObj = deviceGetCall.invokeREST(deviceId, "snmp/community");
            JSONObject snmpCommunityNode = snmpCommunityObj;

            String substring = "/snmp/community/";
            List<String> extractedValues = new ArrayList<>();
            for (String key : snmpCommunityObj.keySet()) {
                if (snmpCommunityObj.get(key) instanceof String) {
                    String value = snmpCommunityObj.getString(key);
                    int index = value.indexOf(substring);
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject snmpCommunityIntf = deviceGetCall.invokeREST(deviceId, "snmp/community/" + extractedValue);
                        merge(snmpCommunityNode, snmpCommunityIntf);
                    }
                }
            }
            snmp.setCommunity(snmpCommunityNode.toMap());

            JSONObject snmpConfigNode = deviceGetCall.invokeREST(deviceId, "snmp/config");
            snmp.setConfig(snmpConfigNode.toMap());
            snmpRepository.save(snmp);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    @Async
    public void updateAcl(String deviceId) {
        // acl
        try {
            Optional<AclEntity> existingAclOpt = aclRepository.findByDeviceId(deviceId);
            AclEntity acl;
            if (existingAclOpt.isPresent()) {
                acl = existingAclOpt.get();
            } else {
                acl = new AclEntity();
                acl.setDeviceId(deviceId);
            }

            JSONObject aclCommonNode = deviceGetCall.invokeREST(deviceId, "acl/common");
            acl.setCommon(aclCommonNode.toMap());

            JSONObject aclSyncNode = deviceGetCall.invokeREST(deviceId, "acl/sync");
            acl.setSync(aclSyncNode.toMap());

            aclRepository.save(acl);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }
        private static void merge(JSONObject mainObject, JSONObject updateObject) {
        for (String key : updateObject.keySet()) {
            mainObject.put(key, updateObject.get(key));
        }
    }
}
