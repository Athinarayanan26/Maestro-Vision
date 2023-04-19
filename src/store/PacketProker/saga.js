import { takeEvery, put, call,all,fork  } from "redux-saga/effects";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Login Redux States
import {
  GET_MAP_CONFIG_DATA,
  SET_MAP_CONFIG_DATA,
  GET_MAP_DATA,
  SET_MAP_DATA,
  UPDATE_MAP_DATA,
  DELETE_MAP_DATA,
  GET_RULE_DATA,
  SET_RULE_DATA,
  UPDATE_RULE_DATA,
  DELETE_RULE_DATA,
  GET_PORTCHANNEL_DATA,
  SET_PORTCHANNEL_DATA,
  UPDATE_PORTCHANNEL_DATA,
  DELETE_PORTCHANNEL_DATA,
  GET_INTERFACE_COUNT,
  GET_DPBSTAT,
} from "./actionTypes"
import {
  // Map configuration
  getMapConfigSuccess,
  getMapConfigFail,
  setMapConfigSuccess,
  setMapConfigFail,
  // Map
getMapSuccess,
getMapFail,
setMapSuccess,
setMapFail,
putMapSuccess,
putMapFail,
deleteMapSuccess,
deleteMapFail,
// Rule
getRuleSuccess,
getRuleFail,
setRuleSuccess,
setRuleFail,
putRuleSuccess,
putRuleFail,
deleteRuleSuccess,
deleteRuleFail,
// Portchannel
getPortchannelSuccess,
getPortchannelFail,
setPortchannelSuccess,
setPortchannelFail,
putPortchannelSuccess,
putPortchannelFail,
deletePortchannelSuccess,
deletePortchannelFail,
// Interfaces
getInterfacecountSuccess,
getInterfacecountFail,
// DPBSTAT
getDPBSTATSuccess,
getDPBSTATFail,

} from "./action"
                                      
import { getMapConfigData,setMapConfigData,getMapData,setMapData,putMapData,deleteMapData,getRuleData,setRuleData,putRuleData,deleteRuleData,getPortchannelData,setPortchannelData,putPortchannelData,deletePortchannelData,getInterfacecountData,getDPBSTATData } from "../../helpers/fakebackend_helper";

// Map configuration 

function* fetchMapData() {
  try {
    const response = yield call(getMapConfigData)
    yield put(getMapConfigSuccess(response))
  } catch (error) {
    yield put(getMapConfigFail(error))
  }
}
function* onSetMapConfigData({ payload: data }) {
  try {
      const response = yield call(setMapConfigData, data);
      yield put(setMapConfigSuccess(response));
      toast.success("Map Config Added Successfully", { autoClose: 3000 });
  } catch (error) {
      yield put(setMapConfigFail(error));
      toast.error("Map Config Added Failed", { autoClose: 3000 });
  }
}                                     
export function* watchFetchMapData() {
  yield takeEvery(GET_MAP_CONFIG_DATA, fetchMapData);
}                                      
export function* watchSetMapConfigData() {
  yield takeEvery(SET_MAP_CONFIG_DATA, onSetMapConfigData);
}
 
// Map
function* onGetMap() {
  try {
    const response = yield call(getMapData)
    yield put(getMapSuccess(response))
    console.log("Map data list : ************")
    console.log(response.mapdata)
  } catch (error) {
    yield put(getMapFail(error))
  }
}
function* onSetMap({ payload: data }) {
  try {
      const response = yield call(setMapData, data);
      yield put(setMapSuccess(response));
      toast.success("Map Config Added Successfully", { autoClose: 3000 });
  } catch (error) {
      yield put(setMapFail(error));
      toast.error("Map Config Added Failed", { autoClose: 3000 });
  }
}  
function* onPutMap({ payload: data }) {
  try {
      const response = yield call(putMapData, data);
      yield put(putMapSuccess(response));
      toast.success("Map Config Added Successfully", { autoClose: 3000 });
  } catch (error) {
      yield put(putMapFail(error));
      toast.error("Map Config Added Failed", { autoClose: 3000 });
  }
}   
function* onDeleteMap({ payload: data }) {
  try {
      const response = yield call(deleteMapData, data);
      yield put(deleteMapSuccess(response));
      toast.success("Map Config Added Successfully", { autoClose: 3000 });
  } catch (error) {
      yield put(deleteMapFail(error));
      toast.error("Map Config Added Failed", { autoClose: 3000 });
  }
}   
export function* watchonGetMap() {
  yield takeEvery(GET_MAP_DATA, onGetMap);
}                                      
export function* watchonSetMap() {
  yield takeEvery(SET_MAP_DATA, onSetMap);
}                                    
export function* watchonPutMap() {
  yield takeEvery(UPDATE_MAP_DATA, onPutMap);
}                                    
export function* watchonDeleteMap() {
  yield takeEvery(DELETE_MAP_DATA, onDeleteMap);
}

// Rules
function* onGetRule() {
  try {
    const response = yield call(getRuleData)
    yield put(getRuleSuccess(response))
  } catch (error) {
    yield put(getRuleFail(error))
  }
}
function* onSetRule({ payload: data }) {
  try {
      const response = yield call(setRuleData, data);
      yield put(setRuleSuccess(response));
      toast.success("Map Config Added Successfully", { autoClose: 3000 });
  } catch (error) {
      yield put(setRuleFail(error));
      toast.error("Map Config Added Failed", { autoClose: 3000 });
  }
}  
function* onPutRule({ payload: data }) {
  try {
      const response = yield call(putRuleData, data);
      yield put(putRuleSuccess(response));
      toast.success("Map Config Added Successfully", { autoClose: 3000 });
  } catch (error) {
      yield put(putRuleFail(error));
      toast.error("Map Config Added Failed", { autoClose: 3000 });
  }
}   
function* onDeleteRule({ payload: data }) {
  try {
      const response = yield call(deleteRuleData, data);
      yield put(deleteRuleSuccess(response));
      toast.success("Map Config Added Successfully", { autoClose: 3000 });
  } catch (error) {
      yield put(deleteRuleFail(error));
      toast.error("Map Config Added Failed", { autoClose: 3000 });
  }
}   
export function* watchonGetRule() {
  yield takeEvery(GET_RULE_DATA, onGetRule);
}                                      
export function* watchonSetRule() {
  yield takeEvery(SET_RULE_DATA, onSetRule);
}                                    
export function* watchonPutRule() {
  yield takeEvery(UPDATE_RULE_DATA, onPutRule);
}                                    
export function* watchonDeleteRule() {
  yield takeEvery(DELETE_RULE_DATA, onDeleteRule);
}

// Portchannel
function* onGetPortChannel() {
  try {
    const response = yield call(getPortchannelData)
    yield put(getPortchannelSuccess(response))
  } catch (error) {
    yield put(getPortchannelFail(error))
  }
}
function* onSetPortChannel({ payload: data }) {
  try {
      const response = yield call(setPortchannelData, data);
      yield put(setPortchannelSuccess(response));
      toast.success("Map Config Added Successfully", { autoClose: 3000 });
  } catch (error) {
      yield put(setPortchannelFail(error));
      toast.error("Map Config Added Failed", { autoClose: 3000 });
  }
}  
function* onPutPortChannel({ payload: data }) {
  try {
      const response = yield call(putPortchannelData, data);
      yield put(putPortchannelSuccess(response));
      toast.success("Map Config Added Successfully", { autoClose: 3000 });
  } catch (error) {
      yield put(putPortchannelFail(error));
      toast.error("Map Config Added Failed", { autoClose: 3000 });
  }
}   
function* onDeletePortChannel({ payload: data }) {
  try {
      const response = yield call(deletePortchannelData, data);
      yield put(deletePortchannelSuccess(response));
      toast.success("Map Config Added Successfully", { autoClose: 3000 });
  } catch (error) {
      yield put(deletePortchannelFail(error));
      toast.error("Map Config Added Failed", { autoClose: 3000 });
  }
}   
export function* watchonGetPortChannel() {
  yield takeEvery(GET_PORTCHANNEL_DATA, onGetPortChannel);
}                                      
export function* watchonSetPortChannel() {
  yield takeEvery(SET_PORTCHANNEL_DATA, onSetPortChannel);
}                                    
export function* watchonPutPortChannel() {
  yield takeEvery(UPDATE_PORTCHANNEL_DATA, onPutPortChannel);
}                                    
export function* watchonDeletePortChannel() {
  yield takeEvery(DELETE_PORTCHANNEL_DATA, onDeletePortChannel);
}
 
// Interface counters
function* onGetInterfaceCounter() {
  try {
    const response = yield call(getInterfacecountData)
    yield put(getInterfacecountSuccess(response))
  } catch (error) {
    yield put(getInterfacecountFail(error))
  }
} 
export function* watchonGetInterfaceCounter() {
  yield takeEvery(GET_INTERFACE_COUNT, onGetInterfaceCounter);
}        
 
// DPBSTAT

function* onGetDPBSTAT() {
  try {
    const response = yield call(getDPBSTATData)
    yield put(getDPBSTATSuccess(response))
  } catch (error) {
    yield put(getDPBSTATFail(error))
  }
} 
export function* watchonGetDPBSTAT() {
  yield takeEvery(GET_DPBSTAT, onGetDPBSTAT);
}  


function* getMapSaga() {
  yield all([fork(watchFetchMapData)]);
  yield all([fork(watchSetMapConfigData)]);
  // Map
  yield all([fork(watchonGetMap)]);
  yield all([fork(watchonSetMap)]);
  yield all([fork(watchonPutMap)]);
  yield all([fork(watchonDeleteMap)]);
  // Rule
  yield all([fork(watchonGetRule)]);
  yield all([fork(watchonSetRule)]);
  yield all([fork(watchonPutRule)]);
  yield all([fork(watchonDeleteRule)]);
  // Port channel
  yield all([fork(watchonGetPortChannel)]);
  yield all([fork(watchonSetPortChannel)]);
  yield all([fork(watchonPutPortChannel)]);
  yield all([fork(watchonPutPortChannel)]);
  // Interface counters
  yield all([fork(watchonGetInterfaceCounter)]);
  // DPBSTAT
  yield all([fork(watchonGetDPBSTAT)]);

}
                                      
export default getMapSaga;