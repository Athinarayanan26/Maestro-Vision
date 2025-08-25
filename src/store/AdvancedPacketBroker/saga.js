import {
  takeEvery,
  put,
  call,
  all,
  fork,
  takeLatest,
} from "redux-saga/effects";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

// Login Redux States
import {
  PRO_GET_SYSTEM_INFO_DATA,
  PRO_GET_SFLOW_CONFIG_DATA,
  PRO_GET_SFLOW_STAT_DATA,
  PRO_GET_NETFLOW_CONFIG_DATA,
  PRO_GET_NETFLOW_STAT_DATA,
  PRO_GET_INTERFACE_CONFIG_DATA,
  PRO_SET_INTERFACE_CONFIG_DATA,
  PRO_GET_INTERFACE_STAT_DATA,
  PRO_GET_INTERFACE_PHY_DATA,
  PRO_GET_FLOWREGEX_CONFIG_DATA,
  PRO_GET_FLOWREGEX_STAT_DATA,
  PRO_GET_ACL_CONFIG_DATA,
  PRO_ADD_ACL_RULE_DATA,
  PRO_GET_ACL_RULE_DATA,
  PRO_DELETE_ACL_RULE_DATA,
  PRO_UPDATE_ACL_RULE_DATA,
  PRO_GET_ACTION_DATA,
  PRO_CREATE_ACTION_DATA,
  PRO_UPDATE_ACTION_DATA,
  PRO_DELETE_ACTION_DATA,
  PRO_GET_GROUP_DATA,
  PRO_GET_GROUP_RULE_DATA,
  PRO_GET_RULE2ACTION_DATA,
  PRO_GET_INGRESS_CONFIG_DATA,
  PRO_GET_INGRESS_STATS_DATA,
  PRO_GET_ACTION_DATA_ID,
  PRO_GET_GROUP_RULE_BY_ID_DATA,
  PRO_GET_INTERFACE_INTFCONFIG_DATA,
  PRO_GET_INTERFACE_INTFINFO_DATA,
  PRO_GET_ACL_STATS_DATA,
  PRO_GET_GROUP_PRIORITY_DATA,
  PRO_CLEAR_ACL_STATS_DATA,
} from "./actionTypes";
import {
  // Device list
  getDeviceListSuccess,
  getDeviceListFail,
  // System info
  getSystemInfoSuccess,
  getSystemInfoFail,
  // SLFOW CONFIG
  getSflowConfigSuccess,
  getSflowConfigFail,
  // SLFOW STAT
  getSflowStatSuccess,
  getSflowStatFail,

  // NETFLOW CONFIG
  getNetflowConfigSuccess,
  getNetflowConfigFail,
  // NETFLOW STAT
  getNetflowStatSuccess,
  getNetflowStatFail,

  // INTERFACE CONFIG
  getInterfacesConfigSuccess,
  getInterfacesConfigFail,
  // SET INTERFACE CONFIG
  setInterfacesConfigInit,
  setInterfacesConfigSuccess,
  setInterfacesConfigFail,
  // INTERFACE STAT
  getInterfacesStatSuccess,
  getInterfacesStatFail,
  // INTERFACE STATUS
  getInterfacesStatusSuccess,
  // INTERFACE PHY
  getInterfacesPhySuccess,
  getInterfacesPhyFail,
  // FLOWREGEX CONFIG
  getFlowregexConfigSuccess,
  getFlowregexConfigFail,
  // FLOWREGEX STAT
  getFlowregexStatSuccess,
  getFlowregexStatFail,
  // ACL
  getAclConfigInit,
  getAclConfigSuccess,
  getAclConfigFail,
  // ADD ACL
  addAclRuleInit,
  addAclRuleSuccess,
  addAclRuleFail,
  // GET ACL RULE
  getAclRuleInit,
  getAclRuleSuccess,
  getAclRuleFail,
  // DELETE ACL RULE
  deleteAclRuleInit,
  deleteAclRuleSuccess,
  deleteAclRuleFail,
  // UPDATE ACL RULE
  updateAclRuleInit,
  updateAclRuleSuccess,
  updateAclRuleFail,
  // GET ACTION LIST
  getActionInit,
  getActionSuccess,
  getActionFail,
  // CREATE ACTION LIST
  createActionInit,
  createActionSuccess,
  createActionFail,
  // UPDATE ACTION LIST
  updateActionInit,
  updateActionSuccess,
  updateActionFail,
  // Delete ACTION LIST
  deleteActionInit,
  deleteActionSuccess,
  deleteActionFail,

  // GET GROUP LIST
  getGroupInit,
  getGroupSuccess,
  getGroupFail,
  // GET Rule2action LIST
  getRule2actionInit,
  getRule2actionSuccess,
  getRule2actionFail,

  // GET INGRESS CONFIG LIST
  getIngressConfigInit,
  getIngressConfigSuccess,
  getIngressConfigFail,
  // GET INGRESS STATS LIST
  getIngressStatsInit,
  getIngressStatsSuccess,
  getIngressStatsFail,
  getActionInitById,
  getActionSuccessById,
  getActionFailById,
  getGroupRuleInit,
  getGroupRuleSuccess,
  getGroupRuleFail,
  getGroupRuleByIdFail,
  getGroupRuleByIdSuccess,
  getGroupRuleByIdInit,
  getInterfacesInitConfigSuccess,
  getInterfacesInitConfigFail,
  getInterfacesInitConfigInit,
  getInterfacesInitInfoInit,
  getInterfacesInitInfoSuccess,
  getInterfacesInitInfoFail,
  getAclStatsInit,
  getAclStatsSuccess,
  getAclStatsFail,
  getGroupPriorityInit,
  getGroupPrioritySuccess,
  getGroupPriorityFail,
  clearAclStatsInit,
  clearAclStatsFail,
  clearAclStatsSuccess,
} from "./action";

import {
  pro_get_system_info,
  pro_get_device_list,
  pro_get_sflow_config,
  pro_get_sflow_stat,
  pro_get_netflow_config,
  pro_get_netflow_stat,
  pro_get_interface_config,
  pro_set_interface_config,
  pro_get_interface_stat,
  pro_get_flowregex_config,
  pro_get_flowregex_stat,
  pro_get_interface_phy,
  PRO_GET_ACL_DATA,
  PRO_ADD_ACL,
  pro_get_acl_rule,
  pro_update_acl_rule,
  pro_delete_acl_rule,
  pro_get_action_list,
  pro_get_action_by_id,
  pro_create_action_list,
  pro_update_action_list,
  pro_delete_action_list,
  pro_get_group_list,
  pro_get_rule2action_list,
  pro_get_ingress_config_list,
  pro_get_ingress_stats_list,
  pro_get_group_rule_list,
  pro_get_acl_rule_by_id,
  pro_get_interface_init_config,
  pro_get_interface_initinfo,
  pro_get_acl_stats,
  pro_get_group_priority_lists,
  pro_clearAclStats,
} from "../../helpers/backend_helper";

// Device list
function* fetchDeviceList() {
  try {
    const response = yield call(pro_get_device_list);
    yield put(getDeviceListSuccess(response));
  } catch (error) {
    yield put(getDeviceListFail(error));
  }
}
// System info
function* onProGetSystemInfo({ payload: data }) {
  try {
    const response = yield call(pro_get_system_info, { deviceId: data });
    yield put(getSystemInfoSuccess(response));
  } catch (error) {
    yield put(getSystemInfoFail(error));
  }
}
export function* watchProSystemInfo() {
  yield takeEvery(PRO_GET_SYSTEM_INFO_DATA, onProGetSystemInfo);
}

// sflow config
function* onProGetSflowConfig({ payload: data }) {
  try {
    const response = yield call(pro_get_sflow_config, { deviceId: data });
    yield put(getSflowConfigSuccess(response));
  } catch (error) {
    yield put(getSflowConfigFail(error));
  }
}
export function* watchProSflowConfig() {
  yield takeEvery(PRO_GET_SFLOW_CONFIG_DATA, onProGetSflowConfig);
}
// sflow stat
function* onProGetSflowStat({ payload: data }) {
  try {
    const response = yield call(pro_get_sflow_stat, { deviceId: data });
    yield put(getSflowStatSuccess(response));
  } catch (error) {
    yield put(getSflowStatFail(error));
  }
}
export function* watchProSflowStat() {
  yield takeEvery(PRO_GET_SFLOW_STAT_DATA, onProGetSflowStat);
}

// netflow config
function* onProGetNetflowConfig({ payload: data }) {
  try {
    const response = yield call(pro_get_netflow_config, { deviceId: data });
    yield put(getNetflowConfigSuccess(response));
  } catch (error) {
    yield put(getNetflowConfigFail(error));
  }
}
export function* watchProNetflowConfig() {
  yield takeEvery(PRO_GET_NETFLOW_CONFIG_DATA, onProGetNetflowConfig);
}
// netflow stat
function* onProGetNetflowStat({ payload: data }) {
  try {
    const response = yield call(pro_get_netflow_stat, { deviceId: data });
    yield put(getNetflowStatSuccess(response));
  } catch (error) {
    yield put(getNetflowStatFail(error));
  }
}
export function* watchProNetflowStat() {
  yield takeEvery(PRO_GET_NETFLOW_STAT_DATA, onProGetNetflowStat);
}

// interface config
function* onProGetInterfaceConfig({ payload: data }) {
  try {
    const response = yield call(pro_get_interface_config, { deviceId: data });
    yield put(getInterfacesConfigSuccess(response));
  } catch (error) {
    yield put(getInterfacesConfigFail(error));
  }
}
export function* watchProInterfaceConfig() {
  yield takeEvery(PRO_GET_INTERFACE_CONFIG_DATA, onProGetInterfaceConfig);
}

// set interface config
function* onProSetInterfaceConfig({ payload: data }) {
  try {
    yield put(setInterfacesConfigInit());
    const response = yield call(pro_set_interface_config, data);
    yield put(setInterfacesConfigSuccess(response));
    if (response.message !== undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(setInterfacesConfigFail(error));
    if (error !== undefined) {
      toast.error("Status: " + error, { autoClose: 1000 });
    }
  }
}
export function* watchProSetInterfaceConfig() {
  yield takeEvery(PRO_SET_INTERFACE_CONFIG_DATA, onProSetInterfaceConfig);
}
// interface stat
function* onProGetInterfaceStat({ payload: data }) {
  try {
    const response = yield call(pro_get_interface_stat, { deviceId: data });
    yield put(getInterfacesStatSuccess(response));
  } catch (error) {
    yield put(getInterfacesStatFail(error));
  }
}
export function* watchProInterfaceStat() {
  yield takeEvery(PRO_GET_INTERFACE_STAT_DATA, onProGetInterfaceStat);
}

// interface init info
function* onProGetInterfaceInitInfo({ payload: data }) {
  try {
    yield put(getInterfacesInitInfoInit());
    const response = yield call(pro_get_interface_initinfo, data);
    yield put(getInterfacesInitInfoSuccess(response));
  } catch (error) {
    yield put(getInterfacesInitInfoFail(error));
  }
}

export function* watchProInterfaceInitInfo() {
  yield takeEvery(PRO_GET_INTERFACE_INTFINFO_DATA, onProGetInterfaceInitInfo);
}

// interface init config
function* onProGetInterfaceInitConfig({ payload: data }) {
  try {
    yield put(getInterfacesInitConfigInit());
    const response = yield call(pro_get_interface_init_config, data);
    yield put(getInterfacesInitConfigSuccess(response));
  } catch (error) {
    yield put(getInterfacesInitConfigFail(error));
  }
}

export function* watchProInterfaceInitConfig() {
  yield takeEvery(
    PRO_GET_INTERFACE_INTFCONFIG_DATA,
    onProGetInterfaceInitConfig
  );
}

// interface phy
function* onProGetInterfacePhy({ payload: data }) {
  try {
    const response = yield call(pro_get_interface_phy, { deviceId: data });
    yield put(getInterfacesPhySuccess(response));
  } catch (error) {
    yield put(getInterfacesPhyFail(error));
  }
}
export function* watchProInterfacePhy() {
  yield takeEvery(PRO_GET_INTERFACE_PHY_DATA, onProGetInterfacePhy);
}

// flowregex config
function* onProGetFlowregexConfig({ payload: data }) {
  try {
    const response = yield call(pro_get_flowregex_config, { deviceId: data });
    yield put(getFlowregexConfigSuccess(response));
  } catch (error) {
    yield put(getFlowregexConfigFail(error));
  }
}
export function* watchProFlowregexConfig() {
  yield takeEvery(PRO_GET_FLOWREGEX_CONFIG_DATA, onProGetFlowregexConfig);
}
// flowregex config
function* onProGetFlowregexStat({ payload: data }) {
  try {
    const response = yield call(pro_get_flowregex_stat, { deviceId: data });
    yield put(getFlowregexStatSuccess(response));
  } catch (error) {
    yield put(getFlowregexStatFail(error));
  }
}
export function* watchProFlowregexStat() {
  yield takeEvery(PRO_GET_FLOWREGEX_STAT_DATA, onProGetFlowregexStat);
}

// ACL
function* onProGetAclConfig({ payload: data }) {
  try {
    yield put(getAclConfigInit());
    const response = yield call(PRO_GET_ACL_DATA, { deviceId: data });
    yield put(getAclConfigSuccess(response));
    // if (response.message !== undefined) {
    //   toast.success("Status: " + response.message, { autoClose: 1000 });
    // }
  } catch (error) {
    yield put(getAclConfigFail(error));
    // if (error !== undefined) {
    //   toast.error("Status: " + error, { autoClose: 1000 });
    // }
  }
}
export function* watchProAclConfig() {
  yield takeEvery(PRO_GET_ACL_CONFIG_DATA, onProGetAclConfig);
}
// ADD ACL RULE
function* onProAddACLRule({ payload: data }) {
  try {
    yield put(addAclRuleInit());
    const response = yield call(PRO_ADD_ACL, data);
    yield put(addAclRuleSuccess(response));
    if (response.message !== undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(addAclRuleFail(error));
    if (error !== undefined) {
      toast.error("Status: " + error, { autoClose: 1000 });
    }
  }
}
export function* watchProAclRuleData() {
  yield takeEvery(PRO_ADD_ACL_RULE_DATA, onProAddACLRule);
}
// GET ACL RULE
function* onProGetACLRule({ payload: data }) {
  try {
    yield put(getAclRuleInit());
    const response = yield call(pro_get_acl_rule, data);
    yield put(getAclRuleSuccess(response));
    // if (response.message !== undefined) {
    //   toast.success("Status: " + response.message, { autoClose: 1000 });
    // }
  } catch (error) {
    yield put(getAclRuleFail(error));
    // if (error !== undefined) {
    //   toast.error("Status: " + error, { autoClose: 1000 });
    // }
  }
}
export function* watchProGetAclRuleData() {
  yield takeEvery(PRO_GET_ACL_RULE_DATA, onProGetACLRule);
}

// GET ACL STATS
function* onProGetACLStats({ payload: data }) {
  try {
    yield put(getAclStatsInit());
    const response = yield call(pro_get_acl_stats, data);
    yield put(getAclStatsSuccess(response));
  } catch (error) {
    yield put(getAclStatsFail(error));
  }
}
export function* watchProGetAclStatsData() {
  yield takeLatest(PRO_GET_ACL_STATS_DATA, onProGetACLStats);
}

// CLEAR ACL STATS
function* onProClearACLStats({ payload: data }) {
  try {
    yield put(clearAclStatsInit());
    const response = yield call(pro_clearAclStats, data);
    toast.success(response.message);
    yield put(clearAclStatsSuccess(response));
  } catch (error) {
    yield put(clearAclStatsFail(error));
  }
}
export function* watchProClearAclStatsData() {
  yield takeLatest(PRO_CLEAR_ACL_STATS_DATA, onProClearACLStats);
}
// DELETE ACL RULE
function* onProDeleteACLRule({ payload: data }) {
  try {
    yield put(deleteAclRuleInit());
    const response = yield call(pro_delete_acl_rule, data);
    yield put(deleteAclRuleSuccess(response));
    if (response.message !== undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(deleteAclRuleFail(error));
    if (error !== undefined) {
      toast.error("Status: " + error, { autoClose: 1000 });
    }
  }
}
export function* watchProDeleteAclRuleData() {
  yield takeEvery(PRO_DELETE_ACL_RULE_DATA, onProDeleteACLRule);
}

// UPDATE ACL RULE
function* onProUpdateACLRule({ payload: data }) {
  try {
    yield put(updateAclRuleInit());
    const response = yield call(pro_update_acl_rule, data);
    yield put(updateAclRuleSuccess(response));
    if (response.message !== undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(updateAclRuleFail(error));
    if (error !== undefined) {
      toast.error("Status: " + error, { autoClose: 1000 });
    }
  }
}
export function* watchProUpdateAclRuleData() {
  yield takeEvery(PRO_UPDATE_ACL_RULE_DATA, onProUpdateACLRule);
}

// GET ACTION
function* onProGetActionList({ payload: data }) {
  try {
    yield put(getActionInit());
    const response = yield call(pro_get_action_list, data);
    yield put(getActionSuccess(response));
  } catch (error) {
    yield put(getActionFail(error));
  }
}
export function* watchProGetActionData() {
  yield takeLatest(PRO_GET_ACTION_DATA, onProGetActionList);
}

// GET ACTION
function* onProGetActionById({ payload: data }) {
  try {
    yield put(getActionInitById());
    const response = yield call(pro_get_action_by_id, data);
    yield put(getActionSuccessById(response));
  } catch (error) {
    yield put(getActionFailById(error));
  }
}
export function* watchProGetActionById() {
  yield takeLatest(PRO_GET_ACTION_DATA_ID, onProGetActionById);
}

// CREATE ACTION
function* onProCreateActionList({ payload: data }) {
   const id = Object.keys(data.Id)[0];
  try {
    yield put(createActionInit());
    const response = yield call(pro_create_action_list, data);
    yield put({
      type: PRO_GET_ACTION_DATA,
      payload: { deviceId: data.deviceId },
    });
    yield put(createActionSuccess(response));

    yield put({
      type: PRO_GET_ACTION_DATA_ID,
      payload: { deviceId: data.deviceId, id:id },
    });

    yield put(getActionSuccessById(response));

    if (response.message !== undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(createActionFail(error));
    if (error !== undefined) {
      toast.error("Status: " + error, { autoClose: 1000 });
    }
  }
}
export function* watchProCreateActionData() {
  yield takeEvery(PRO_CREATE_ACTION_DATA, onProCreateActionList);
}
// UPDATE ACTION
function* onProUpdateActionList({ payload: data }) {

  const id = Object.keys(data.Id)[0];

  try {
    yield put(updateActionInit());
    const response = yield call(pro_update_action_list, data);

    yield put(updateActionSuccess(response));

    yield put({
      type: PRO_GET_ACTION_DATA_ID,
      payload: { deviceId: data.deviceId, id:id },
    });

    yield put(getActionSuccessById(response));

    if (response.message !== undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(updateActionFail(error));
    if (error !== undefined) {
      toast.error("Status: " + error, { autoClose: 1000 });
    }
  }
}
export function* watchProUpdateActionData() {
  yield takeEvery(PRO_UPDATE_ACTION_DATA, onProUpdateActionList);
}

// DELETE ACTION
function* onProDeleteActionList({ payload: data }) {
  try {
    yield put(deleteActionInit());
    const response = yield call(pro_delete_action_list, data);
    yield put({
      type: PRO_GET_ACTION_DATA,
      payload: { deviceId: data.deviceId },
    });
    yield put(deleteActionSuccess(response));
    if (response.message !== undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(deleteActionFail(error));
    if (error !== undefined) {
      toast.error("Status: " + error, { autoClose: 1000 });
    }
  }
}
export function* watchProDeleteActionData() {
  yield takeEvery(PRO_DELETE_ACTION_DATA, onProDeleteActionList);
}

// GET GROUP
function* onProGetGroupList({ payload: data }) {
  try {
    yield put(getGroupInit());
    const response = yield call(pro_get_group_list, data);
    yield put(getGroupSuccess(response));
    // if (response.message !== undefined) {
    //   toast.success("Status: " + response.message, { autoClose: 1000 });
    // }
  } catch (error) {
    yield put(getGroupFail(error));
    // if (error !== undefined) {
    //   toast.error("Status: " + error, { autoClose: 1000 });
    // }
  }
}
export function* watchProGetGroupData() {
  yield takeEvery(PRO_GET_GROUP_DATA, onProGetGroupList);
}

// GET GROUP RULE
function* onProGetGroupRuleList({ payload: data }) {
  try {
    yield put(getGroupRuleInit());
    const response = yield call(pro_get_group_rule_list, data);
    yield put(getGroupRuleSuccess(response));
  } catch (error) {
    yield put(getGroupRuleFail(error));
  }
}
export function* watchProGetGroupRule() {
  yield takeEvery(PRO_GET_GROUP_RULE_DATA, onProGetGroupRuleList);
}

// GET GROUP RULE
function* onProGetGroupPriorityList({ payload: data }) {
  try {
    yield put(getGroupPriorityInit());
    const response = yield call(pro_get_group_priority_lists, data);
    yield put(getGroupPrioritySuccess(response));
  } catch (error) {
    yield put(getGroupPriorityFail(error));
  }
}
export function* watchProGetGroupPriority() {
  yield takeEvery(PRO_GET_GROUP_PRIORITY_DATA, onProGetGroupPriorityList);
}

// GET GROUP RULE BY ID
function* onProGetGroupRuleByIdData({ payload: data }) {
  try {
    yield put(getGroupRuleByIdInit());
    const response = yield call(pro_get_acl_rule_by_id, data);
    yield put(getGroupRuleByIdSuccess(response));
  } catch (error) {
    yield put(getGroupRuleByIdFail(error));
  }
}
export function* watchProGetGroupRuleById() {
  yield takeEvery(PRO_GET_GROUP_RULE_BY_ID_DATA, onProGetGroupRuleByIdData);
}

// GET RULE2ACTION
function* onProGetRule2actionList({ payload: data }) {
  try {
    yield put(getRule2actionInit());
    const response = yield call(pro_get_rule2action_list, data);
    yield put(getRule2actionSuccess(response));
  } catch (error) {
    yield put(getRule2actionFail(error));
  }
}
export function* watchProGetRule2actionData() {
  yield takeLatest(PRO_GET_RULE2ACTION_DATA, onProGetRule2actionList);
}

// GET INGRESS CONFIG
function* onProGetIngressConfigList({ payload: data }) {
  try {
    yield put(getIngressConfigInit());
    const response = yield call(pro_get_ingress_config_list, data);
    yield put(getIngressConfigSuccess(response));
    // if (response.message !== undefined) {
    //   toast.success("Status: " + response.message, { autoClose: 1000 });
    // }
  } catch (error) {
    yield put(getIngressConfigFail(error));
    // if (error !== undefined) {
    //   toast.error("Status: " + error, { autoClose: 1000 });
    // }
  }
}
export function* watchProGetIngressConfigData() {
  yield takeEvery(PRO_GET_INGRESS_CONFIG_DATA, onProGetIngressConfigList);
}

// GET INGRESS STATS
function* onProGetIngressStatsList({ payload: data }) {
  try {
    yield put(getIngressStatsInit());
    const response = yield call(pro_get_ingress_stats_list, data);
    yield put(getIngressStatsSuccess(response));
    // if (response.message !== undefined) {
    //   toast.success("Status: " + response.message, { autoClose: 1000 });
    // }
  } catch (error) {
    yield put(getIngressStatsFail(error));
    // if (error !== undefined) {
    //   toast.error("Status: " + error, { autoClose: 1000 });
    // }
  }
}
export function* watchProGetIngressStatsData() {
  yield takeEvery(PRO_GET_INGRESS_STATS_DATA, onProGetIngressStatsList);
}

function* AdvancedPacketBrokerSaga() {
  // yield all([fork(fetchDeviceList)]);
  yield all([fork(watchProSystemInfo)]);
  yield all([fork(watchProSflowConfig)]);
  yield all([fork(watchProSflowStat)]);
  yield all([fork(watchProNetflowConfig)]);
  yield all([fork(watchProNetflowStat)]);
  yield all([fork(watchProInterfaceConfig)]);
  yield all([fork(watchProSetInterfaceConfig)]);
  yield all([fork(watchProInterfaceStat)]);
  yield all([fork(watchProInterfaceInitConfig)]);
  yield all([fork(watchProFlowregexConfig)]);
  yield all([fork(watchProFlowregexStat)]);
  yield all([fork(watchProInterfacePhy)]);
  // yield all([fork(watchProAclConfig)]);
  yield all([fork(watchProAclRuleData)]);
  yield all([fork(watchProGetGroupPriority)]);
  yield all([fork(watchProGetAclRuleData)]);
  yield all([fork(watchProUpdateAclRuleData)]);
  yield all([fork(watchProDeleteAclRuleData)]);
  yield all([fork(watchProGetActionData)]);
  yield all([fork(watchProCreateActionData)]);
  yield all([fork(watchProUpdateActionData)]);
  yield all([fork(watchProDeleteActionData)]);
  yield all([fork(watchProGetActionById)]);
  yield all([fork(watchProGetAclStatsData)]);
  yield all([fork(watchProClearAclStatsData)]);
  yield all([fork(watchProInterfaceInitInfo)]);
  // yield all([fork(watchProGetGroupData)]);
  yield all([fork(watchProGetGroupRule)]);
  yield all([fork(watchProGetGroupRuleById)]);
  yield all([fork(watchProGetRule2actionData)]);
  // yield all([fork(watchProGetIngressConfigData)]);
  yield all([fork(watchProGetIngressStatsData)]);
}

export default AdvancedPacketBrokerSaga;
