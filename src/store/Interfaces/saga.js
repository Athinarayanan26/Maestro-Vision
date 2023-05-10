import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  GET_INTERFACE_DATA,
  UPDATE_INTERFACE_CONFIG_DATA
} from "./actionTypes";
import {
  getInterfaceDataSuccess, getInterfaceDataFail, updateInterfaceConfigDataSuccess, updateInterfaceConfigDataFail
} from "./action";


import { getInterfacesData ,updateInteterfacesData } from "../../helpers/fakebackend_helper";

// INTERFACES LIST

function* fetchInterfaceDataById(deviceId) {
  try {
    console.log(deviceId);
    const response = yield call(getInterfacesData, deviceId.payload);
    yield put(getInterfaceDataSuccess(response));
  } catch (error) {
    yield put(getInterfaceDataFail(error));
  }
}

export function* watchInterfaceData() {
  yield takeEvery(GET_INTERFACE_DATA, fetchInterfaceDataById);
}

function* updateInterfaceConfigData(interfaceConfigData) {
  try {
    console.log("UPDATEINTERFACEDATA", interfaceConfigData);
    const response = yield call(updateInteterfacesData, interfaceConfigData.payload);
    yield put(updateInterfaceConfigDataSuccess(response));
  } catch (error) {
    yield put(updateInterfaceConfigDataFail(error));
  }
}

export function* watchInterfaceConfigData() {
  yield takeEvery(UPDATE_INTERFACE_CONFIG_DATA, updateInterfaceConfigData);
}

function* getInterfaceSaga() {
  yield all([fork(watchInterfaceData)]);
  yield all([fork(watchInterfaceConfigData)]);
}

export default getInterfaceSaga;