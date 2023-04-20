import { takeEvery, put, call,all,fork  } from "redux-saga/effects";

import { GET_INTERFACE_DATA } from "./actionTypes";
import { getInterfaceDataSuccess,getInterfaceDataFail } from "./action";
import { getInterfacecountData } from "../../helpers/fakebackend_helper";

function* fetchInterfaceData(){
  try{
    const response = yield call(getInterfacecountData);
    yield put(getInterfaceDataSuccess(response));
  }
  catch(error){
    yield put(getInterfaceDataFail(error));
  }
}
export function* watchFetchInterfaceData(){
  yield takeEvery(GET_INTERFACE_DATA,fetchInterfaceData);
}

function* InterfaceSaga(){
  yield all([fork(watchFetchInterfaceData)])
}

export default InterfaceSaga;