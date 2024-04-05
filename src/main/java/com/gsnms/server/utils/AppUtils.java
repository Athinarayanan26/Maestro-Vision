package com.gsnms.server.utils;

public class AppUtils {

    public static final String EXECMD = "EXECMD";

    public static final String LOGIN_ALARM_DESC = " user logged in successfully.";

    public static final String LOGIN_ALARM_TYPE = "USER_LOGIN";

    public static final String REGISTER_ALARM_TYPE = "USER_REGISTER";

    public static final String SIGNUP_ALARM_DESC = " user registered successfully.";

    public static final String DEVICE_ALARM_TYPE = "DEVICE_REGISTER";

    public static final String DEVICE_RANGE_ALARM_TYPE = "DEVICE_RANGE_REGISTER";

    public static final String DEVICE_RANGE_ALARM_DESC = " device range registration is in progress.";

    public static final String DEVICE_ALARM_DESC = " device registered successfully.";

    public static final String PROCESS_CMDTEXT = "<rpc>\n <get>\n <filter type=\"subtree\">\n <system xmlns=\"http://goldstone.net/yang/\">\n </system>\n </filter>\n </get>\n </rpc>";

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

    public static final String PORT = "http://localhost:8082";

    public static final String STOP_DEVICE_SCHEDULER = PORT + "/scheduler/device/stop";

    public static final String STOP_DEVICE_PROCESS_SCHEDULER = PORT + "/scheduler/process/stop";

    public static final String START_DEVICE_PROCESS_SCHEDULER = PORT + "/scheduler/process/start?expression=";

    public static final String START_DEVICE_SCHEDULER = PORT + "/scheduler/device/start?expression=";

    public static final String SNMP_COMMUNITY_CONFIG_DESC = "SNMP Community configuration successfully.";

    public static final String SNMP_COMMUNITY_CONFIG_ALARM_TYPE = "SNMP_COMMUNITY_CONFIG_SUCCESS";

    public static final String SNMP_COMMUNITY_CONFIG_FAIL_DESC = "SNMP Community configuration failed.";

    public static final String SNMP_COMMUNITY_CONFIG_FAIL_ALARM_TYPE = "SNMP_COMMUNITY_CONFIG_SUCCESS";

    public static final String SNMP_COMMUNITY_DELETE_DESC = "SNMP Community deleted successfully.";

    public static final String SNMP_COMMUNITY_ALARM_TYPE = "SNMP_COMMUNITY_DELETE_SUCCESS";

    public static final String SNMP_COMMUNITY_DELETE_FAIL_DESC = "SNMP Community deleted failed.";

    public static final String SNMP_COMMUNITY_DELETE_FAIL_ALARM_TYPE = "SNMP_COMMUNITY_DELETE_FAIL";

    public static final String SNMP_TRAP_CONFIG_DESC = " snmp trap configured successfully";

    public static final String SNMP_TRAP_ALARM_TYPE = "SNMP_TRAP_CONFIG_SUCCESS";

    public static final String SNMP_TRAP_FAIL_DESC = " snmp trap configuration failed";

    public static final String SNMP_TRAP_FAIL_ALARM_TYPE = "SNMP_TRAP_CONFIG_FAIL";

    public static final String SNMP_TRAP_DELETE_DESC = " snmp trap deleted successfully";

    public static final String SNMP_TRAP_DELETE_ALARM_TYPE = "SNMP_TRAP_DELETE_SUCCESS";

    public static final String SNMP_TRAP_DELETE_FAIL_ALARM_TYPE = "SNMP_TRAP_DELETE_FAIL";

    public static final String ROUTE_CONFIG_DESC = " route configured successfully";

    public static final String ROUTE_ALARM_TYPE = "ROUTE_CONFIG_SUCCESS";

    public static final String ROUTE_CONFIG_FAIL_DESC = " route configuration failed";

    public static final String ROUTE_FAIL_ALARM_TYPE = "ROUTE_TRAP_CONFIG_FAIL";

    public static final String MGMT_IP_CONFIG_DESC = " management IP configured successfully";

    public static final String MGMT_IP_ALARM_TYPE = "MGMT_IP_CONFIG_SUCCESS";

    public static final String MGMT_IP_CONFIG_FAIL_DESC = " management IP configuration failed";

    public static final String MGMT_IP_FAIL_ALARM_TYPE = "MGMT_IP_CONFIG_FAIL";

    public static final String ROUTE_DELETE_DESC = " route deleted successfully.";

    public static final String ROUTE_DELETE_FAIL_DESC = " route deleted failed.";

    public static final String ROUTE_DELETE_FAIL_ALARM_TYPE = "ROUTE_DELETE_FAIL";

    public static final String ROUTE_DELETE_ALARM_TYPE = "ROUTE_DELETE_SUCCESS";

    public static final String MGMT_IP_DELETE_DESC = " management IP deleted successfully.";

    public static final String MGMT_IP_DELETE_FAIL_DESC = " management IP deleted failed.";

    public static final String MGMT_IP_DELETE_FAIL_ALARM_TYPE = "MGMT_IP_DELETE_FAIL";

    public static final String MGMT_IP_DELETE_ALARM_TYPE = "MGMT_IP_DELETE_SUCCESS";

    public static final String DEVICE_LICENSE_VALIDATION_SUCCESS_DESC = " licence validated successfully.";

    public static final String DEVICE_LICENSE_VALIDATION_FAIL_DESC = " licence validated failed.";

    public static final String DEVICE_LICENSE_VALIDATION_ALARM_TYPE = "DEVICE_LICENSE_VALIDATION_SUCCESS";

    public static final String DEVICE_LICENSE_VALIDATION_FAIL_ALARM_TYPE = "DEVICE_LICENSE_VALIDATION_FAIL";

    public static final String DEVICE_LICENSE_DELETE_SUCCESS_DESC = " licence deleted successfully.";

    public static final String DEVICE_LICENSE_DELETE_FAIL_DESC = " licence deleted failed.";

    public static final String DEVICE_LICENSE_DELETE_ALARM_TYPE = "DEVICE_LICENSE_DELETE_SUCCESS";

    public static final String DEVICE_LICENSE_DELETE_FAIL_ALARM_TYPE = "DEVICE_LICENSE_DELETE_FAIL";

    public static final String DEVICE_LICENSE_ADDON_DELETE_SUCCESS_DESC = " licence addon deleted successfully.";

    public static final String DEVICE_LICENSE_ADDON_DELETE_FAIL_DESC = " licence addon deleted failed.";

    public static final String DEVICE_LICENSE_ADDON_DELETE_ALARM_TYPE = "DEVICE_LICENSE_ADDON_DELETE_SUCCESS";

    public static final String DEVICE_LICENSE_ADDON_DELETE_FAIL_ALARM_TYPE = "DEVICE_LICENSE_ADDON_DELETE_FAIL";

}
