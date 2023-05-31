import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  GET_DEVICES_DATA,
  DELETE_DEVICES_DATA,
  GET_DEVICE_PROCESS_INFO,
  GET_DEVICE_SYSTEM_INFO,
  GET_DEVICE_STATS_INFO,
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
} from "./action";

import {
  getDevicesData,
  deleteDevicesData,
  getDeviceProcessInfo,
  getDeviceSystemInfo,
  getDeviceStatsInfo,
} from "../../helpers/fakebackend_helper";

// TOPOLOGY VIEWER CONFIGURATION

function* fetchDevicesData() {
  try {
    const response = yield call(getDeviceProcessInfo);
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

function* getDevicesSaga() {
  yield all([fork(watchDevicesData)]);
  yield all([fork(watchDeleteDevicesData)]);
  yield all([fork(watchgetDeviceProcess)]);
  yield all([fork(watchgetDeviceSystem)]);
  yield all([fork(watchgetDeviceStats)]);
}

export default getDevicesSaga;
