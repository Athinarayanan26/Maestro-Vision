import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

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
  PRO_GET_INTERFACE_STATUS_DATA,
  PRO_GET_INTERFACE_PHY_DATA,
  PRO_GET_FLOWREGEX_CONFIG_DATA,
  PRO_GET_FLOWREGEX_STAT_DATA,
  PRO_GET_ACL_CONFIG_DATA,
  PRO_ADD_ACL_RULE_DATA,
  PRO_GET_ACL_RULE_DATA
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
  getInterfacesStatusFail,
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
  pro_get_interface_status,
  pro_get_flowregex_config,
  pro_get_flowregex_stat,
  pro_get_interface_phy,
  PRO_GET_ACL_DATA,
  PRO_ADD_ACL,
  pro_get_acl_rule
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
  yield takeEvery(PRO_GET_SFLOW_STAT_DATA, onProGetSflowStat)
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
  yield takeEvery(PRO_GET_NETFLOW_STAT_DATA, onProGetNetflowStat)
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
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(setInterfacesConfigFail(error));
    if (error != undefined) {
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
  yield takeEvery(PRO_GET_INTERFACE_STAT_DATA, onProGetInterfaceStat)
}
// interface status
function* onProGetInterfaceStatus({ payload: data }) {
  try {
    const response = yield call(pro_get_interface_status, { deviceId: data });
    yield put(getInterfacesStatusSuccess(response));
  } catch (error) {
    yield put(getInterfacesStatusFail(error));
  }
}
export function* watchProInterfaceStatus() {
  yield takeEvery(PRO_GET_INTERFACE_STATUS_DATA, onProGetInterfaceStatus)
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
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(getAclConfigFail(error));
    if (error != undefined) {
      toast.error("Status: " + error, { autoClose: 1000 });
    }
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
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(addAclRuleFail(error));
    if (error != undefined) {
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
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(getAclRuleFail(error));
    if (error != undefined) {
      toast.error("Status: " + error, { autoClose: 1000 });
    }
  }
}
export function* watchProGetAclRuleData() {
  yield takeEvery(PRO_GET_ACL_RULE_DATA, onProGetACLRule);
}
function* AdvancedPacketBrokerSaga() {
  yield all([fork(fetchDeviceList)]);
  yield all([fork(watchProSystemInfo)]);
  yield all([fork(watchProSflowConfig)]);
  yield all([fork(watchProSflowStat)]);
  yield all([fork(watchProNetflowConfig)]);
  yield all([fork(watchProNetflowStat)]);
  yield all([fork(watchProInterfaceConfig)]);
  yield all([fork(watchProSetInterfaceConfig)]);
  yield all([fork(watchProInterfaceStat)]);
  yield all([fork(watchProInterfaceStatus)]);
  yield all([fork(watchProFlowregexConfig)]);
  yield all([fork(watchProFlowregexStat)]);
  yield all([fork(watchProInterfacePhy)]);
  yield all([fork(watchProAclConfig)]);
  yield all([fork(watchProAclRuleData)]);
  yield all([fork(watchProGetAclRuleData)]);
}

export default AdvancedPacketBrokerSaga;
