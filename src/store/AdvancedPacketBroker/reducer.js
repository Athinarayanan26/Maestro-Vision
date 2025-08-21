import {
  // Get Device list
  PRO_GET_DEVICE_LIST_SUCCESS,
  PRO_GET_DEVICE_LIST_FAIL,
  // Get System Info
  PRO_GET_SYSTEM_INFO_SUCCESS,
  PRO_GET_SYSTEM_INFO_FAIL,
  // Get SFOW CONFIG
  PRO_GET_SFLOW_CONFIG_SUCCESS,
  PRO_GET_SFLOW_CONFIG_FAIL,
  // Get SFOW STAT
  PRO_GET_SFLOW_STAT_SUCCESS,
  PRO_GET_SFLOW_STAT_FAIL,
  // Get NETFLOW CONFIG
  PRO_GET_NETFLOW_CONFIG_SUCCESS,
  PRO_GET_NETFLOW_CONFIG_FAIL,
  // Get NETFOW STAT
  PRO_GET_NETFLOW_STAT_DATA,
  PRO_GET_NETFLOW_STAT_SUCCESS,
  PRO_GET_NETFLOW_STAT_FAIL,

  // Get INTERFACE CONFIG
  PRO_GET_INTERFACE_CONFIG_SUCCESS,
  PRO_GET_INTERFACE_CONFIG_FAIL,
  // Set INTERFACE CONFIG
  PRO_SET_INTERFACE_CONFIG_INIT,
  PRO_SET_INTERFACE_CONFIG_SUCCESS,
  PRO_SET_INTERFACE_CONFIG_FAIL,
  // Get INTERFACE STAT
  PRO_GET_INTERFACE_STAT_SUCCESS,
  PRO_GET_INTERFACE_STAT_FAIL,

  // Get INTERFACE PHY
  PRO_GET_INTERFACE_PHY_DATA,
  PRO_GET_INTERFACE_PHY_SUCCESS,
  PRO_GET_INTERFACE_PHY_FAIL,

  // Get FLOWREGEX CONFIG
  PRO_GET_FLOWREGEX_CONFIG_SUCCESS,
  PRO_GET_FLOWREGEX_CONFIG_FAIL,

  // Get FLOWREGEX CONFIG
  PRO_GET_FLOWREGEX_STAT_SUCCESS,
  PRO_GET_FLOWREGEX_STAT_FAIL,

  // Get ACL config
  PRO_GET_ACL_CONFIG_INIT,
  PRO_GET_ACL_CONFIG_SUCCESS,
  PRO_GET_ACL_CONFIG_FAIL,
  // Add ACL Rule
  PRO_ADD_ACL_RULE_INIT,
  PRO_ADD_ACL_RULE_SUCCESS,
  PRO_ADD_ACL_RULE_FAIL,
  // Get ACL Rule
  PRO_GET_ACL_RULE_INIT,
  PRO_GET_ACL_RULE_SUCCESS,
  PRO_GET_ACL_RULE_FAIL,
  // Get ACL Stats
  PRO_GET_ACL_STATS_INIT,
  PRO_GET_ACL_STATS_SUCCESS,
  PRO_GET_ACL_STATS_FAIL,
  // DELETE ACL Rule
  PRO_DELETE_ACL_RULE_INIT,
  PRO_DELETE_ACL_RULE_SUCCESS,
  PRO_DELETE_ACL_RULE_FAIL,
  // update ACL Rule
  PRO_UPDATE_ACL_RULE_INIT,
  PRO_UPDATE_ACL_RULE_SUCCESS,
  PRO_UPDATE_ACL_RULE_FAIL,
  PRO_GET_NETFLOW_CONFIG_DATA,
  // get action list
  PRO_GET_ACTION_INIT,
  PRO_GET_ACTION_SUCCESS,
  PRO_GET_ACTION_FAIL,
  // create action list
  PRO_CREATE_ACTION_INIT,
  PRO_CREATE_ACTION_SUCCESS,
  PRO_CREATE_ACTION_FAIL,
  // update action list
  PRO_UPDATE_ACTION_INIT,
  PRO_UPDATE_ACTION_SUCCESS,
  PRO_UPDATE_ACTION_FAIL,
  // delete action list
  PRO_DELETE_ACTION_INIT,
  PRO_DELETE_ACTION_SUCCESS,
  PRO_DELETE_ACTION_FAIL,
  // get group list
  PRO_GET_GROUP_INIT,
  PRO_GET_GROUP_SUCCESS,
  PRO_GET_GROUP_FAIL,
  // get RULE 2ACTION list
  PRO_GET_RULE2ACTION_INIT,
  PRO_GET_RULE2ACTION_SUCCESS,
  PRO_GET_RULE2ACTION_FAIL,
  // get Ingress group list
  PRO_GET_INGRESS_CONFIG_INIT,
  PRO_GET_INGRESS_CONFIG_SUCCESS,
  PRO_GET_INGRESS_CONFIG_FAIL,
  // get Ingress stats list
  PRO_GET_INGRESS_STATS_INIT,
  PRO_GET_INGRESS_STATS_SUCCESS,
  PRO_GET_INGRESS_STATS_FAIL,
  PRO_GET_ACTION_SUCCESS_ID,
  PRO_GET_ACTION_INIT_ID,
  PRO_GET_ACTION_FAIL_ID,
  PRO_GET_GROUP_RULE_FAIL,
  PRO_GET_GROUP_RULE_SUCCESS,
  PRO_GET_GROUP_RULE_INIT,
  PRO_GET_GROUP_RULE_BY_ID_FAIL,
  PRO_GET_GROUP_RULE_BY_ID_SUCCESS,
  PRO_GET_GROUP_RULE_BY_ID_INIT,
  PRO_GET_INTERFACE_INTFCONFIG_SUCCESS,
  PRO_GET_INTERFACE_INTFCONFIG_FAIL,
  PRO_GET_INTERFACE_INTFCONFIG_INIT,
  PRO_GET_INTERFACE_INTFINFO_INIT,
  PRO_GET_INTERFACE_INTFINFO_SUCCESS,
  PRO_GET_INTERFACE_INTFINFO_FAIL,
  PRO_GET_GROUP_PRIORITY_INIT,
  PRO_GET_GROUP_PRIORITY_SUCCESS,
  PRO_GET_GROUP_PRIORITY_FAIL,
  PRO_RESET_CREATE_ACTION,
  PRO_CLEAR_ACL_STATS_INIT,
  PRO_CLEAR_ACL_STATS_FAIL,
  PRO_CLEAR_ACL_STATS_SUCCESS,
} from "./actionTypes";

const INIT_STATE = {
  pro_getdevicelist: [],
  pro_getsysteminfo: [],
  pro_getsflowconfig: [],
  pro_getsflowstat: [],
  pro_getnetflowconfig: [],
  pro_getnetflowstat: [],
  pro_getinterfaceconfig: [],
  pro_setinterfaceconfig: [],
  pro_getinterfacestat: [],
  pro_getinterfacestatus: [],
  pro_getinterfaceinitconfig: {},
  pro_getinterfaceinitconfigLoading: false,
  pro_getinterfaceinitinfo: {},
  pro_getinterfaceinitinfoLoading: false,
  pro_getflowregexconfig: [],
  pro_getflowregexstat: [],
  pro_getinterfacephy: [],
  pro_getnetflowconfigLoading: false,
  pro_getinterfacephyLoading: false,
  pro_getnetflowstatLoading: false,
  pro_getacldata: [],
  pro_addaclruledata: [],
  pro_getaclruledata: [],
  pro_aclStatsLoading: false,
  pro_aclClearStatsLoading: false,
  pro_getaclstatsdata: [],
  pro_getactiondata: [],
  pro_getActionLoading: false,
  pro_getactiondatabyid: {},
  pro_updateactiondata: [],
  pro_createactiondata: [],
  pro_deleteactiondata: [],
  pro_deleteaclruledata: [],
  pro_getgroupdata: [],
  pro_getgroupruledata: [],
  pro_getgroupPriorityData: [],
  pro_groupLoading: true,
  pro_groupRuleByIdLoading: true,
  pro_getgroupRuleByIddata: [],
  pro_getrule2actiondata: [],
  pro_getingressgroupdata: [],
  pro_getingressstatsdata: [],
  error: {},
};

const AdvancedPP_reducer = (state = INIT_STATE, action) => {
  switch (action.type) {
    // Device list
    case PRO_GET_DEVICE_LIST_SUCCESS:
      return {
        ...state,
        pro_getdevicelist: action.payload,
      };

    case PRO_GET_DEVICE_LIST_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    // System info
    case PRO_GET_SYSTEM_INFO_SUCCESS:
      return {
        ...state,
        pro_getsysteminfo: action.payload,
      };

    case PRO_GET_SYSTEM_INFO_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    // sflow config
    case PRO_GET_SFLOW_CONFIG_SUCCESS:
      return {
        ...state,
        pro_getsflowconfig: action.payload,
      };

    case PRO_GET_SFLOW_CONFIG_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    // sflow stat
    case PRO_GET_SFLOW_STAT_SUCCESS:
      return {
        ...state,
        pro_getsflowstat: action.payload,
      };

    case PRO_GET_SFLOW_STAT_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    // netflow config
    case PRO_GET_NETFLOW_CONFIG_DATA:
      return {
        ...state,
        pro_getnetflowconfigLoading: true,
      };
    case PRO_GET_NETFLOW_CONFIG_SUCCESS:
      return {
        ...state,
        pro_getnetflowconfigLoading: false,
        pro_getnetflowconfig: action.payload,
      };

    case PRO_GET_NETFLOW_CONFIG_FAIL:
      return {
        ...state,
        pro_getnetflowconfigLoading: false,
        error: action.payload,
      };

    // netflow stat
    case PRO_GET_NETFLOW_STAT_DATA:
      return {
        ...state,
        pro_getnetflowstatLoading: true,
      };
    case PRO_GET_NETFLOW_STAT_SUCCESS:
      return {
        ...state,
        pro_getnetflowstatLoading: false,
        pro_getnetflowstat: action.payload,
      };

    case PRO_GET_NETFLOW_STAT_FAIL:
      return {
        ...state,
        pro_getnetflowstatLoading: false,
        error: action.payload,
      };
    // interface config
    case PRO_GET_INTERFACE_CONFIG_SUCCESS:
      return {
        ...state,
        pro_getinterfaceconfig: action.payload,
      };

    case PRO_GET_INTERFACE_CONFIG_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    // set interface config
    case PRO_SET_INTERFACE_CONFIG_INIT:
      return {
        ...state,
        pro_interfaceLoading: true,
      };
    case PRO_SET_INTERFACE_CONFIG_SUCCESS:
      return {
        ...state,
        pro_interfaceLoading: false,
        pro_setinterfaceconfig: action.payload,
      };

    case PRO_SET_INTERFACE_CONFIG_FAIL:
      return {
        ...state,
        pro_interfaceLoading: false,
        error: action.payload,
      };
    // interface stat
    case PRO_GET_INTERFACE_STAT_SUCCESS:
      return {
        ...state,
        pro_getinterfacestat: action.payload,
      };

    case PRO_GET_INTERFACE_STAT_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    // interface init config
    case PRO_GET_INTERFACE_INTFCONFIG_INIT:
      return {
        ...state,
        pro_getinterfaceinitconfigLoading: true,
      };
    case PRO_GET_INTERFACE_INTFCONFIG_SUCCESS:
      return {
        ...state,
        pro_getinterfaceinitconfigLoading: false,
        pro_getinterfaceinitconfig: action.payload,
      };
    case PRO_GET_INTERFACE_INTFCONFIG_FAIL:
      return {
        ...state,
        pro_getinterfaceinitconfigLoading: false,
        error: action.payload,
      };

    // interface init info
    case PRO_GET_INTERFACE_INTFINFO_INIT:
      return {
        ...state,
        pro_getinterfaceinitinfoLoading: true,
      };
    case PRO_GET_INTERFACE_INTFINFO_SUCCESS:
      return {
        ...state,
        pro_getinterfaceinitinfoLoading: false,
        pro_getinterfaceinitinfo: action.payload,
      };
    case PRO_GET_INTERFACE_INTFINFO_FAIL:
      return {
        ...state,
        pro_getinterfaceinitinfoLoading: false,
        error: action.payload,
      };

    // interface phy
    case PRO_GET_INTERFACE_PHY_DATA:
      return {
        ...state,
        pro_getinterfacephyLoading: true,
      };
    case PRO_GET_INTERFACE_PHY_SUCCESS:
      return {
        ...state,
        pro_getinterfacephy: action.payload,
        pro_getinterfacephyLoading: false,
      };

    case PRO_GET_INTERFACE_PHY_FAIL:
      return {
        ...state,
        error: action.payload,
        pro_getinterfacephyLoading: false,
      };

    // flowregex config
    case PRO_GET_FLOWREGEX_CONFIG_SUCCESS:
      return {
        ...state,
        pro_getflowregexconfig: action.payload,
      };

    case PRO_GET_FLOWREGEX_CONFIG_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    // flowregex stat
    case PRO_GET_FLOWREGEX_STAT_SUCCESS:
      return {
        ...state,
        pro_getflowregexstat: action.payload,
      };

    case PRO_GET_FLOWREGEX_STAT_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    // ACL configuration

    case PRO_GET_ACL_CONFIG_INIT:
      return {
        ...state,
        //pro_aclLoading: true,
      };

    case PRO_GET_ACL_CONFIG_SUCCESS:
      return {
        ...state,
        //pro_aclLoading: false,
        pro_getacldata: action.payload,
      };
    case PRO_GET_ACL_CONFIG_FAIL:
      return {
        ...state,
        //pro_aclLoading: false,
        error: action.payload,
      };

    // ACL add rule

    case PRO_ADD_ACL_RULE_INIT:
      return {
        ...state,
        pro_aclLoading: true,
      };

    case PRO_ADD_ACL_RULE_SUCCESS:
      return {
        ...state,
        pro_aclLoading: false,
        pro_addaclruledata: action.payload,
      };
    case PRO_ADD_ACL_RULE_FAIL:
      return {
        ...state,
        pro_aclLoading: false,
        error: action.payload,
      };

    // ACL get rule by group id

    case PRO_GET_ACL_RULE_INIT:
      return {
        ...state,
        //pro_aclLoading: true,
      };

    case PRO_GET_ACL_RULE_SUCCESS:
      return {
        ...state,
        //pro_aclLoading: false,
        pro_getaclruledata: action.payload,
      };
    case PRO_GET_ACL_RULE_FAIL:
      return {
        ...state,
        //pro_aclLoading: false,
        error: action.payload,
      };

    // ACL get stats by group id

    case PRO_GET_ACL_STATS_INIT:
      return {
        ...state,
        pro_aclStatsLoading: true,
      };

    case PRO_GET_ACL_STATS_SUCCESS:
      return {
        ...state,
        pro_aclStatsLoading: false,
        pro_getaclstatsdata: action.payload,
      };
    case PRO_GET_ACL_STATS_FAIL:
      return {
        ...state,
        pro_aclStatsLoading: false,
        error: action.payload,
      };

    case PRO_CLEAR_ACL_STATS_INIT:
      return {
        ...state,
        pro_aclClearStatsLoading: true,
      };
    case PRO_CLEAR_ACL_STATS_FAIL:
      return {
        ...state,
        pro_aclClearStatsLoading: false,
      };
    case PRO_CLEAR_ACL_STATS_SUCCESS:
      return {
        ...state,
        pro_aclClearStatsLoading: false,
        error: action.payload,
      };

    // ACL delete rule by group id

    case PRO_DELETE_ACL_RULE_INIT:
      return {
        ...state,
        pro_aclLoading: true,
      };

    case PRO_DELETE_ACL_RULE_SUCCESS:
      return {
        ...state,
        pro_aclLoading: false,
        pro_getaclruledata: action.payload,
      };
    case PRO_DELETE_ACL_RULE_FAIL:
      return {
        ...state,
        pro_aclLoading: false,
        error: action.payload,
      };

    // ACL update rule by group id

    case PRO_UPDATE_ACL_RULE_INIT:
      return {
        ...state,
        //pro_aclLoading: true,
      };

    case PRO_UPDATE_ACL_RULE_SUCCESS:
      return {
        ...state,
        //pro_aclLoading: false,
        pro_getaclruledata: action.payload,
      };
    case PRO_UPDATE_ACL_RULE_FAIL:
      return {
        ...state,
        //pro_aclLoading: false,
        error: action.payload,
      };

    // action

    case PRO_GET_ACTION_INIT:
      return {
        ...state,
        pro_actionLoading: true,
      };

    case PRO_GET_ACTION_SUCCESS:
      return {
        ...state,
        pro_actionLoading: false,
        pro_getactiondata: action.payload,
      };
    case PRO_GET_ACTION_FAIL:
      return {
        ...state,
        pro_actionLoading: false,
        error: action.payload,
      };

    case PRO_GET_ACTION_INIT_ID:
      return {
        ...state,
        pro_getActionLoading: true,
      };

    case PRO_GET_ACTION_SUCCESS_ID:
      return {
        ...state,
        pro_getActionLoading: false,
        pro_getactiondatabyid: action.payload,
      };
    case PRO_GET_ACTION_FAIL_ID:
      return {
        ...state,
        pro_getActionLoading: false,
        error: action.payload,
      };

    // create action

    case PRO_CREATE_ACTION_INIT:
      return {
        ...state,
        pro_actionLoading: true,
        pro_createactiondata: undefined,
      };
    case PRO_RESET_CREATE_ACTION:
      return {
        ...state,
        pro_createactiondata: undefined,
      };
    case PRO_CREATE_ACTION_SUCCESS:
      return {
        ...state,
        pro_actionLoading: false,
        pro_createactiondata: action.payload,
      };
    case PRO_CREATE_ACTION_FAIL:
      return {
        ...state,
        pro_actionLoading: false,
        pro_createactiondata: undefined,
        error: action.payload,
      };
    // update action

    case PRO_UPDATE_ACTION_INIT:
      return {
        ...state,
        pro_actionLoading: true,
      };

    case PRO_UPDATE_ACTION_SUCCESS:
      return {
        ...state,
        pro_actionLoading: false,
        pro_updateactiondata: action.payload,
      };
    case PRO_UPDATE_ACTION_FAIL:
      return {
        ...state,
        pro_actionLoading: false,
        error: action.payload,
      };

    // delete action

    case PRO_DELETE_ACTION_INIT:
      return {
        ...state,
        pro_actionLoading: true,
      };

    case PRO_DELETE_ACTION_SUCCESS:
      return {
        ...state,
        pro_actionLoading: false,
        pro_deleteactiondata: action.payload,
      };
    case PRO_DELETE_ACTION_FAIL:
      return {
        ...state,
        pro_actionLoading: false,
        error: action.payload,
      };
    // Group
    case PRO_GET_GROUP_INIT:
      return {
        ...state,
        pro_groupLoading: true,
      };

    case PRO_GET_GROUP_SUCCESS:
      return {
        ...state,
        pro_groupLoading: false,
        pro_getgroupdata: action.payload,
      };
    case PRO_GET_GROUP_FAIL:
      return {
        ...state,
        pro_groupLoading: false,
        error: action.payload,
      };

    case PRO_GET_GROUP_RULE_INIT:
      return {
        ...state,
        pro_groupLoading: true,
      };

    case PRO_GET_GROUP_RULE_SUCCESS:
      return {
        ...state,
        pro_groupLoading: false,
        pro_getgroupruledata: action.payload,
      };
    case PRO_GET_GROUP_RULE_FAIL:
      return {
        ...state,
        pro_groupLoading: false,
        error: action.payload,
      };

    case PRO_GET_GROUP_PRIORITY_INIT:
      return {
        ...state,
        pro_groupLoading: true,
      };

    case PRO_GET_GROUP_PRIORITY_SUCCESS:
      return {
        ...state,
        pro_groupLoading: false,
        pro_getgroupPriorityData: action.payload,
      };
    case PRO_GET_GROUP_PRIORITY_FAIL:
      return {
        ...state,
        pro_groupLoading: false,
        error: action.payload,
      };

    // rule BY ID

    case PRO_GET_GROUP_RULE_BY_ID_INIT:
      return {
        ...state,
        pro_groupRuleByIdLoading: true,
      };

    case PRO_GET_GROUP_RULE_BY_ID_SUCCESS:
      return {
        ...state,
        pro_groupRuleByIdLoading: false,
        pro_getgroupRuleByIddata: action.payload,
      };
    case PRO_GET_GROUP_RULE_BY_ID_FAIL:
      return {
        ...state,
        pro_groupRuleByIdLoading: false,
        error: action.payload,
      };

    // rule2action
    case PRO_GET_RULE2ACTION_INIT:
      return {
        ...state,
        pro_rule2actioinLoading: true,
        pro_getrule2actiondata: [],
      };

    case PRO_GET_RULE2ACTION_SUCCESS:
      return {
        ...state,
        pro_rule2actioinLoading: false,
        pro_getrule2actiondata: action.payload,
      };
    case PRO_GET_RULE2ACTION_FAIL:
      return {
        ...state,
        pro_rule2actioinLoading: false,
        error: action.payload,
      };

    // Get Ingress Group config
    case PRO_GET_INGRESS_CONFIG_INIT:
      return {
        ...state,
        pro_ingressgroupLoading: true,
      };

    case PRO_GET_INGRESS_CONFIG_SUCCESS:
      return {
        ...state,
        pro_ingressgroupLoading: false,
        pro_getingressgroupdata: action.payload,
      };
    case PRO_GET_INGRESS_CONFIG_FAIL:
      return {
        ...state,
        pro_ingressgroupLoading: false,
        error: action.payload,
      };

    // Get Ingress Stats config
    case PRO_GET_INGRESS_STATS_INIT:
      return {
        ...state,
        pro_ingressgroupLoading: true,
      };

    case PRO_GET_INGRESS_STATS_SUCCESS:
      return {
        ...state,
        pro_ingressgroupLoading: false,
        pro_getingressstatsdata: action.payload,
      };
    case PRO_GET_INGRESS_STATS_FAIL:
      return {
        ...state,
        pro_ingressgroupLoading: false,
        error: action.payload,
      };

    default:
      return {
        ...state,
        pro_interfaceLoading: undefined,
        pro_aclLoading: undefined,
        pro_actionLoading: undefined,
        pro_groupLoading: undefined,
        pro_getnetflowstatLoading: undefined,
        pro_getnetflowconfigLoading: undefined,
        pro_rule2actioinLoading: undefined,
        pro_ingressgroupLoading: undefined,
      };
  }
};

export default AdvancedPP_reducer;
