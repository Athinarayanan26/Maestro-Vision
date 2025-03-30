import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

// Login Redux States
import {
  GET_MAP_CONFIG_DATA,
  SET_MAP_CONFIG_DATA,
  GET_MAP_DATA,
  SET_MAP_DATA,
  UPDATE_MAP_DATA,
  DELETE_MAP_DATA,
  GET_RULE_DATA,
  GET_ONE_RULE_DATA,
  SET_RULE_DATA,
  UPDATE_RULE_DATA,
  DELETE_RULE_DATA,
  GET_PORTCHANNEL_DATA,
  SET_PORTCHANNEL_DATA,
  UPDATE_PORTCHANNEL_DATA,
  DELETE_PORTCHANNEL,
  DELETE_PORTCHANNEL_ALL_MEMBERS,
  DELETE_PORTCHANNEL_PARTICULAR_MEMBERS,
  GET_INTERFACE_COUNT,
  GET_DPBSTAT,
  // Packet Broker Interfaces

  // GET
  GET_PACKET_BROKER_INTERFACES_DATA,

  // SET
  SET_PACKET_BROKER_INTERFACES_DATA,
  //Get Map Data By Posting Device ID
  GET_MAP_DATABY_DEVICEID,
  DELETE_ALL_MEMBERPORTS,
  DELETE_PARTICULAR_MEMBERPORT,
  // RULE STATS
  GET_RULE_STATS,
  GET_SNMP_COMM,
  CREATE_SNMP_COMM,
  DELETE_SNMP_COMM,
  GET_SNMP_TRAP,
  PUT_SNMP_TRAP,
  CREATE_SNMP_TRAP,
  DELETE_SNMP_TRAP,
  GET_IMAGEVERSION,
  SET_IMAGEUPGRADE,
  SET_IMAGEVERSION,
  GET_ROUTE_IP,
  PUT_ROUTE_IP,
  CREATE_ROUTE_IP,
  DELETE_ROUTE_IP,
  GET_MGMT_IP,
  PUT_MGMT_IP,
  CREATE_MGMT_IP,
  DELETE_MGMT_IP,
  MAP_RULE_SEARCH,
  GET_OVERVIEW_DATA,
  CLEAR_RULE_STATS,
  CLEAR_ONE_RULE_STATS,
} from "./actionTypes";
import {
  // Map configuration
  getMapConfigInit,
  getMapConfigSuccess,
  getMapConfigFail,
  setMapConfigInit,
  setMapConfigSuccess,
  setMapConfigFail,
  // Interfaces
  getInterfacesData,
  getInterfacesDataSuccess,
  getInterfacesDataFail,
  setInterfacesData,
  setInterfacesDataSuccess,
  setInterfacesDataFail,

  // Map
  getMapInit,
  getMapSuccess,
  getMapFail,
  setMapInit,
  setMapSuccess,
  setMapFail,
  putMapSuccess,
  putMapFail,
  deleteMapInit,
  deleteMapSuccess,
  deleteMapFail,
  // Rule
  getRuleInit,
  getRuleSuccess,
  getRuleFail,
  getOneRuleInit,
  getOneRuleSuccess,
  getOneRuleFail,
  setRuleInit,
  setRuleSuccess,
  setRuleFail,
  putRuleInit,
  putRuleSuccess,
  putRuleFail,
  deleteRuleInit,
  deleteRuleSuccess,
  deleteRuleFail,
  clearRuleStatsInit,
  clearRuleStatsSuccess,
  clearRuleStatsFail,
  clearOneRuleStatsInit,
  clearOneRuleStatsSuccess,
  clearOneRuleStatsFail,
  // Portchannel
  getPortchannelSuccess,
  getPortchannelFail,
  setPortchannelSuccess,
  setPortchannelFail,
  putPortchannelSuccess,
  putPortchannelFail,
  deletePortchannelSuccess,
  deletePortchannelFail,
  deletePortchannelAllMembersSuccess,
  deletePortchannelAllMembersFail,
  deletePortchannelParticularMembersSuccess,
  deletePortchannelParticularMembersFail,
  // Interfaces
  getInterfacecountSuccess,
  getInterfacecountFail,
  // DPBSTAT
  getDPBSTATSuccess,
  getDPBSTATFail,
  //Get Map Data By Posting Device ID
  getMapByDeviceIDData,
  getMapByDeviceIDInit,
  getMapByDeviceIDSuccess,
  getMapByDeviceIDFail,
  deleteAllMemberPortSuccess,
  deleteAllMemberPortFail,
  deleteParticularPortSuccess,
  deleteParticularPortFailure,
  // RULE STATS
  getRuleStatInit,
  getRuleStatSuccess,
  getRuleStatFail,
  //snmp comm
  getSNMPCOMMInit,
  getSNMPCOMMSuccess,
  getSNMPCOMMFail,
  createSNMPCOMMSuccess,
  createSNMPCOMMFail,
  deleteSNMPCOMMSuccess,
  deleteSNMPCOMMFail,
  //SNMP TRAP
  getSNMPTRAPSuccess,
  getSNMPTRAPFail,
  putSNMPTRAPInit,
  putSNMPTRAPSuccess,
  putSNMPTRAPFail,
  createSNMPTRAPInit,
  createSNMPTRAPSuccess,
  createSNMPTRAPFail,
  deleteSNMPTRAPInit,
  deleteSNMPTRAPSuccess,
  deleteSNMPTRAPFail,
  getImageVersioningSuccess,
  getImageVersioningFail,
  setImageVersioningSuccess,
  setImageVersioningFail,
  setImageUpgradeSuccess,
  setImageUpgradeFail,
  // ROUTE IP
  getROUTEIPSuccess,
  getROUTEIPFail,
  putROUTEIPSuccess,
  putROUTEIPFail,
  createROUTEIPSuccess,
  createROUTEIPFail,
  deleteROUTEIPSuccess,
  deleteROUTEIPFail,
  // MGMT IP
  getMGMTIPSuccess,
  getMGMTIPFail,
  putMGMTIPSuccess,
  putMGMTIPFail,
  //CREATE MGMT IP
  createMGMTIPSuccess,
  createMGMTIPFail,
  //DELETE MGMT IP
  deleteMGMTIPSuccess,
  deleteMGMTIPFail,
  //OVERVIEW DATA
  getOverviewInit,
  getOverviewSuccess,
  getOverviewFailure,
  createSNMPCOMMInit,
} from "./action";

import {
  getMapConfigData,
  setMapConfigData,
  getPacketBrokerInterfacesData,
  setPacketBrokerInterfacesData,
  getMapDataList,
  setMapData,
  putMapData,
  deleteMapData,
  getRuleData,
  getOneRuleData,
  setRuleData,
  putRuleData,
  deleteRuleData,
  getPortchannelData,
  setPortchannelData,
  putPortchannelData,
  deletePortchannelData,
  deletePortchannelallmembers,
  deletePortchannelParticularMembersData,
  getInterfacecountData,
  getDPBSTATData,
  getRuleStatisticsData,
  getsnmpcommdata,
  createsnmpcommdata,
  deletesnmpcommdata,
  getsnmptrapdata,
  putsnmptrapdata,
  createsnmptrapdata,
  deletesnmptrapdata,
  getimageversion,
  setimageversion,
  setimageupgrade,
  getrouteipdata,
  putrouteipdata,
  createrouteipdata,
  deleterouteipdata,
  getmgmtipdata,
  putmgmtipdata,
  createmgmtipdata,
  deletemgmtipdata,
  getMapDataByDeviceID,
  deleteAllMemberPorts,
  deleteParticularPort,
  getOverviewData,
  getRuleCountersData,
  getOneRuleCountersData,
} from "../../helpers/backend_helper";

// Map configuration

function* fetchMapData() {
  try {
    yield put(getMapConfigInit());
    const response = yield call(getMapConfigData);
    yield put(getMapConfigSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 2000 });
    }
  } catch (error) {
    yield put(getMapConfigFail(error));
    toast.error("Status: " + error, { autoClose: 2000 });
  }
}
function* onSetMapConfigData({ payload: data }) {
  try {
    yield put(setMapConfigInit());
    const response = yield call(setMapConfigData, data);
    yield put(setMapConfigSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 2000 });
    }
  } catch (error) {
    yield put(setMapConfigFail(error));
    toast.error("Status: " + error, { autoClose: 2000 });
  }
}
export function* watchFetchMapData() {
  yield takeEvery(GET_MAP_CONFIG_DATA, fetchMapData);
}
export function* watchSetMapConfigData() {
  yield takeEvery(SET_MAP_CONFIG_DATA, onSetMapConfigData);
}

// Interface configuration

function* fetchPacketBrokerInterfaceData(deviceId) {
  try {
    const response = yield call(
      getPacketBrokerInterfacesData,
      deviceId.payload
    );
    yield put(getInterfacesDataSuccess(response));
  } catch (error) {
    yield put(getInterfacesDataFail(error));
  }
}
function* createPacketBrokerInterfaceData({ payload: data }) {
  try {
    const response = yield call(setPacketBrokerInterfacesData, data);
    yield put(setInterfacesDataSuccess(response));
  } catch (error) {
    yield put(setInterfacesDataFail(error));
  }
}
export function* watchFetchPacketBrokerInterfaceData() {
  yield takeEvery(
    GET_PACKET_BROKER_INTERFACES_DATA,
    fetchPacketBrokerInterfaceData
  );
}
export function* watchSetPacketBrokerInterfaceData() {
  yield takeEvery(
    SET_PACKET_BROKER_INTERFACES_DATA,
    createPacketBrokerInterfaceData
  );
}

// Map configuration
function* onGetMap() {
  try {
    yield put(getMapInit());
    const response = yield call(getMapDataList);
    yield put(getMapSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 2000 });
    }
  } catch (error) {
    yield put(getMapFail(error));
    toast.error("Status : " + error, { autoClose: 2000 });
  }
}

function* onSetMap({ payload: { data } }) {
  try {
    yield put(setMapInit());
    const response = yield call(setMapData, data);
    yield put(setMapSuccess(response));
    toast.success("Status: " + response.message, { autoClose: 2000 });
  } catch (error) {
    yield put(setMapFail(error));
    toast.error("Status: " + error, { autoClose: 2000 });
  }
}
function* onPutMap({ payload: data }) {
  try {
    const { mapId } = data;
    const response = yield call(putMapData, data);
    yield put(putMapSuccess(response));
    toast.success(`Map ${mapId} is updated Successfully`, {
      toastId: `updateMap${mapId}`,
      autoClose: 2000,
    });
  } catch (error) {
    yield put(putMapFail(error));
    const { mapId } = data;
    toast.error(`Failed to update Map ${mapId}`, {
      toastId: `updateMapFail${mapId}`,
      autoClose: 2000,
    });
  }
}
function* onDeleteMap({ payload: data }) {
  try {
    yield put(deleteMapInit());
    const response = yield call(deleteMapData, data);
    yield put(deleteMapSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 2000 });
    }
  } catch (error) {
    yield put(deleteMapFail(error));
    toast.success("Status: " + error, { autoClose: 2000 });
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
function* onGetRule({ payload: mid }) {
  try {
    yield put(getRuleInit());
    const response = yield call(getRuleData, mid);
    yield put(getRuleSuccess(response));
  } catch (error) {
    yield put(getRuleFail(error));
  }
}

function* onGetOneRule({ payload: { data } }) {
  try {
    yield put(getOneRuleInit());
    const response = yield call(getOneRuleData, data);
    yield put(getOneRuleSuccess(response));
  } catch (error) {
    yield put(getOneRuleFail(error));
  }
}
function* onSetRule({ payload: { data } }) {
  try {
    yield put(setRuleInit());
    const { mapId, ruleId, isUpdate } = data;
    const response = yield call(setRuleData, data);
    yield put(setRuleSuccess(response));
    if (response.statusCode === 200) {
      if (isUpdate) {
        toast.success(`Rule ${ruleId} Updated for map ${mapId}`, {
          toastId: `updateRule${ruleId}Map${mapId}`,
          autoClose: 2000,
        });
      } else {
        toast.success(`Rule ${ruleId} Created for map ${mapId}`, {
          toastId: `createRule${ruleId}Map${mapId}`,
          autoClose: 2000,
        });
      }
    } else {
      toast.error(response.message, {
        toastId: `ruleOperationFail${ruleId}Map${mapId}`,
        autoClose: 2000,
      });
    }
  } catch (error) {
    yield put(setRuleFail(error));
    const { mapId, ruleId, isUpdate } = data;
    if (isUpdate) {
      toast.error(`Failed to update Rule ${ruleId} for map ${mapId}`, {
        toastId: `updateRuleFail${ruleId}Map${mapId}`,
        autoClose: 2000,
      });
    } else {
      toast.error(`Failed to create Rule ${ruleId} for map ${mapId}`, {
        toastId: `createRuleFail${ruleId}Map${mapId}`,
        autoClose: 2000,
      });
    }
  }
}
function* onPutRule({ payload: data }) {
  try {
    yield put(putRuleInit());
    const { mapId, ruleId } = data;
    const response = yield call(putRuleData, data);
    yield put(putRuleSuccess(response));
    toast.success(`Rule ${ruleId} of Map ${mapId} is updated Successfully`, {
      toastId: `updateRule${ruleId}Map${mapId}`,
      autoClose: 2000,
    });
  } catch (error) {
    yield put(putRuleFail(error));
    const { mapId, ruleId } = data;
    toast.error(`Failed to update Rule ${ruleId} of Map ${mapId}`, {
      toastId: `updateRuleFail${ruleId}Map${mapId}`,
      autoClose: 2000,
    });
  }
}
function* onDeleteRule({ payload: { data, callback } }) {
  try {
    yield put(deleteRuleInit());
    const { mapId, ruleId } = data;
    const response = yield call(deleteRuleData, data);
    yield put(deleteRuleSuccess(response));
    if (response?.statusCode === 200) {
      toast.success(`Rule ${ruleId} of Map ${mapId} is deleted Successfully`, {
        toastId: `deleteRule${ruleId}Map${mapId}`,
        autoClose: 2000,
        pauseOnFocusLoss: false,
      });
      if (callback) callback(true);
    } else {
      const errorMessage =
        JSON.parse(response?.message)?.errval || "Unknown error";
      toast.error(errorMessage, {
        toastId: `deleteRuleFail${ruleId}Map${mapId}`,
        autoClose: 2000,
        pauseOnFocusLoss: false,
      });
      if (callback) callback(false);
    }
  } catch (error) {
    yield put(deleteRuleFail(error));
    const { mapId, ruleId } = data;
    toast.error(`Failed to delete Rule ${ruleId} of Map ${mapId}`, {
      toastId: `deleteRuleFail${ruleId}Map${mapId}`,
      autoClose: 2000,
      pauseOnFocusLoss: false,
    });
    if (callback) callback(false);
  }
}
function* onClearRuleCounters({ payload: data }) {
  try {
    yield put(clearRuleStatsInit());
    const { mapId, ruleId } = data;
    const response = yield call(getRuleCountersData, data);
    yield put(clearRuleStatsSuccess(response));
    toast.success("Status:" + response.message, { autoClose: 2000 });
  } catch (error) {
    yield put(clearRuleStatsFail(error));
    const { mapId, ruleId } = data;
    toast.error("Status:" + error, { autoClose: 2000 });
  }
}
function* onClearOneRuleCounters({ payload: data }) {
  try {
    yield put(clearOneRuleStatsInit());
    const { mapId, ruleId } = data;
    const response = yield call(getOneRuleCountersData, data);
    yield put(clearOneRuleStatsSuccess(response));
    toast.success("Status:" + response.message, { autoClose: 2000 });
  } catch (error) {
    yield put(clearOneRuleStatsFail(error));
    const { mapId, ruleId } = data;
    toast.error("Status:" + error, { autoClose: 2000 });
  }
}
export function* watchonGetRule() {
  yield takeEvery(GET_RULE_DATA, onGetRule);
}
export function* watchonGetOneRule() {
  yield takeEvery(GET_ONE_RULE_DATA, onGetOneRule);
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
export function* watchonClearRuleCounters() {
  yield takeEvery(CLEAR_RULE_STATS, onClearRuleCounters);
}
export function* watchonClearOneRuleCounters() {
  yield takeEvery(CLEAR_ONE_RULE_STATS, onClearOneRuleCounters);
}

// Portchannel
function* onGetPortChannel() {
  try {
    const response = yield call(getPortchannelData);
    yield put(getPortchannelSuccess(response));
  } catch (error) {
    yield put(getPortchannelFail(error));
  }
}
function* onSetPortChannel({ payload: { portdata } }) {
  try {
    const response = yield call(setPortchannelData, portdata);
    yield put(setPortchannelSuccess(response));
    toast.success("Portchannel created Successfully", { autoClose: 3000 });
  } catch (error) {
    yield put(setPortchannelFail(error));
    toast.error("Portchannel Creation Failed", { autoClose: 3000 });
  }
}
function* onPutPortChannel({ payload: data }) {
  try {
    const response = yield call(putPortchannelData, data);
    yield put(putPortchannelSuccess(response));
    toast.success("Porchannel Updated Successfully", { autoClose: 3000 });
  } catch (error) {
    yield put(putPortchannelFail(error));
    toast.error("Porchannel Updation Failed", { autoClose: 3000 });
  }
}
function* onDeletePortChannel({ payload: portid }) {
  try {
    const response = yield call(deletePortchannelData, portid);
    yield put(deletePortchannelSuccess(response));
    toast.success("PortChannel Deletion Successful", { autoClose: 3000 });
  } catch (error) {
    yield put(deletePortchannelFail(error));
    toast.error("PortChannel Deletion Failed", { autoClose: 3000 });
  }
}
function* onDeleteAllPortChannelMembers({ payload: portid }) {
  try {
    const response = yield call(deletePortchannelallmembers, portid);
    yield put(deletePortchannelAllMembersSuccess(response));
    toast.success("All PortChannel Members Have Been Removed Successful", {
      autoClose: 3000,
    });
  } catch (error) {
    yield put(deletePortchannelAllMembersFail(error));
    toast.error("Removing All PortChannel Members Have Been Failed", {
      autoClose: 3000,
    });
  }
}
function* onDeleteParticularPortChannelMembers({ payload: { portid, ports } }) {
  try {
    const response = yield call(
      deletePortchannelParticularMembersData,
      portid,
      ports
    );
    yield put(deletePortchannelParticularMembersSuccess(response));
    toast.success("Removing ", { autoClose: 3000 });
  } catch (error) {
    yield put(deletePortchannelParticularMembersFail(error));
    toast.error("Removing ", { autoClose: 3000 });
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
  yield takeEvery(DELETE_PORTCHANNEL, onDeletePortChannel);
}
export function* watchonDeleteAllPortchannelMembers() {
  yield takeEvery(
    DELETE_PORTCHANNEL_ALL_MEMBERS,
    onDeleteAllPortChannelMembers
  );
}
export function* watchonDeleteParticularPortchannelMembers() {
  yield takeEvery(
    DELETE_PORTCHANNEL_PARTICULAR_MEMBERS,
    onDeleteParticularPortChannelMembers
  );
}
// Interface counters
function* onGetInterfaceCounter() {
  try {
    const response = yield call(getInterfacecountData);
    yield put(getInterfacecountSuccess(response));
  } catch (error) {
    yield put(getInterfacecountFail(error));
  }
}
export function* watchonGetInterfaceCounter() {
  yield takeEvery(GET_INTERFACE_COUNT, onGetInterfaceCounter);
}

// DPBSTAT

function* onGetDPBSTAT() {
  try {
    const response = yield call(getDPBSTATData);
    yield put(getDPBSTATSuccess(response));
  } catch (error) {
    yield put(getDPBSTATFail(error));
  }
}
export function* watchonGetDPBSTAT() {
  yield takeEvery(GET_DPBSTAT, onGetDPBSTAT);
}
// RULE STATS

function* onGetRuleStats({ payload: data }) {
  try {
    yield put(getRuleStatInit());
    const response = yield call(getRuleStatisticsData, data);
    yield put(getRuleStatSuccess(response));
  } catch (error) {
    yield put(getRuleStatFail(error));
  }
}
export function* watchonGetRuleStats() {
  yield takeEvery(GET_RULE_STATS, onGetRuleStats);
}

// snmp comm get
function* onGetSNMPCOMM({ payload: data }) {
  try {
    yield put(getSNMPCOMMInit());
    const response = yield call(getsnmpcommdata, { deviceId: data });
    yield put(getSNMPCOMMSuccess(response));
  } catch (error) {
    yield put(getSNMPCOMMFail(error));
  }
}
export function* watchonGetSNMPCOMM() {
  yield takeEvery(GET_SNMP_COMM, onGetSNMPCOMM);
}
// snmp comm create
function* onCreateSNMPCOMM({ payload: data }) {
  try {
    yield put(createSNMPCOMMInit());
    const response = yield call(createsnmpcommdata, data);
    yield put(createSNMPCOMMSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(createSNMPCOMMFail(error));
    toast.error("Status: " + error, { autoClose: 1000 });
  }
}
export function* watchonCreateSNMPCOMM() {
  yield takeEvery(CREATE_SNMP_COMM, onCreateSNMPCOMM);
}
// snmp comm delete
function* onDeleteSNMPCOMM({ payload: data }) {
  try {
    const response = yield call(deletesnmpcommdata, data);
    yield put(deleteSNMPCOMMSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(deleteSNMPCOMMFail(error));
    toast.error("Status: " + error, { autoClose: 1000 });
  }
}
export function* watchonDeleteSNMPCOMM() {
  yield takeEvery(DELETE_SNMP_COMM, onDeleteSNMPCOMM);
}
// snmp trap get
function* onGetSNMPTRAP({ payload: data }) {
  try {
    const response = yield call(getsnmptrapdata, { deviceId: data });
    yield put(getSNMPTRAPSuccess(response));
  } catch (error) {
    yield put(getSNMPTRAPFail(error));
  }
}
export function* watchonGetSNMPTRAP() {
  yield takeEvery(GET_SNMP_TRAP, onGetSNMPTRAP);
}
// a snmp trap get
function* onPutSNMPTRAP({ payload: data }) {
  try {
    yield put(putSNMPTRAPInit());
    const response = yield call(putsnmptrapdata, data);
    yield put(putSNMPTRAPSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(putSNMPTRAPFail(error));
    toast.error("Status: " + error, { autoClose: 1000 });
  }
}
export function* watchonPutSNMPTRAP() {
  yield takeEvery(PUT_SNMP_TRAP, onPutSNMPTRAP);
}
// snmp trap create
function* onCreateSNMPTRAP({ payload: data }) {
  try {
    yield put(createSNMPTRAPInit());
    const response = yield call(createsnmptrapdata, data);
    yield put(createSNMPTRAPSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(createSNMPTRAPFail(error));
    toast.error("Status: " + error, { autoClose: 1000 });
  }
}
export function* watchonCreateSNMPTRAP() {
  yield takeEvery(CREATE_SNMP_TRAP, onCreateSNMPTRAP);
}
// snmp trap delete
function* onDeleteSNMPTRAP({ payload: data }) {
  try {
    yield put(deleteSNMPTRAPInit());
    const response = yield call(deletesnmptrapdata, data);
    yield put(deleteSNMPTRAPSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(deleteSNMPTRAPFail(error));
    toast.error("Status: " + error, { autoClose: 1000 });
  }
}
export function* watchonDeleteSNMPTRAP() {
  yield takeEvery(DELETE_SNMP_TRAP, onDeleteSNMPTRAP);
}
// image version

function* onGetImageVersion({ payload: data }) {
  try {
    const response = yield call(getimageversion, data);
    yield put(getImageVersioningSuccess(response));
  } catch (error) {
    yield put(getImageVersioningFail(error));
  }
}
export function* watchonGetImageVersion() {
  yield takeEvery(GET_IMAGEVERSION, onGetImageVersion);
}
// set image version

function* onSetImageVersion({ payload: data }) {
  try {
    const response = yield call(setimageversion, data);
    yield put(setImageVersioningSuccess(response));
  } catch (error) {
    yield put(setImageVersioningFail(error));
  }
}
export function* watchonSetImageVersion() {
  yield takeEvery(SET_IMAGEVERSION, onSetImageVersion);
}
// set image upgrade

function* onSetImageUpgrade({ payload: data }) {
  try {
    const response = yield call(setimageupgrade, data);
    yield put(setImageUpgradeSuccess(response));
  } catch (error) {
    yield put(setImageUpgradeFail(error));
  }
}
export function* watchonSetImageUpgrade() {
  yield takeEvery(SET_IMAGEUPGRADE, onSetImageUpgrade);
}
// route ip
function* onGetROUTEIP({ payload: data }) {
  try {
    const response = yield call(getrouteipdata, { deviceId: data });
    yield put(getROUTEIPSuccess(response));
  } catch (error) {
    yield put(getROUTEIPFail(error));
  }
}
export function* watchonGetROUTEIP() {
  yield takeEvery(GET_ROUTE_IP, onGetROUTEIP);
}
// a snmp trap get
function* onPutROUTEIP({ payload: data }) {
  try {
    const response = yield call(putrouteipdata, data);
    yield put(putROUTEIPSuccess(response));
  } catch (error) {
    yield put(putROUTEIPFail(error));
  }
}
export function* watchonPutROUTEIP() {
  yield takeEvery(PUT_ROUTE_IP, onPutROUTEIP);
}
// snmp trap create
function* onCreateROUTEIP({ payload: data }) {
  try {
    const response = yield call(createrouteipdata, data);
    yield put(createROUTEIPSuccess(response));
  } catch (error) {
    yield put(createROUTEIPFail(error));
  }
}
export function* watchonCreateROUTEIP() {
  yield takeEvery(CREATE_ROUTE_IP, onCreateROUTEIP);
}
// snmp trap delete
function* onDeleteROUTEIP({ payload: data }) {
  try {
    const response = yield call(deleterouteipdata, data);
    yield put(deleteROUTEIPSuccess(response));
  } catch (error) {
    yield put(deleteROUTEIPFail(error));
  }
}
export function* watchonDeleteROUTEIP() {
  yield takeEvery(DELETE_ROUTE_IP, onDeleteROUTEIP);
}
// MGMT IP
function* onGetMGMTIP({ payload: data }) {
  try {
    const response = yield call(getmgmtipdata, { deviceId: data });
    yield put(getMGMTIPSuccess(response));
  } catch (error) {
    yield put(getMGMTIPFail(error));
  }
}
export function* watchonGetMGMTIP() {
  yield takeEvery(GET_MGMT_IP, onGetMGMTIP);
}
// snmp trap create
function* onCreateMGMTIP({ payload: data }) {
  try {
    const response = yield call(createmgmtipdata, data);
    yield put(createMGMTIPSuccess(response));
  } catch (error) {
    yield put(createMGMTIPFail(error));
  }
}
export function* watchonCreateMGMTIP() {
  yield takeEvery(CREATE_MGMT_IP, onCreateMGMTIP);
}
// snmp trap delete
function* onDeleteMGMTIP({ payload: data }) {
  try {
    const response = yield call(deletemgmtipdata, data);
    yield put(deleteMGMTIPSuccess(response));
  } catch (error) {
    yield put(deleteMGMTIPFail(error));
  }
}
export function* watchonDeleteMGMTIP() {
  yield takeEvery(DELETE_MGMT_IP, onDeleteMGMTIP);
}
function* onPutMGMTIP({ payload: data }) {
  try {
    const response = yield call(putmgmtipdata, data);
    yield put(putMGMTIPSuccess(response));
  } catch (error) {
    yield put(putMGMTIPFail(error));
  }
}
export function* watchonPutMGMTIP() {
  yield takeEvery(PUT_MGMT_IP, onPutMGMTIP);
}
//GET MAPS BY DEVICE ID
function* onSetMapByDeviceID({ payload: { data } }) {
  try {
    yield put(getMapByDeviceIDInit());
    const response = yield call(getMapDataByDeviceID, data);
    yield put(getMapByDeviceIDSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(getMapByDeviceIDFail(error));
    toast.error("Status: " + error, { autoClose: 1000 });
  }
}
export function* watchonGetMapDataByDeviceID() {
  yield takeEvery(GET_MAP_DATABY_DEVICEID, onSetMapByDeviceID);
}

//DELETE ALL MEMBER PORTS
function* onDeleteAllMemberPorts({ payload: data }) {
  try {
    const response = yield call(deleteAllMemberPorts, data);
    yield put(deleteAllMemberPortSuccess(response));
    toast.success("Successful applied packet broker configuration");
  } catch (error) {
    yield put(deleteAllMemberPortFail(error));
    toast.error("Failed to apply packet broker configuration");
  }
}
export function* watchonDeleteAllMemberPorts() {
  yield takeEvery(DELETE_ALL_MEMBERPORTS, onDeleteAllMemberPorts);
}

//DELETE PARTICULAR PORT
function* onDeleteParticularPort({ payload: data }) {
  try {
    const response = yield call(deleteParticularPort, data);
    yield put(deleteParticularPortSuccess(response));
  } catch (error) {
    yield put(deleteParticularPortFailure(error));
  }
}

export function* watchonDeleteParticularPort() {
  yield takeEvery(DELETE_PARTICULAR_MEMBERPORT, onDeleteParticularPort);
}

//OVERVIEW DATA
function* onGetOverviewData({ payload: data }) {
  try {
    yield put(getOverviewInit());
    const response = yield call(getOverviewData, data);
    yield put(getOverviewSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message, { autoClose: 1000 });
    }
  } catch (error) {
    yield put(getOverviewFailure(error));
    if (error != undefined) {
      toast.error("Status: " + error, { autoClose: 1000 });
    }
  }
}
export function* watchonOverviewData() {
  yield takeEvery(GET_OVERVIEW_DATA, onGetOverviewData);
}
function* getMapSaga() {
  yield all([fork(watchFetchMapData)]);
  yield all([fork(watchSetMapConfigData)]);
  // Interfaces
  yield all([fork(watchFetchPacketBrokerInterfaceData)]);
  yield all([fork(watchSetPacketBrokerInterfaceData)]);
  // Map
  yield all([fork(watchonGetMap)]);
  yield all([fork(watchonSetMap)]);
  yield all([fork(watchonPutMap)]);
  yield all([fork(watchonDeleteMap)]);
  // Rule
  yield all([fork(watchonGetRule)]);
  yield all([fork(watchonGetOneRule)]);
  yield all([fork(watchonSetRule)]);
  yield all([fork(watchonPutRule)]);
  yield all([fork(watchonDeleteRule)]);
  yield all([fork(watchonClearRuleCounters)]);
  yield all([fork(watchonClearOneRuleCounters)]);

  // Port channel
  yield all([fork(watchonGetPortChannel)]);
  yield all([fork(watchonSetPortChannel)]);
  yield all([fork(watchonPutPortChannel)]);
  yield all([fork(watchonDeletePortChannel)]);
  yield all([fork(watchonDeleteAllPortchannelMembers)]);
  yield all([fork(watchonDeleteParticularPortchannelMembers)]);
  // Interface counters
  yield all([fork(watchonGetInterfaceCounter)]);
  // DPBSTAT
  yield all([fork(watchonGetDPBSTAT)]);
  // Rule Stats
  yield all([fork(watchonGetRuleStats)]);
  // SNMP comm
  yield all([fork(watchonGetSNMPCOMM)]);
  yield all([fork(watchonCreateSNMPCOMM)]);
  yield all([fork(watchonDeleteSNMPCOMM)]);
  // SNMP TRAP
  yield all([fork(watchonGetSNMPTRAP)]);
  yield all([fork(watchonPutSNMPTRAP)]);
  yield all([fork(watchonCreateSNMPTRAP)]);
  yield all([fork(watchonDeleteSNMPTRAP)]);
  // IMAGE VERSIONING AND UPGRADE
  yield all([fork(watchonGetImageVersion)]);
  yield all([fork(watchonSetImageVersion)]);
  yield all([fork(watchonSetImageUpgrade)]);
  // ROUTE IP
  yield all([fork(watchonGetROUTEIP)]);
  yield all([fork(watchonPutROUTEIP)]);
  yield all([fork(watchonCreateROUTEIP)]);
  yield all([fork(watchonDeleteROUTEIP)]);

  // MGMT IP
  yield all([fork(watchonGetMGMTIP)]);
  yield all([fork(watchonPutMGMTIP)]);
  yield all([fork(watchonCreateMGMTIP)]);
  yield all([fork(watchonDeleteMGMTIP)]);
  //GET MAP BY DEVICE ID
  yield all([fork(watchonGetMapDataByDeviceID)]);
  //DELETE ALL MEMBER PORTS
  yield all([fork(watchonDeleteAllMemberPorts)]);
  //DELETE PARTICULAR MEMBER PORTS
  yield all([fork(watchonDeleteParticularPort)]);
  //OVERVIEW DATA
  yield all([fork(watchonOverviewData)]);
}

export default getMapSaga;
