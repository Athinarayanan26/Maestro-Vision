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
    PRO_GET_FLOWREGEX_CONFIG_DATA,  
    PRO_GET_FLOWREGEX_STAT_DATA,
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
  setInterfacesConfigSuccess,
  setInterfacesConfigFail,
  // INTERFACE STAT
  getInterfacesStatSuccess,
  getInterfacesStatFail,
  // INTERFACE STATUS
  getInterfacesStatusSuccess,
  getInterfacesStatusFail,    
  // FLOWREGEX CONFIG
  getFlowregexConfigSuccess,
  getFlowregexConfigFail, 
  // FLOWREGEX STAT
  getFlowregexStatSuccess,
  getFlowregexStatFail,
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
    const response = yield call( pro_get_system_info,{ deviceId: data });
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
    const response = yield call( pro_get_sflow_config,{ deviceId: data });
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
    const response = yield call( pro_get_sflow_stat,{ deviceId: data });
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
    const response = yield call( pro_get_netflow_config,{ deviceId: data });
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
    const response = yield call( pro_get_netflow_stat,{ deviceId: data });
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
    const response = yield call( pro_get_interface_config,{ deviceId: data });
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
    const response = yield call( pro_set_interface_config,data);
    if(response.status == 200){
      toast.success("Successfully configured.")
    }else{
      toast.error("Configuration Failed")
    }
    yield put(setInterfacesConfigSuccess(response));
  } catch (error) {

    yield put(setInterfacesConfigFail(error));
  }
}
export function* watchProSetInterfaceConfig() {
  yield takeEvery(PRO_SET_INTERFACE_CONFIG_DATA, onProSetInterfaceConfig);
}
// interface stat
function* onProGetInterfaceStat({ payload: data }) {
  try {
    const response = yield call( pro_get_interface_stat,{ deviceId: data });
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
    const response = yield call( pro_get_interface_status,{ deviceId: data });
    yield put(getInterfacesStatusSuccess(response));
  } catch (error) {
    yield put(getInterfacesStatusFail(error));
  }
}
export function* watchProInterfaceStatus() {
  yield takeEvery(PRO_GET_INTERFACE_STATUS_DATA, onProGetInterfaceStatus)
}
// flowregex config
function* onProGetFlowregexConfig({ payload: data }) {
  try {
    const response = yield call( pro_get_flowregex_config,{ deviceId: data });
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
    const response = yield call( pro_get_flowregex_stat,{ deviceId: data });
    yield put(getFlowregexStatSuccess(response));
  } catch (error) {
    yield put(getFlowregexStatFail(error));
  }
}
export function* watchProFlowregexStat() {
  yield takeEvery(PRO_GET_FLOWREGEX_STAT_DATA, onProGetFlowregexStat);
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
}

export default AdvancedPacketBrokerSaga;
