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
            "\t\t<process keys=\"ospf-id\">\n";

    public static final String OSPF_PROCESS_SUFFIX = "</process>\n" +
            "\t</processes>\n" +
            "</ospfv2>";

    public static final String OSPF_INSTANCE_CONFIG_DESC = " ospf instance configured successfully.";

    public static final String OSPF_INSTANCE_CONFIG_FAIL_DESC = " ospf instance configuration failed.";

    public static final String OSPF_INTERFACE_PROCESS_PREFIX = "<interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">\n" +
            "\t\t\t<interface keys=\"name\">\n";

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

    public static final String LDP_PEER_CONFIG_DESC = " ldp peer configured successfully.";

    public static final String LDP_INTERFACE_PROCESS_PREFIX = "<interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" +
            "<interface>\n";
    public static final String OCNOS_LDP_INTERFACE_SUFFIX = "</interface>\n" +
            "</interfaces>";
}
