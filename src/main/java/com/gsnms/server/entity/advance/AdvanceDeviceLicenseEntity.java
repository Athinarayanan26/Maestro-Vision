package com.gsnms.server.entity.advance;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "advance_device_license")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceDeviceLicenseEntity {


    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String licenseKey;

        private int aclMaxRulePg;
        private int aclRegexPoolSize;
        private int combinedRegexRuleLimit;
        private int combinedRuleLimit;
        private int cpuHeaderRuleLimit;
        private int crytoDevInitSwitch;
        private int deduplicationHashSize;
        private int deduplicationPoolSize;
        private int dnsDomainHashSize;
        private int dnsDomainPoolSize;
        private int dpdkTmGroupCnt;
        private int dpdkTmMaxDrvPool;
        private String dueTime;
        private int funcActionNodeAddCpuHeader;
        private int funcActionNodeAddCpuPbb;
        private int funcActionNodeAddCpuVlan;
        private int funcActionNodeAddMacTag;
        private int funcActionNodeAddTenantTag;
        private int funcActionNodeAddVlan;
        private int funcActionNodeDesensitization;
        private int funcActionNodeDesignatedStrip;
        private int funcActionNodeEditMac;
        private int funcActionNodeErspanEncapsulation;
        private int funcActionNodeGreEncapsulation;
        private int funcActionNodeRefillDmacHash;
        private int funcActionNodeRemoveTunnelHeaderDce;
        private int funcActionNodeRemoveTunnelHeaderGre;
        private int funcActionNodeRemoveTunnelHeaderGreUpdateCrc;
        private int funcActionNodeRemoveTunnelHeaderMpls;
        private int funcActionNodeRemoveTunnelHeaderVlan;
        private int funcActionNodeRemoveTunnelHeaderVxlan;
        private int funcActionNodeSampleOutput;
        private int funcActionNodeSlice;
        private int funcActionNodeTimeStamping;
        private int funcActionNodeVxlanEncapsulation;
        private int funcClusterModeSupport;
        private int funcDeduplication;
        private int funcDpdkTm;
        private int funcFlowRegex;
        private int funcNetflow;
        private int funcSflow;
        private int funcSfrteAclCombined;
        private int funcSfrteAclL2;
        private int funcSfrteAclTuple;
        private int funcSsl;
        private int funcSslConcatenation;
        private int funcTcpEncap;
        private int funcTcpReass;
        private int funcTcpipStack;
        private int funcVideTrafIdent;
        private int httpPoolSize;
        private int hugePktPoolSize;
        private String hwSequence;
        private int imsiHashSize;
        private int imsiRuleLimit;
        private int ipReassHashSize;
        private int ipReassPoolSize;
        private int ipset4HashSize;
        private int ipset4RuleLimit;
        private int ipset6HashSize;
        private int ipset6RuleLimit;
        private int l2RuleLimit;
        private long licenseGenTime;
        private String licenseType;
        private int masterTimeoutSec;
        private int mbufPoolSize;
        private int memAclAseSize;
        private long memHsSize;
        private int memHugepgCnt;
        private long memSfMemSize;
        private int memSocketMem;
        private int netflowPoolSize;
        private int netflowQueueSize;
        private int pktWdataPoolSize;
        private int pktlenRuleLimit;
        private Object productId;
        private int regexRuleLimit;
        private int rtpRtcpAssocHashSize;
        private int rtpRtcpAssocPoolSize;
        private int sfAsecMaxMem;
        private int sfAsecTimeout;
        private int sfFlowHashSize;
        private int sfFlowPoolSize;
        private int sflowQueueSize;
        private int sfrteAclMemMbLimit;
        private int sfrteAclTimeSLimit;
        private int sipAssocHashSize;
        private int sipAssocPoolSize;
        private int sslCachePoolSize;
        private int sslDecryptPoolSize;
        private int sslSessionPoolSize;
        private int tcpEncapHeartBeatMs;
        private int tcpEncapMaxClientSCnt;
        private int tcpEncapMaxServerSCnt;
        private int tcpEncapPktQueueLen;
        private int tcpEncapReconnTime;
        private int tcpReassPoolSize;
        private int tcpflagHashSize;
        private int tcpflagRuleLimit;
        private int tcpipSArpEntryCnt;
        private int tcpipSConnRetryMaxCnt;
        private int tcpipSOneLoopCnt;
        private int tcpipSTcpRtoTime;
        private int tcpipSTcpRxtxBufSize;
        private int tcpipSTcpStreamCnt;
        private int tcpipSTcpTimeout;
        private int tcpipSTcpTimewait;
        private int timerInfoPoolSize;
        private int tuple4RuleLimit;
        private int tuple6RuleLimit;
        private int urlHashSize;
        private int urlRuleLimit;
        private String webLanguage;
        private int workerTimeoutSec;


}
