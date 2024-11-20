import {
  // Get device list
  PRO_GET_DEVICE_LIST_DATA,
  PRO_GET_DEVICE_LIST_SUCCESS,
  PRO_GET_DEVICE_LIST_FAIL,
  // Get system info
  PRO_GET_SYSTEM_INFO_DATA,
  PRO_GET_SYSTEM_INFO_SUCCESS,
  PRO_GET_SYSTEM_INFO_FAIL,
  // Get sflow config
  PRO_GET_SFLOW_CONFIG_DATA,
  PRO_GET_SFLOW_CONFIG_SUCCESS,
  PRO_GET_SFLOW_CONFIG_FAIL,
  // Get sflow stat
  PRO_GET_SFLOW_STAT_DATA,
  PRO_GET_SFLOW_STAT_SUCCESS,
  PRO_GET_SFLOW_STAT_FAIL,
  
  // Get NETFLOW config
  PRO_GET_NETFLOW_CONFIG_DATA,
  PRO_GET_NETFLOW_CONFIG_SUCCESS,
  PRO_GET_NETFLOW_CONFIG_FAIL,
  // Get NETFLOW stat
  PRO_GET_NETFLOW_STAT_DATA,
  PRO_GET_NETFLOW_STAT_SUCCESS,
  PRO_GET_NETFLOW_STAT_FAIL,

  // INTERFACES
  // Get INTERFACES config
  PRO_GET_INTERFACE_CONFIG_DATA,
  PRO_GET_INTERFACE_CONFIG_SUCCESS,
  PRO_GET_INTERFACE_CONFIG_FAIL,
  // Set INTERFACES config
  PRO_SET_INTERFACE_CONFIG_DATA,
  PRO_SET_INTERFACE_CONFIG_INIT,
  PRO_SET_INTERFACE_CONFIG_SUCCESS,
  PRO_SET_INTERFACE_CONFIG_FAIL,
  // Get INTERFACES stat
  PRO_GET_INTERFACE_STAT_DATA,
  PRO_GET_INTERFACE_STAT_SUCCESS,
  PRO_GET_INTERFACE_STAT_FAIL,
  // Get INTERFACES status
  PRO_GET_INTERFACE_STATUS_DATA,
  PRO_GET_INTERFACE_STATUS_SUCCESS,
  PRO_GET_INTERFACE_STATUS_FAIL,
  // Get INTERFACES phy
  PRO_GET_INTERFACE_PHY_DATA,
  PRO_GET_INTERFACE_PHY_SUCCESS,
  PRO_GET_INTERFACE_PHY_FAIL,

    // FLOWREGEX
  // Get FLOWREGEX config
  PRO_GET_FLOWREGEX_CONFIG_DATA,
  PRO_GET_FLOWREGEX_CONFIG_SUCCESS,
  PRO_GET_FLOWREGEX_CONFIG_FAIL,
  // Get FLOWREGEX stat
  PRO_GET_FLOWREGEX_STAT_DATA,
  PRO_GET_FLOWREGEX_STAT_SUCCESS,
  PRO_GET_FLOWREGEX_STAT_FAIL,

  // Get GTPV2 config
  PRO_GET_GTPV2_CONFIG_DATA,
  PRO_GET_GTPV2_CONFIG_SUCCESS,
  PRO_GET_GTPV2_CONFIG_FAIL,

  // Get GTPV2 stats
  PRO_GET_GTPV2_STATS_DATA,
  PRO_GET_GTPV2_STATS_SUCCESS,
  PRO_GET_GTPV2_STATS_FAIL,

  // Get HTTP config
  PRO_GET_HTTP_CONFIG_DATA,
  PRO_GET_HTTP_CONFIG_SUCCESS,
  PRO_GET_HTTP_CONFIG_FAIL,

  // Get HTTP stats
  PRO_GET_HTTP_STATS_DATA,
  PRO_GET_HTTP_STATS_SUCCESS,
  PRO_GET_HTTP_STATS_FAIL,

  // Get SIP config
  PRO_GET_SIP_CONFIG_DATA,
  PRO_GET_SIP_CONFIG_SUCCESS,
  PRO_GET_SIP_CONFIG_FAIL,

  // Get SIP stats
  PRO_GET_SIP_STATS_DATA,
  PRO_GET_SIP_STATS_SUCCESS,
  PRO_GET_SIP_STATS_FAIL,
  
  // Get ACL config
  PRO_GET_ACL_CONFIG_INIT,
  PRO_GET_ACL_CONFIG_DATA,
  PRO_GET_ACL_CONFIG_SUCCESS,
  PRO_GET_ACL_CONFIG_FAIL,  
  // Add ACL Rule
  PRO_ADD_ACL_RULE_INIT,
  PRO_ADD_ACL_RULE_DATA,
  PRO_ADD_ACL_RULE_SUCCESS,
  PRO_ADD_ACL_RULE_FAIL,
  // GET ACL Rule
  PRO_GET_ACL_RULE_INIT,
  PRO_GET_ACL_RULE_DATA,
  PRO_GET_ACL_RULE_SUCCESS,
  PRO_GET_ACL_RULE_FAIL,
  // Get ACL stats
  PRO_GET_ACL_STATS_DATA,
  PRO_GET_ACL_STATS_SUCCESS,
  PRO_GET_ACL_STATS_FAIL,
  
  } from "./actionTypes";
  
  // Get device list
  export const getDeviceListSuccess = (data) => ({
    type: PRO_GET_DEVICE_LIST_SUCCESS,
    payload: data,
  });
  
  export const getDeviceListFail = (error) => ({
    type: PRO_GET_DEVICE_LIST_FAIL,
    payload: error,
  });
  
  export const getDeviceListData = () => ({
    type: PRO_GET_DEVICE_LIST_DATA,
  });
  // Get system info
  export const getSystemInfoSuccess = (data) => ({
    type: PRO_GET_SYSTEM_INFO_SUCCESS,
    payload: data,
  });
  
  export const getSystemInfoFail = (error) => ({
    type: PRO_GET_SYSTEM_INFO_FAIL,
    payload: error,
  });
  
  export const getSystemInfoData = (deviceId) => ({
    type: PRO_GET_SYSTEM_INFO_DATA,
    payload: deviceId,
  });
  

  // SFLOW

  // get sflow config
  export const getSflowConfigSuccess = (data) => ({
    type: PRO_GET_SFLOW_CONFIG_SUCCESS,
    payload: data,
  });
  
  export const getSflowConfigFail = (error) => ({
    type: PRO_GET_SFLOW_CONFIG_FAIL,
    payload: error,
  });
  
  export const getSflowConfigData = (deviceId) => ({
    type: PRO_GET_SFLOW_CONFIG_DATA,
    payload: deviceId,
  });

  // get sflow stat
  export const getSflowStatSuccess = (data) => ({
    type: PRO_GET_SFLOW_STAT_SUCCESS,
    payload: data,
  });
  
  export const getSflowStatFail = (error) => ({
    type: PRO_GET_SFLOW_STAT_FAIL,
    payload: error,
  });
  
  export const getSflowStatData = (deviceId) => ({
    type: PRO_GET_SFLOW_STAT_DATA,
    payload: deviceId,
  });

    // NETFLOW

  // get NETFLOW config
  export const getNetflowConfigSuccess = (data) => ({
    type: PRO_GET_NETFLOW_CONFIG_SUCCESS,
    payload: data,
  });
  
  export const getNetflowConfigFail = (error) => ({
    type: PRO_GET_NETFLOW_CONFIG_FAIL,
    payload: error,
  });
  
  export const getNetflowConfigData = (deviceId) => ({
    type: PRO_GET_NETFLOW_CONFIG_DATA,
    payload: deviceId,
  });

  // get Netflow stat
  export const getNetflowStatSuccess = (data) => ({
    type: PRO_GET_NETFLOW_STAT_SUCCESS,
    payload: data,
  });
  
  export const getNetflowStatFail = (error) => ({
    type: PRO_GET_NETFLOW_STAT_FAIL,
    payload: error,
  });
  
  export const getNetflowStatData = (deviceId) => ({
    type: PRO_GET_NETFLOW_STAT_DATA,
    payload: deviceId,
  });

  // *********************** INTERFACES *****************************

  // get INTERFACE config
  export const getInterfacesConfigSuccess = (data) => ({
    type: PRO_GET_INTERFACE_CONFIG_SUCCESS,
    payload: data,
  });
  
  export const getInterfacesConfigFail = (error) => ({
    type: PRO_GET_INTERFACE_CONFIG_FAIL,
    payload: error,
  });
  
  export const getInterfacesConfigData = (deviceId) => ({
    type: PRO_GET_INTERFACE_CONFIG_DATA,
    payload: deviceId,
  });

  // set INTERFACE config
  export const setInterfacesConfigInit = () => ({
    type: PRO_SET_INTERFACE_CONFIG_INIT
  });
  export const setInterfacesConfigSuccess = (data) => ({
    type: PRO_SET_INTERFACE_CONFIG_SUCCESS,
    payload: data,
  });
  
  export const setInterfacesConfigFail = (error) => ({
    type: PRO_SET_INTERFACE_CONFIG_FAIL,
    payload: error,
  });
  
  export const setInterfacesConfigData = (configdata) => ({
    type: PRO_SET_INTERFACE_CONFIG_DATA,
    payload: configdata,
  });
  // get INTERFACES stat
  export const getInterfacesStatSuccess = (data) => ({
    type: PRO_GET_INTERFACE_STAT_SUCCESS,
    payload: data,
  });
  
  export const getInterfacesStatFail = (error) => ({
    type: PRO_GET_INTERFACE_STAT_FAIL,
    payload: error,
  });
  
  export const getInterfacesStatData = (deviceId) => ({
    type: PRO_GET_INTERFACE_STAT_DATA,
    payload: deviceId,
  });
  
  // get INTERFACES status
  export const getInterfacesStatusSuccess = (data) => ({
    type: PRO_GET_INTERFACE_STATUS_SUCCESS,
    payload: data,
  });
  
  export const getInterfacesStatusFail = (error) => ({
    type: PRO_GET_INTERFACE_STATUS_FAIL,
    payload: error,
  });
  
  export const getInterfacesStatusData = (deviceId) => ({
    type: PRO_GET_INTERFACE_STATUS_DATA,
    payload: deviceId,
  });

  // get INTERFACES phy
  export const getInterfacesPhySuccess = (data) => ({
    type: PRO_GET_INTERFACE_PHY_SUCCESS,
    payload: data,
  });
  
  export const getInterfacesPhyFail = (error) => ({
    type: PRO_GET_INTERFACE_PHY_FAIL,
    payload: error,
  });
  
  export const getInterfacesPhyData = (deviceId) => ({
    type: PRO_GET_INTERFACE_PHY_DATA,
    payload: deviceId,
  });

  // *********************** FLOWREGEX *****************************

  // get FLOWREGEX config
  export const getFlowregexConfigSuccess = (data) => ({
    type: PRO_GET_FLOWREGEX_CONFIG_SUCCESS,
    payload: data,
  });
  
  export const getFlowregexConfigFail = (error) => ({
    type: PRO_GET_FLOWREGEX_CONFIG_FAIL,
    payload: error,
  });
  
  export const getFlowregexConfigData = (deviceId) => ({
    type: PRO_GET_FLOWREGEX_CONFIG_DATA,
    payload: deviceId,
  });
  
  // get FLOWREGEX stats
  export const getFlowregexStatSuccess = (data) => ({
    type: PRO_GET_FLOWREGEX_STAT_SUCCESS,
    payload: data,
  });  
  export const getFlowregexStatFail = (error) => ({
    type: PRO_GET_FLOWREGEX_STAT_FAIL,
    payload: error,
  });  
  export const getFlowregexStatData = (deviceId) => ({
    type: PRO_GET_FLOWREGEX_STAT_DATA,
    payload: deviceId,
  });

  // *********************** GTPV2 *****************************

  // get GTPV2 config
  export const getGtpv2ConfigSuccess = (data) => ({
    type: PRO_GET_GTPV2_CONFIG_SUCCESS,
    payload: data,
  });

  export const getGtpv2ConfigFail = (error) => ({
    type: PRO_GET_GTPV2_CONFIG_FAIL,
    payload: error,
  });

  export const getGtpv2ConfigData = (deviceId) => ({
    type: PRO_GET_GTPV2_CONFIG_DATA,
    payload: deviceId,
  });


  //====================================================
  //**********************  ACL **********************//
  //====================================================

  export const getAclConfigInit = () => ({
    type: PRO_GET_ACL_CONFIG_INIT
  });
  
  export const getAclConfigSuccess = (data) => ({
    type: PRO_GET_ACL_CONFIG_SUCCESS,
    payload: data,
  });
  
  export const getAclConfigFail = (error) => ({
    type: PRO_GET_ACL_CONFIG_FAIL,
    payload: error,
  });

  export const getAclConfigData = (deviceId) => ({
    type: PRO_GET_ACL_CONFIG_DATA,
    payload: deviceId,
  });

  // ADD ACL RULE 

  export const addAclRuleInit = () => ({
    type: PRO_ADD_ACL_RULE_INIT
  });
  
  export const addAclRuleSuccess = (data) => ({
    type: PRO_ADD_ACL_RULE_SUCCESS,
    payload: data,
  });
  
  export const addAclRuleFail = (error) => ({
    type: PRO_ADD_ACL_RULE_FAIL,
    payload: error,
  });

  export const addAclRuleData = (ruleparams) => ({
    type: PRO_ADD_ACL_RULE_DATA,
    payload: ruleparams,
  });

  
  // GET ACL RULE 

  export const getAclRuleInit = () => ({
    type: PRO_GET_ACL_RULE_INIT
  });
  
  export const getAclRuleSuccess = (data) => ({
    type: PRO_GET_ACL_RULE_SUCCESS,
    payload: data,
  });
  
  export const getAclRuleFail = (error) => ({
    type: PRO_GET_ACL_RULE_FAIL,
    payload: error,
  });

  export const getAclRuleData = (ruleparams) => ({
    type: PRO_GET_ACL_RULE_DATA,
    payload: ruleparams,
  });