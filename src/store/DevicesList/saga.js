import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  GET_DEVICES_DATA,
  DELETE_DEVICES_DATA,
  GET_DEVICE_PROCESS_INFO,
  GET_DEVICE_SYSTEM_INFO,
  GET_DEVICE_STATS_INFO,
  SET_DEVICE_HISTORICAL_INFO,
  GET_DEVICE_CUSTUM_GRAPH_LIST,
  CREATE_CUSTUM_FIELD_BY_OID_INFO,
  GET_OID_LIST,
  DELETE_OID_LIST
} from "./actionTypes";
import {
  getDevicesDataSuccess,
  getDevicesDataFail,
  deleteDevicesDataSuccess,
  deleteDevicesDataFail,
  getDeviceProcessInfoSuccess,
  getDeviceProcessInfoFail,
  getDeviceSystemInfoSuccess,
  getDeviceSystemInfoFail,
  getDeviceStatsInfoSuccess,
  getDeviceStatsInfoFail,
  setDeviceHistoricalInfoSuccess,
  setDeviceHistoricalInfoFail,
  getDeviceCustumGraphListSuccess,
  getDeviceCustumGraphListFail,
  createCustumFieldSuccess,
  createCustumFieldFail,
  getOidListSuccess,
  getOidListFail,
  deleteOidListDataSuccess,
  deleteOidListDataFail

} from "./action";

import {
  getDevicesData,
  deleteDevicesData,
  getDeviceProcessInfo,
  getDeviceSystemInfo,
  getDeviceStatsInfo,
  setDeviceHistoricalInfo,
  getDeviceCustumGraphList,
  CreateCustumField,
  getOidList,
  deleteOidList


} from "../../helpers/backend_helper";

// TOPOLOGY VIEWER CONFIGURATION

function* fetchDevicesData() {
  try {
    const response = yield call(getDevicesData);
    yield put(getDevicesDataSuccess(response));
  } catch (error) {
    yield put(getDevicesDataFail(error));
  }
}

export function* watchDevicesData() {
  yield takeEvery(GET_DEVICES_DATA, fetchDevicesData);
}

function* removeDevicesData(deviceIds) {
  console.log(deviceIds);
  try {
    const response = yield call(deleteDevicesData(deviceIds));
    yield put(deleteDevicesDataSuccess(response));
  } catch (error) {
    yield put(deleteDevicesDataFail(error));
  }
}

export function* watchDeleteDevicesData() {
  yield takeEvery(DELETE_DEVICES_DATA, removeDevicesData);
}

function* getDeviceProcess({ payload: { deviceid, filterby } }) {
  try {
    const response = yield call(getDeviceProcessInfo, deviceid, filterby);
    yield put(getDeviceProcessInfoSuccess(response));
  } catch (error) {
    yield put(getDeviceProcessInfoFail(error));
  }
}

export function* watchgetDeviceProcess() {
  yield takeEvery(GET_DEVICE_PROCESS_INFO, getDeviceProcess);
}

function* getDeviceSystem({ payload: deviceid }) {
  try {
    const response = yield call(getDeviceSystemInfo, deviceid);
    yield put(getDeviceSystemInfoSuccess(response));
  } catch (error) {
    yield put(getDeviceSystemInfoFail(error));
  }
}

export function* watchgetDeviceSystem() {
  yield takeEvery(GET_DEVICE_SYSTEM_INFO, getDeviceSystem);
}

function* getDeviceStats({ payload: deviceid }) {
  try {
    const response = yield call(getDeviceStatsInfo, deviceid);
    yield put(getDeviceStatsInfoSuccess(response));
  } catch (error) {
    yield put(getDeviceStatsInfoFail(error));
  }
}

export function* watchgetDeviceStats() {
  yield takeEvery(GET_DEVICE_STATS_INFO, getDeviceStats);
}


function* setDeviceHistorical({ payload: data }) {
  console.log(data);
  try {
    const response = yield call(setDeviceHistoricalInfo, data);
    yield put(setDeviceHistoricalInfoSuccess(response));
  } catch (error) {
    yield put(setDeviceHistoricalInfoFail(error));
  }
}

export function* watchsetDeviceHistoricalInfo() {
  yield takeEvery(SET_DEVICE_HISTORICAL_INFO, setDeviceHistorical);
}


function* getDeviceCustumGraphData({ payload: deviceid }) {
  try {
    const response = yield call(getDeviceCustumGraphList, deviceid);
    yield put(getDeviceCustumGraphListSuccess(response));
  } catch (error) {
    yield put(getDeviceCustumGraphListFail(error));
  }
}

export function* watchgetDeviceCustumGraphList() {
  yield takeEvery(GET_DEVICE_CUSTUM_GRAPH_LIST, getDeviceCustumGraphData);
}


function* createCustumFieldByOID({ payload: data }) {
  console.log(data);
  try {
    const response = yield call(CreateCustumField, data);
    yield put(createCustumFieldSuccess(response));
  } catch (error) {
    yield put(createCustumFieldFail(error));
  }
}

export function* watchcreateCustumFieldByOID() {
  yield takeEvery(CREATE_CUSTUM_FIELD_BY_OID_INFO, createCustumFieldByOID);
}

function* getOidListData({ payload: deviceid }) {
  try {
    const response = yield call(getOidList, deviceid);
    yield put(getOidListSuccess(response));
  } catch (error) {
    yield put(getOidListFail(error));
  }
}

export function* watchgetOidList() {
  yield takeEvery(GET_OID_LIST, getOidListData);
}

function* removeOidData(data) {
  console.log(data);
  try {
    const response = yield call(deleteOidList(data.payload));
    yield put(deleteOidListDataSuccess(response));
  } catch (error) {
    yield put(deleteOidListDataFail(error));
  }
}

export function* watchDeleteOidData() {
  yield takeEvery(DELETE_OID_LIST, removeOidData);
}



function* getDevicesSaga() {
  yield all([fork(watchDevicesData)]);
  yield all([fork(watchDeleteDevicesData)]);
  yield all([fork(watchgetDeviceProcess)]);
  yield all([fork(watchgetDeviceSystem)]);
  yield all([fork(watchgetDeviceStats)]);
  yield all([fork(watchsetDeviceHistoricalInfo)]);
  yield all([fork(watchgetDeviceCustumGraphList)]);
  yield all([fork(watchcreateCustumFieldByOID)]);
  yield all([fork(watchgetOidList)]);
  yield all([fork(watchDeleteOidData)]);
}

export default getDevicesSaga;
