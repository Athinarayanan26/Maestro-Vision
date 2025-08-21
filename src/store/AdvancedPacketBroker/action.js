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
  // DELETE ACL Rule
  PRO_DELETE_ACL_RULE_INIT,
  PRO_DELETE_ACL_RULE_DATA,
  PRO_DELETE_ACL_RULE_SUCCESS,
  PRO_DELETE_ACL_RULE_FAIL,
  // Update ACL rule
  PRO_UPDATE_ACL_RULE_INIT,
  PRO_UPDATE_ACL_RULE_DATA,
  PRO_UPDATE_ACL_RULE_SUCCESS,
  PRO_UPDATE_ACL_RULE_FAIL,
  // GET ACL STAT
  PRO_GET_ACL_STATS_INIT,
  PRO_GET_ACL_STATS_DATA,
  PRO_GET_ACL_STATS_SUCCESS,
  PRO_GET_ACL_STATS_FAIL,

  // ACTION
  // GET ACTIONS LIST
  PRO_GET_ACTION_INIT,
  PRO_GET_ACTION_DATA,
  PRO_GET_ACTION_SUCCESS,
  PRO_GET_ACTION_FAIL,
  // CREATE ACTIONS LIST
  PRO_CREATE_ACTION_INIT,
  PRO_CREATE_ACTION_DATA,
  PRO_CREATE_ACTION_SUCCESS,
  PRO_CREATE_ACTION_FAIL,
  // UPDATE ACTIONS LIST
  PRO_UPDATE_ACTION_INIT,
  PRO_UPDATE_ACTION_DATA,
  PRO_UPDATE_ACTION_SUCCESS,
  PRO_UPDATE_ACTION_FAIL,
  // DELETE ACTIONS LIST
  PRO_DELETE_ACTION_INIT,
  PRO_DELETE_ACTION_DATA,
  PRO_DELETE_ACTION_SUCCESS,
  PRO_DELETE_ACTION_FAIL,

  // GET GROUP LIST
  PRO_GET_GROUP_INIT,
  PRO_GET_GROUP_DATA,
  PRO_GET_GROUP_SUCCESS,
  PRO_GET_GROUP_FAIL,
  // GET RULE2ACTION LIST
  PRO_GET_RULE2ACTION_INIT,
  PRO_GET_RULE2ACTION_DATA,
  PRO_GET_RULE2ACTION_SUCCESS,
  PRO_GET_RULE2ACTION_FAIL,

  // GET INGRESS_CONFIG LIST
  PRO_GET_INGRESS_CONFIG_INIT,
  PRO_GET_INGRESS_CONFIG_DATA,
  PRO_GET_INGRESS_CONFIG_SUCCESS,
  PRO_GET_INGRESS_CONFIG_FAIL,

  // GET INGRESS_STATS LIST
  PRO_GET_INGRESS_STATS_INIT,
  PRO_GET_INGRESS_STATS_DATA,
  PRO_GET_INGRESS_STATS_SUCCESS,
  PRO_GET_INGRESS_STATS_FAIL,
  PRO_GET_ACTION_INIT_ID,
  PRO_GET_ACTION_SUCCESS_ID,
  PRO_GET_ACTION_FAIL_ID,
  PRO_GET_ACTION_DATA_ID,
  PRO_GET_GROUP_RULE_INIT,
  PRO_GET_GROUP_RULE_SUCCESS,
  PRO_GET_GROUP_RULE_FAIL,
  PRO_GET_GROUP_RULE_DATA,
  PRO_GET_GROUP_RULE_BY_ID_DATA,
  PRO_GET_GROUP_RULE_BY_ID_INIT,
  PRO_GET_GROUP_RULE_BY_ID_SUCCESS,
  PRO_GET_GROUP_RULE_BY_ID_FAIL,
  PRO_GET_INTERFACE_INTFCONFIG_SUCCESS,
  PRO_GET_INTERFACE_INTFCONFIG_FAIL,
  PRO_GET_INTERFACE_INTFCONFIG_DATA,
  PRO_GET_INTERFACE_INTFCONFIG_INIT,
  PRO_GET_INTERFACE_INTFINFO_INIT,
  PRO_GET_INTERFACE_INTFINFO_SUCCESS,
  PRO_GET_INTERFACE_INTFINFO_FAIL,
  PRO_GET_INTERFACE_INTFINFO_DATA,
  PRO_GET_GROUP_PRIORITY_INIT,
  PRO_GET_GROUP_PRIORITY_SUCCESS,
  PRO_GET_GROUP_PRIORITY_FAIL,
  PRO_GET_GROUP_PRIORITY_DATA,
  PRO_RESET_CREATE_ACTION,
  PRO_CLEAR_ACL_STATS_DATA,
  PRO_CLEAR_ACL_STATS_SUCCESS,
  PRO_CLEAR_ACL_STATS_FAIL,
  PRO_CLEAR_ACL_STATS_INIT,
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
  type: PRO_SET_INTERFACE_CONFIG_INIT,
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

// get INTERFACES config
export const getInterfacesInitConfigInit = (data) => ({
  type: PRO_GET_INTERFACE_INTFCONFIG_INIT,
  payload: data,
});

export const getInterfacesInitConfigSuccess = (data) => ({
  type: PRO_GET_INTERFACE_INTFCONFIG_SUCCESS,
  payload: data,
});

export const getInterfacesInitConfigFail = (error) => ({
  type: PRO_GET_INTERFACE_INTFCONFIG_FAIL,
  payload: error,
});

export const getInterfacesInitConfigData = (deviceId) => ({
  type: PRO_GET_INTERFACE_INTFCONFIG_DATA,
  payload: deviceId,
});

// get INTERFACES config
export const getInterfacesInitInfoInit = (data) => ({
  type: PRO_GET_INTERFACE_INTFINFO_INIT,
  payload: data,
});

export const getInterfacesInitInfoSuccess = (data) => ({
  type: PRO_GET_INTERFACE_INTFINFO_SUCCESS,
  payload: data,
});

export const getInterfacesInitInfoFail = (error) => ({
  type: PRO_GET_INTERFACE_INTFINFO_FAIL,
  payload: error,
});

export const getInterfacesInitInfoData = (deviceId) => ({
  type: PRO_GET_INTERFACE_INTFINFO_DATA,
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
  type: PRO_GET_ACL_CONFIG_INIT,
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
  type: PRO_ADD_ACL_RULE_INIT,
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
  type: PRO_GET_ACL_RULE_INIT,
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

// GET ACL STATS

export const getAclStatsInit = () => ({
  type: PRO_GET_ACL_STATS_INIT,
});

export const getAclStatsSuccess = (data) => ({
  type: PRO_GET_ACL_STATS_SUCCESS,
  payload: data,
});

export const resetAclStats = (data) => ({
  type: PRO_GET_ACL_STATS_SUCCESS,
  payload: data,
});

export const getAclStatsFail = (error) => ({
  type: PRO_GET_ACL_STATS_FAIL,
  payload: error,
});

export const clearAclStatsInit = (payload) => ({
  type: PRO_CLEAR_ACL_STATS_INIT,
  payload: payload,
});

export const clearAclStatsFail = (payload) => ({
  type: PRO_CLEAR_ACL_STATS_FAIL,
  payload: payload,
});

export const clearAclStatsData = (payload) => ({
  type: PRO_CLEAR_ACL_STATS_DATA,
  payload: payload,
});

export const clearAclStatsSuccess = (payload) => ({
  type: PRO_CLEAR_ACL_STATS_SUCCESS,
  payload: payload,
});

export const getAclStatsData = (StatsParams) => ({
  type: PRO_GET_ACL_STATS_DATA,
  payload: StatsParams,
});

// DELETE ACL RULE

export const deleteAclRuleInit = () => ({
  type: PRO_DELETE_ACL_RULE_INIT,
});

export const deleteAclRuleSuccess = (data) => ({
  type: PRO_DELETE_ACL_RULE_SUCCESS,
  payload: data,
});

export const deleteAclRuleFail = (error) => ({
  type: PRO_DELETE_ACL_RULE_FAIL,
  payload: error,
});

export const deleteAclRuleData = (data) => ({
  type: PRO_DELETE_ACL_RULE_DATA,
  payload: data,
});

// UPDATE ACL RULE

export const updateAclRuleInit = () => ({
  type: PRO_UPDATE_ACL_RULE_INIT,
});

export const updateAclRuleSuccess = (data) => ({
  type: PRO_UPDATE_ACL_RULE_SUCCESS,
  payload: data,
});

export const updateAclRuleFail = (error) => ({
  type: PRO_UPDATE_ACL_RULE_FAIL,
  payload: error,
});

export const updateAclRuleData = (ruleparams) => ({
  type: PRO_UPDATE_ACL_RULE_DATA,
  payload: ruleparams,
});

// Action
// get actions
export const getActionInit = () => ({
  type: PRO_GET_ACTION_INIT,
});

export const getActionSuccess = (data) => ({
  type: PRO_GET_ACTION_SUCCESS,
  payload: data,
});

export const getActionFail = (error) => ({
  type: PRO_GET_ACTION_FAIL,
  payload: error,
});

export const getActionData = (data) => ({
  type: PRO_GET_ACTION_DATA,
  payload: data,
});

export const getActionInitById = () => ({
  type: PRO_GET_ACTION_INIT_ID,
});

export const getActionSuccessById = (data) => ({
  type: PRO_GET_ACTION_SUCCESS_ID,
  payload: data,
});

export const getActionFailById = (error) => ({
  type: PRO_GET_ACTION_FAIL_ID,
  payload: error,
});

export const getActionDataById = (data) => ({
  type: PRO_GET_ACTION_DATA_ID,
  payload: data,
});

// create actions
export const createActionInit = () => ({
  type: PRO_CREATE_ACTION_INIT,
});

export const createActionSuccess = (data) => ({
  type: PRO_CREATE_ACTION_SUCCESS,
  payload: data,
});

export const createActionFail = (error) => ({
  type: PRO_CREATE_ACTION_FAIL,
  payload: error,
});

export const createActionData = (data) => ({
  type: PRO_CREATE_ACTION_DATA,
  payload: data,
});
export const createActionReset = () => ({
  type: PRO_RESET_CREATE_ACTION,
});

// update actions
export const updateActionInit = () => ({
  type: PRO_UPDATE_ACTION_INIT,
});

export const updateActionSuccess = (data) => ({
  type: PRO_UPDATE_ACTION_SUCCESS,
  payload: data,
});

export const updateActionFail = (error) => ({
  type: PRO_UPDATE_ACTION_FAIL,
  payload: error,
});

export const updateActionData = (data) => ({
  type: PRO_UPDATE_ACTION_DATA,
  payload: data,
});

// delete actions
export const deleteActionInit = () => ({
  type: PRO_DELETE_ACTION_INIT,
});

export const deleteActionSuccess = (data) => ({
  type: PRO_DELETE_ACTION_SUCCESS,
  payload: data,
});

export const deleteActionFail = (error) => ({
  type: PRO_DELETE_ACTION_FAIL,
  payload: error,
});

export const deleteActionData = (data) => ({
  type: PRO_DELETE_ACTION_DATA,
  payload: data,
});

// get group
export const getGroupInit = () => ({
  type: PRO_GET_GROUP_INIT,
});

export const getGroupSuccess = (data) => ({
  type: PRO_GET_GROUP_SUCCESS,
  payload: data,
});

export const getGroupFail = (error) => ({
  type: PRO_GET_GROUP_FAIL,
  payload: error,
});

export const getGroupData = (data) => ({
  type: PRO_GET_GROUP_DATA,
  payload: data,
});

export const getGroupRuleInit = () => ({
  type: PRO_GET_GROUP_RULE_INIT,
});

export const getGroupRuleSuccess = (data) => ({
  type: PRO_GET_GROUP_RULE_SUCCESS,
  payload: data,
});

export const getGroupRuleFail = (error) => ({
  type: PRO_GET_GROUP_RULE_FAIL,
  payload: error,
});

export const getGroupRuleData = (data) => ({
  type: PRO_GET_GROUP_RULE_DATA,
  payload: data,
});

// Group Priority
export const getGroupPriorityInit = () => ({
  type: PRO_GET_GROUP_PRIORITY_INIT,
});

export const getGroupPrioritySuccess = (data) => ({
  type: PRO_GET_GROUP_PRIORITY_SUCCESS,
  payload: data,
});

export const getGroupPriorityFail = (error) => ({
  type: PRO_GET_GROUP_PRIORITY_FAIL,
  payload: error,
});

export const getGroupPriorityData = (data) => ({
  type: PRO_GET_GROUP_PRIORITY_DATA,
  payload: data,
});

// Group rule data by id
export const getGroupRuleByIdInit = () => ({
  type: PRO_GET_GROUP_RULE_BY_ID_INIT,
});

export const getGroupRuleByIdSuccess = (data) => ({
  type: PRO_GET_GROUP_RULE_BY_ID_SUCCESS,
  payload: data,
});

export const getGroupRuleByIdFail = (error) => ({
  type: PRO_GET_GROUP_RULE_BY_ID_FAIL,
  payload: error,
});

export const getGroupRuleByIdData = (data) => ({
  type: PRO_GET_GROUP_RULE_BY_ID_DATA,
  payload: data,
});

// Rule 2 action
export const getRule2actionInit = () => ({
  type: PRO_GET_RULE2ACTION_INIT,
});

export const getRule2actionSuccess = (data) => ({
  type: PRO_GET_RULE2ACTION_SUCCESS,
  payload: data,
});

export const getRule2actionFail = (error) => ({
  type: PRO_GET_RULE2ACTION_FAIL,
  payload: error,
});

export const getRule2actionData = (data) => ({
  type: PRO_GET_RULE2ACTION_DATA,
  payload: data,
});

// Ingress Configuration

export const getIngressConfigInit = () => ({
  type: PRO_GET_INGRESS_CONFIG_INIT,
});

export const getIngressConfigSuccess = (data) => ({
  type: PRO_GET_INGRESS_CONFIG_SUCCESS,
  payload: data,
});

export const getIngressConfigFail = (error) => ({
  type: PRO_GET_INGRESS_CONFIG_FAIL,
  payload: error,
});

export const getIngressConfigData = (data) => ({
  type: PRO_GET_INGRESS_CONFIG_DATA,
  payload: data,
});

// Ingress Stats

export const getIngressStatsInit = () => ({
  type: PRO_GET_INGRESS_STATS_INIT,
});

export const getIngressStatsSuccess = (data) => ({
  type: PRO_GET_INGRESS_STATS_SUCCESS,
  payload: data,
});

export const getIngressStatsFail = (error) => ({
  type: PRO_GET_INGRESS_STATS_FAIL,
  payload: error,
});

export const getIngressStatsData = (data) => ({
  type: PRO_GET_INGRESS_STATS_DATA,
  payload: data,
});
