import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

import {
  GET_INTERFACE_DATA,
  UPDATE_INTERFACE_CONFIG_DATA,
  GET_INTERFACE_CONFIG_DATA,
} from "./actionTypes";
import {
  getInterfaceDataSuccess,
  getInterfaceDataFail,
  updateInterfaceConfigDataSuccess,
  updateInterfaceConfigDataFail,
  getInterfaceConfigDataFail,
  getInterfaceConfigDataSuccess,
} from "./action";

import {
  getInterfacesData,
  updateInteterfacesData,
  getInterfaceConfigData,
} from "../../helpers/backend_helper";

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
    const response = yield call(
      updateInteterfacesData,
      interfaceConfigData.payload
    );
    yield put(updateInterfaceConfigDataSuccess(response));
    if (response.statusCode == 200)
      toast.success("Successfully applied interface configuration");
    else
      toast.error("Failed to update interface config data", {
        position: toast.POSITION.TOP_RIGHT,
      });
  } catch (error) {
    yield put(updateInterfaceConfigDataFail(error));
    toast.error("Failed to update interface config data", {
      position: toast.POSITION.TOP_RIGHT,
    });
  }
}

export function* watchInterfaceConfigData() {
  yield takeEvery(UPDATE_INTERFACE_CONFIG_DATA, updateInterfaceConfigData);
}

function* getInterfaceConfigDatum(interfaceConfigData) {
  try {
    console.log("GETINTERFACECONFIGDATA", interfaceConfigData);
    const response = yield call(
      getInterfaceConfigData,
      interfaceConfigData.payload
    );
    yield put(getInterfaceConfigDataSuccess(response));
  } catch (error) {
    yield put(getInterfaceConfigDataFail(error));
  }
}

export function* watchGetInterfaceConfigData() {
  yield takeEvery(GET_INTERFACE_CONFIG_DATA, getInterfaceConfigDatum);
}

function* getInterfaceSaga() {
  yield all([fork(watchInterfaceData)]);
  yield all([fork(watchInterfaceConfigData)]);
  yield all([fork(watchGetInterfaceConfigData)]);
}

export default getInterfaceSaga;
