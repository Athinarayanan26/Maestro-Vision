package com.gsnms.server.utils;

public class AppUtils {

    public static final String EXECMD = "EXECMD";

    public static final String EDIT_RPC_PREFIX = "<rpc>\n  <edit-config>\n    <target>\n      <running/>\n    </target>\n    <config>\n";

    public static final String EDIT_RPC_SUFFIX = " </config>\n    <default-operation>merge</default-operation>\n  </edit-config>\n</rpc>";

    public static final String OCNOS_EDIT_RPC_PREFIX = "<rpc>\n  <edit-config>\n    <target>\n  <candidate/>\n  </target>\n  <config>\n";

    public static final String LOGIN_ALARM_DESC = " user logged in successfully.";

    public static final String LOGIN_ALARM_TYPE = "USER_LOGIN";

    public static final String REGISTER_ALARM_TYPE = "USER_REGISTER";

    public static final String SIGNUP_ALARM_DESC = " user registered successfully.";

    public static final String DEVICE_ALARM_TYPE = "DEVICE_REGISTER";

    public static final String DEVICE_ALARM_DESC = " device registered successfully.";

    public static final String INTERFACE_CONFIG_ALARM_TYPE = "INTERFACE_CONFIG_SUCCESS";

    public static final String INTERFACE_CONFIG_FAIL_ALARM_TYPE = "INTERFACE_CONFIG_FAIL";

    public static final String INTERFACE_CONFIG_DESC = " interface configured successfully.";

    public static final String INTERFACE_CONFIG_FAIL_DESC = " interface configuration failed.";

    public static final String XCONNECT_CONFIG_DESC = " XConnect configured successfully.";

    public static final String XCONNECT_CONFIG_FAIL_DESC = " XConnect configuration failed.";

    public static final String XCONNECT_CONFIG_ALARM_TYPE = "XCONNECT_CONFIG_SUCCESS";

    public static final String XCONNECT_CONFIG_FAIL_ALARM_TYPE = "XCONNECT_CONFIG_FAIL";

    public static final String XCONNECT_DELETED_DESC = " XConnect deleted successfully.";

    public static final String XCONNECT_DELETED_FAIL_DESC = " XConnect deletion failed";

    public static final String XCONNECT_DELETED_ALARM_TYPE = "XCONNECT_DELETED_SUCCESS";

    public static final String XCONNECT_DELETED_FAIL_ALARM_TYPE = "XCONNECT_DELETED_FAIL";

    public static final String PROCESS_CMDTEXT = "<rpc>\n <get>\n <filter type=\"subtree\">\n <system xmlns=\"http://goldstone.net/yang/\">\n </system>\n </filter>\n </get>\n </rpc>";

    public static final String OSPF_PROCESS_PREFIX = "<ospfv2 xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">\n" +
            "\t<processes xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">\n" +
            "\t\t<process>\n";

    public static final String OSPF_PROCESS_SUFFIX = "</process>\n" +
            "\t</processes>\n" +
            "</ospfv2>";

    public static final String OSPF_INSTANCE_CONFIG_DESC = " ospf instance configured successfully.";

    public static final String OSPF_INSTANCE_CONFIG_FAIL_DESC = " ospf instance configuration failed.";

    public static final String OSPF_INTERFACE_PROCESS_PREFIX = "<interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">\n" +
            "\t\t\t<interface>\n";

    public static final String OSPF_INTERFACE_PROCESS_SUFFIX = "</interface>\n" +
            "\t</interfaces>\n";

    public static final String OSPF_INTERFACE_CONFIG_DESC = " ospf interface configured successfully.";

    public static final String OSPF_INTERFACE_CONFIG_FAIL_DESC = " ospf interface configuration failed.";

    public static final String ISIS_INSTANCE_CONFIG_FAIL_DESC = " ospf interface configuration failed.";

    public static final String ISIS_INSTANCE_CONFIG_DESC = " isis instance configured successfully.";

    public static final String LDP_GLOBAL_PREFIX = "<ldp xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" +
            "\t<global xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n";

    public static final String LDP_PROCESS_SUFFIX = "</global>\n" +
            "</ldp>";

    public static final String LDP_INSTANCE_CONFIG_FAIL_DESC = " ldp instance configuration failed.";

    public static final String LDP_INSTANCE_CONFIG_DESC = " ldp instance configured successfully.";

    public static final String LDP_PEER_CONFIG_FAIL_DESC = " ldp peer configuration failed.";

    public static final String SERVICE_TEMPLATE_CONFIG_FAIL_DESC = " service template configuration failed.";

    public static final String SERVICE_TEMPLATE_CONFIG_DESC = " service template configured successfully.";

    public static final String LDP_PEER_CONFIG_DESC = " ldp peer configured successfully.";

    public static final String LDP_INTERFACE_DELETE_DESC = " ldp interface deleted successfully.";

    public static final String LDP_TARGETED_PEER_DELETE_DESC = " ldp targeted peer deleted successfully.";

    public static final String LDP_INTERFACE_PROCESS_PREFIX = "<ldp xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n <interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" +
            "<interface xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n";

    public static final String OCNOS_LDP_INTERFACE_SUFFIX = "</interface>\n" +
            "</interfaces>\n </ldp>";

    public static final Object OCNOS_MPLS_PREFIX = "<mpls xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-mpls\">\n <interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-mpls\">\n <interface xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-mpls\">\n";

    public static final Object OCNOS_MPLS_LABEL_SWITCHING_PREFIX ="<label-switching xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-mpls\">\n" +
            " <config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-mpls\">\n";

    public static final Object OCNOS_MPLS_SUFFIX = "</config>\n" +
            " </label-switching>\n" +
            " </interface>\n" +
            " </interfaces>\n" +
            " </mpls>";

    public static final String LDP_L2VPN_PREFIX = "<ldp xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" +
            "<vpls-list>\n";

    public static final String LDP_L2VPN_SUFFIX = "</vpls-list>\n" +
            "</ldp>";

    public static final String VPLS_PEERS_PREFIX = "<vpls-peers xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpls\">\n";

    public static final String VPLS_PEERS_SUFFIX = "</vpls-peers>\n";

    public static final String PEER_TYPE_MANUAL = "<peer-type>manual</peer-type>\n";

    public static final String PEER_TYPE_BGP = "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpls\">\n" +
            " <signaling-protocol-bgp></signaling-protocol-bgp>\n</config>";

    public static final String PEER_TYPE_LDP = "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpls\">\n" +
            " <signaling-protocol-ldp></signaling-protocol-ldp>\n</config>";

    public static final String VPLS_PREFIX = "<vpls xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpls\">\n" +
            " <attachment-circuit xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpls\">\n";

    public static final String VPLS_SUFFIX = "</attachment-circuit>\n" +
            " </vpls>\n";

    public static final String NETWORK_INSTANCES_PREFIX = "<network-instances xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-network-instance\">\n" +
            " <network-instance xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-network-instance\">\n";

    public static final String NETWORK_INSTANCES_SUFFIX = "</vpls-instance>\n</network-instance>\n</network-instances>\n";

    public static final String VPWS_PREFIX = "<vpws xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpws\">\n" +
            " <interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpws\">\n";

    public static final String VPWS_SUFFIX = "</interfaces>\n" +
            " </vpws>\n";

    public static final String NETWORK_VPWS_INSTANCES_SUFFIX = "</vpws-instance>\n</network-instance>\n";

    public static final String L2VPN_SERVICE_TEMPLATE_PREFIX = "<mpls xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-mpls\">\n <l2vpn>\n <customer-service-template>\n";

    public static final String L2VPN_SERVICE_TEMPLATE_SUFFIX = "</customer-service-template>\n </l2vpn>\n </mpls>";

    public static final String ISIS_INTERFACE_PREFIX = "<isis xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-isis\">\n <interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-isis\">\n <interface>\n";

    public static final String ISIS_INTERFACE_SUFFIX = "</interface>\n </interfaces>\n </isis>\n";

    public static final String ISIS_INSTANCE_PREFIX = "<isis xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-isis\">\n <isis-instance>\n";

    public static final String ISIS_INSTANCE_SUFFIX = "</isis-instance>\n </isis>\n";

    public static final String BGP_INSTANCE_PREFIX = "<bgp xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-bgp\">\n <bgp-instance>\n";

    public static final String BGP_INSTANCE_SUFFIX = "</bgp-instance>\n </bgp>";

    public static final String MAP_CONFIG_FAIL_DESC = "map configuration failed.";

    public static final String MAP_CONFIG_DESC = "map create configuration successfully.";

    public static final String MAP_UPDATE_DESC = "map update configuration successfully.";

    public static final String MAP_DELETE_DESC = "map deleted successfully.";

    public static final String MAP_DELETE_FAIL_DESC = "map deleted failed.";

    public static final String MAP_DELETE_FAIL_ALARM_TYPE = "MAP_DELETE_FAIL";

    public static final String MAP_DELETE_ALARM_TYPE = "MAP_DELETE_SUCCESS";

    public static final String MAP_CONFIG_FAIL_ALARM_TYPE = "MAP_CONFIG_FAIL";

    public static final String MAP_CONFIG_ALARM_TYPE = "MAP_CONFIG_SUCCESS";

    public static final String MAP_UPDATE_ALARM_TYPE = "MAP_UPDATE_SUCCESS";

    public static final String RULE_CONFIG_FAIL_ALARM_TYPE = "RULE_CONFIG_FAIL";

    public static final String RULE_UPDATE_ALARM_TYPE = "RULE_UPDATE_SUCCESS";

    public static final String RULE_CONFIG_ALARM_TYPE = "RULE_CONFIG_SUCCESS";

    public static final String RULE_CONFIG_FAIL_DESC = "rule configuration failed.";

    public static final String RULE_UPDATE_DESC = "rule update configuration successfully.";

    public static final String RULE_CONFIG_DESC = "rule create configuration successfully.";

    public static final String RULE_DELETE_DESC = "rule deleted successfully.";

    public static final String RULE_DELETE_FAIL_DESC = "rule deleted failed.";

    public static final String RULE_DELETE_FAIL_ALARM_TYPE = "RULE_DELETE_FAIL";

    public static final String RULE_DELETE_ALARM_TYPE = "RULE_DELETE_SUCCESS";

    public static final String BAD_REQUEST_MSG = "Bad Request";

    public static final String DELETED_ALARM_TYPE = "USER_DELETED";

    public static final String USER_DELETED_ALARM_DESC = " user deleted successfully.";

    public static final String DELETE_DEVICE_ALARM_DESC = " device deleted successfully.";

    public static final String DELETE_DEVICE_ALARM_TYPE = "DEVICE_DELETED";



}
