import {
  // Get map config data
  GET_MAP_CONFIG_DATA_INIT,
  GET_MAP_CONFIG_DATA,
  GET_MAP_CONFIG_DATA_SUCCESS,
  GET_MAP_CONFIG_DATA_FAIL,
  // Set map config data
  SET_MAP_CONFIG_DATA_INIT,
  SET_MAP_CONFIG_DATA_SUCCESS,
  SET_MAP_CONFIG_DATA_FAIL,
  SET_MAP_CONFIG_DATA,

  // Packet Broker Interfaces

  // GET
  GET_PACKET_BROKER_INTERFACES_DATA,
  GET_PACKET_BROKER_INTERFACES_DATA_FAIL,
  GET_PACKET_BROKER_INTERFACES_DATA_SUCCESS,

  // SET
  SET_PACKET_BROKER_INTERFACES_DATA,
  SET_PACKET_BROKER_INTERFACES_DATA_FAIL,
  SET_PACKET_BROKER_INTERFACES_DATA_SUCCESS,

  // MAP
  //GET
  GET_MAP_DATA_INIT,
  GET_MAP_DATA_SUCCESS,
  GET_MAP_DATA_FAIL,
  GET_MAP_DATA,
  //POST
  SET_MAP_DATA_INIT,
  SET_MAP_DATA_SUCCESS,
  SET_MAP_DATA_FAIL,
  SET_MAP_DATA,
  //PUT
  UPDATE_MAP_DATA_INIT,
  UPDATE_MAP_DATA_SUCCESS,
  UPDATE_MAP_DATA_FAIL,
  UPDATE_MAP_DATA,
  //DELETE
  DELETE_MAP_DATA_INIT,
  DELETE_MAP_DATA_SUCCESS,
  DELETE_MAP_DATA_FAIL,
  DELETE_MAP_DATA,

  // RULES
  //GET
  GET_RULE_DATA_INIT,
  GET_RULE_DATA_SUCCESS,
  GET_RULE_DATA_FAIL,
  GET_RULE_DATA,
  GET_ONE_RULE_DATA_INIT,
  GET_ONE_RULE_DATA_SUCCESS,
  GET_ONE_RULE_DATA_FAIL,
  GET_ONE_RULE_DATA,
  //POST
  SET_RULE_DATA_INIT,
  SET_RULE_DATA_SUCCESS,
  SET_RULE_DATA_FAIL,
  SET_RULE_DATA,
  //PUT
  UPDATE_RULE_DATA_INIT,
  UPDATE_RULE_DATA_SUCCESS,
  UPDATE_RULE_DATA_FAIL,
  UPDATE_RULE_DATA,
  //DELETE
  DELETE_RULE_DATA_INIT,
  DELETE_RULE_DATA_SUCCESS,
  DELETE_RULE_DATA_FAIL,
  DELETE_RULE_DATA,
  //clear rules stats
  CLEAR_RULE_STATS_INIT,
  CLEAR_RULE_STATS_SUCCESS,
  CLEAR_RULE_STATS_FAIL,
  CLEAR_RULE_STATS,
  //clear rules stats
  CLEAR_ONE_RULE_STATS_INIT,
  CLEAR_ONE_RULE_STATS_SUCCESS,
  CLEAR_ONE_RULE_STATS_FAIL,
  CLEAR_ONE_RULE_STATS,
  // PORTCHANNEL
  //GET
  GET_PORTCHANNEL_DATA_SUCCESS,
  GET_PORTCHANNEL_DATA_FAIL,
  GET_PORTCHANNEL_DATA,
  //POST
  SET_PORTCHANNEL_DATA_SUCCESS,
  SET_PORTCHANNEL_DATA_FAIL,
  SET_PORTCHANNEL_DATA,
  //PUT
  UPDATE_PORTCHANNEL_DATA_SUCCESS,
  UPDATE_PORTCHANNEL_DATA_FAIL,
  UPDATE_PORTCHANNEL_DATA,
  //DELETE
  DELETE_PORTCHANNEL_DATA_SUCCESS,
  DELETE_PORTCHANNEL_DATA_FAIL,
  DELETE_PORTCHANNEL,
  DELETE_PORTCHANNEL_ALL_MEMBERS,
  DELETE_PORTCHANNEL_ALL_MEMBERS_SUCCESS,
  DELETE_PORTCHANNEL_ALL_MEMBERS_FAIL,
  DELETE_PORTCHANNEL_PARTICULAR_MEMBERS,
  DELETE_PORTCHANNEL_PARTICULAR_MEMBERS_FAIL,
  DELETE_PORTCHANNEL_PARTICULAR_MEMBERS_SUCCESS,

  // INTERFACE COUNTER
  //GET
  GET_INTERFACE_COUNT_SUCCESS,
  GET_INTERFACE_COUNT_FAIL,
  GET_INTERFACE_COUNT,

  // DPBSTAT
  //GET
  GET_DPBSTAT_SUCCESS,
  GET_DPBSTAT_FAIL,
  GET_DPBSTAT,

  // RULE STATS
  GET_RULE_STATS_INIT,
  GET_RULE_STATS_SUCCESS,
  GET_RULE_STATS_FAIL,
  GET_RULE_STATS,
  //SNMP comm
  GET_SNMP_COMM_INIT,
  GET_SNMP_COMM_SUCCESS,
  GET_SNMP_COMM_FAIL,
  GET_SNMP_COMM,
  CREATE_SNMP_COMM_INIT,
  CREATE_SNMP_COMM_SUCCESS,
  CREATE_SNMP_COMM_FAIL,
  CREATE_SNMP_COMM,
  DELETE_SNMP_COMM_INIT,
  DELETE_SNMP_COMM_SUCCESS,
  DELETE_SNMP_COMM_FAIL,
  DELETE_SNMP_COMM,
  //SNMP TRAP
  GET_SNMP_TRAP_SUCCESS,
  GET_SNMP_TRAP_FAIL,
  GET_SNMP_TRAP,
  PUT_SNMP_TRAP_INIT,
  PUT_SNMP_TRAP_SUCCESS,
  PUT_SNMP_TRAP_FAIL,
  PUT_SNMP_TRAP,
  CREATE_SNMP_TRAP_INIT,
  CREATE_SNMP_TRAP_SUCCESS,
  CREATE_SNMP_TRAP_FAIL,
  CREATE_SNMP_TRAP,
  DELETE_SNMP_TRAP_INIT,
  DELETE_SNMP_TRAP_SUCCESS,
  DELETE_SNMP_TRAP_FAIL,
  DELETE_SNMP_TRAP,
  // image versioning
  GET_IMAGEVERSION_SUCCESS,
  GET_IMAGEVERSION_FAIL,
  GET_IMAGEVERSION,
  SET_IMAGEVERSION_SUCCESS,
  SET_IMAGEVERSION_FAIL,
  SET_IMAGEVERSION,
  SET_IMAGEUPGRADE_SUCCESS,
  SET_IMAGEUPGRADE_FAIL,
  SET_IMAGEUPGRADE,

  //ROUTE
  GET_ROUTE_IP_SUCCESS,
  GET_ROUTE_IP_FAIL,
  GET_ROUTE_IP,
  PUT_ROUTE_IP_SUCCESS,
  PUT_ROUTE_IP_FAIL,
  PUT_ROUTE_IP,
  CREATE_ROUTE_IP_SUCCESS,
  CREATE_ROUTE_IP_FAIL,
  CREATE_ROUTE_IP,
  DELETE_ROUTE_IP_SUCCESS,
  DELETE_ROUTE_IP_FAIL,
  DELETE_ROUTE_IP,
  //MGMT IP
  GET_MGMT_IP_SUCCESS,
  GET_MGMT_IP_FAIL,
  GET_MGMT_IP,
  PUT_MGMT_IP_SUCCESS,
  PUT_MGMT_IP_FAIL,
  PUT_MGMT_IP,
  CREATE_MGMT_IP_SUCCESS,
  CREATE_MGMT_IP_FAIL,
  CREATE_MGMT_IP,
  DELETE_MGMT_IP_SUCCESS,
  DELETE_MGMT_IP_FAIL,
  DELETE_MGMT_IP,

  //Get Map Data By Posting Device ID
  GET_MAP_DATA_BY_DEVICEID_INIT,
  GET_MAP_DATA_BY_DEVICEID_SUCCESS,
  GET_MAP_DATA_BY_DEVICEID_FAIL,
  GET_MAP_DATABY_DEVICEID,
  DELETE_ALL_MEMBERPORTS_SUCCESS,
  DELETE_ALL_MEMBERPORTS_FAIL,
  DELETE_ALL_MEMBERPORTS,

  //delete particular port
  DELETE_PARTICULAR_MEMBERPORT_SUCCESS,
  DELETE_PARTICULAR_MEMBERPORT_FAIL,
  DELETE_PARTICULAR_MEMBERPORT,

  //OVERVIEW DATA
  GET_OVERVIEW_DATA_INIT,
  GET_OVERVIEW_DATA_SUCCESS,
  GET_OVERVIEW_DATA_FAIL,
  GET_OVERVIEW_DATA,
} from "./actionTypes";

export const getMapConfigInit = () => ({
  type: GET_MAP_CONFIG_DATA_SUCCESS,
});
export const getMapConfigSuccess = (data) => ({
  type: GET_MAP_CONFIG_DATA_SUCCESS,
  payload: data,
});

export const getMapConfigFail = (error) => ({
  type: GET_MAP_CONFIG_DATA_FAIL,
  payload: error,
});

export const getMapConfigData = () => ({
  type: GET_MAP_CONFIG_DATA,
});

// Set Map configuration into database
export const setMapConfigInit = (data) => ({
  type: SET_MAP_CONFIG_DATA_INIT,
});
export const setMapConfigSuccess = (data) => ({
  type: SET_MAP_CONFIG_DATA_SUCCESS,
  payload: data,
});

export const setMapConfigFail = (error) => ({
  type: SET_MAP_CONFIG_DATA_FAIL,
  payload: error,
});

export const setMapConfigData = (mapdata) => ({
  type: SET_MAP_CONFIG_DATA,
  payload: mapdata,
});

// Packet Broker Interfaces

// Get Interface configuration from database
export const getInterfacesDataSuccess = (data) => ({
  type: GET_PACKET_BROKER_INTERFACES_DATA_SUCCESS,
  payload: data,
});

export const getInterfacesDataFail = (error) => ({
  type: GET_PACKET_BROKER_INTERFACES_DATA_FAIL,
  payload: error,
});

export const getInterfacesData = (deviceId) => ({
  type: GET_PACKET_BROKER_INTERFACES_DATA,
  payload: deviceId,
});

// Set Interface configuration into database
export const setInterfacesDataSuccess = (data) => ({
  type: SET_PACKET_BROKER_INTERFACES_DATA_SUCCESS,
  payload: data,
});

export const setInterfacesDataFail = (error) => ({
  type: SET_PACKET_BROKER_INTERFACES_DATA_FAIL,
  payload: error,
});

export const setInterfacesData = (interfaceData) => {
  return {
    type: SET_PACKET_BROKER_INTERFACES_DATA,
    payload: interfaceData,
  };
};

// SET

// Map
//Get
export const getMapInit = () => ({
  type: GET_MAP_DATA_INIT,
});
export const getMapSuccess = (data) => ({
  type: GET_MAP_DATA_SUCCESS,
  payload: data,
});
export const getMapFail = (error) => ({
  type: GET_MAP_DATA_FAIL,
  payload: error,
});
export const getMapData = () => ({
  type: GET_MAP_DATA,
});

//POST
export const setMapInit = () => ({
  type: SET_MAP_DATA_INIT,
});
export const setMapSuccess = (data) => ({
  type: SET_MAP_DATA_SUCCESS,
  payload: data,
});
export const setMapFail = (error) => ({
  type: SET_MAP_DATA_FAIL,
  payload: error,
});
export const setMapData = (data) => ({
  type: SET_MAP_DATA,
  payload: { data },
});

//PUT
export const putMapInit = () => ({
  type: UPDATE_MAP_DATA_INIT,
});
export const putMapSuccess = (data) => ({
  type: UPDATE_MAP_DATA_SUCCESS,
  payload: data,
});
export const putMapFail = (error) => ({
  type: UPDATE_MAP_DATA_FAIL,
  payload: error,
});
export const putMapData = (mapdata) => ({
  type: UPDATE_MAP_DATA,
  payload: mapdata,
});

//DELETE
export const deleteMapInit = () => ({
  type: DELETE_MAP_DATA_INIT,
});
export const deleteMapSuccess = (data) => ({
  type: DELETE_MAP_DATA_SUCCESS,
  payload: data,
});
export const deleteMapFail = (error) => ({
  type: DELETE_MAP_DATA_FAIL,
  payload: error,
});
export const deleteMapData = (data) => ({
  type: DELETE_MAP_DATA,
  payload: data,
});

// RULES
//Get
export const getRuleInit = () => ({
  type: GET_RULE_DATA_INIT,
});
export const getRuleSuccess = (data) => ({
  type: GET_RULE_DATA_SUCCESS,
  payload: data,
});

export const getRuleFail = (error) => ({
  type: GET_RULE_DATA_FAIL,
  payload: error,
});

export const getRuleData = (mid) => ({
  type: GET_RULE_DATA,
  payload: mid,
});

// Get one rule
export const getOneRuleInit = () => ({
  type: GET_ONE_RULE_DATA_INIT,
});
export const getOneRuleSuccess = (data) => ({
  type: GET_ONE_RULE_DATA_SUCCESS,
  payload: data,
});

export const getOneRuleFail = (error) => ({
  type: GET_ONE_RULE_DATA_FAIL,
  payload: error,
});

export const getOneRuleData = (data) => ({
  type: GET_ONE_RULE_DATA,
  payload: { data },
});

//POST
export const setRuleInit = () => ({
  type: SET_RULE_DATA_INIT,
});
export const setRuleSuccess = (data) => ({
  type: SET_RULE_DATA_SUCCESS,
  payload: data,
});

export const setRuleFail = (error) => ({
  type: SET_RULE_DATA_FAIL,
  payload: error,
});

export const setRuleData = (data) => ({
  type: SET_RULE_DATA,
  payload: { data },
});
//PUT
export const putRuleInit = () => ({
  type: UPDATE_RULE_DATA_INIT,
});
export const putRuleSuccess = (data) => ({
  type: UPDATE_RULE_DATA_SUCCESS,
  payload: data,
});

export const putRuleFail = (error) => ({
  type: UPDATE_RULE_DATA_FAIL,
  payload: error,
});

export const putRuleData = (mapdata) => ({
  type: UPDATE_RULE_DATA,
  payload: mapdata,
});
//DELETE
export const deleteRuleInit = () => ({
  type: DELETE_RULE_DATA_INIT,
});

export const deleteRuleSuccess = (data) => ({
  type: DELETE_RULE_DATA_SUCCESS,
  payload: data,
});

export const deleteRuleFail = (error) => ({
  type: DELETE_RULE_DATA_FAIL,
  payload: error,
});

export const deleteRuleData = (data, callback) => ({
  type: DELETE_RULE_DATA,
  payload: { data, callback },
});
// clear rules stats
export const clearRuleStatsInit = () => ({
  type: CLEAR_RULE_STATS_INIT,
});

export const clearRuleStatsSuccess = (data) => ({
  type: CLEAR_RULE_STATS_SUCCESS,
  payload: data,
});

export const clearRuleStatsFail = (error) => ({
  type: CLEAR_RULE_STATS_FAIL,
  payload: error,
});

export const clearRuleStatsData = (data) => ({
  type: CLEAR_RULE_STATS,
  payload: data,
});
// clear one rules stats
export const clearOneRuleStatsInit = () => ({
  type: CLEAR_ONE_RULE_STATS_INIT,
});

export const clearOneRuleStatsSuccess = (data) => ({
  type: CLEAR_ONE_RULE_STATS_SUCCESS,
  payload: data,
});

export const clearOneRuleStatsFail = (error) => ({
  type: CLEAR_ONE_RULE_STATS_FAIL,
  payload: error,
});

export const clearOneRuleStatsData = (data) => ({
  type: CLEAR_ONE_RULE_STATS,
  payload: data,
});

// PORTCHANNEL
//Get
export const getPortchannelSuccess = (data) => ({
  type: GET_PORTCHANNEL_DATA_SUCCESS,
  payload: data,
});

export const getPortchannelFail = (error) => ({
  type: GET_PORTCHANNEL_DATA_FAIL,
  payload: error,
});

export const getPortchannelData = () => ({
  type: GET_PORTCHANNEL_DATA,
});
//Post
export const setPortchannelSuccess = (data) => ({
  type: SET_PORTCHANNEL_DATA_SUCCESS,
  payload: data,
});

export const setPortchannelFail = (error) => ({
  type: SET_PORTCHANNEL_DATA_FAIL,
  payload: error,
});

export const setPortchannelData = (portdata) => ({
  // return {
  type: SET_PORTCHANNEL_DATA,
  payload: { portdata },
  //};
});

//PUT
export const putPortchannelSuccess = (data) => ({
  type: UPDATE_PORTCHANNEL_DATA_SUCCESS,
  payload: data,
});

export const putPortchannelFail = (error) => ({
  type: UPDATE_PORTCHANNEL_DATA_FAIL,
  payload: error,
});

export const putPortchannelData = (portdata) => ({
  type: UPDATE_PORTCHANNEL_DATA,
  payload: portdata,
});
//DELETE PORTCHANNEL
export const deletePortchannelSuccess = (data) => ({
  type: DELETE_PORTCHANNEL_DATA_SUCCESS,
  payload: data,
});

export const deletePortchannelFail = (error) => ({
  type: DELETE_PORTCHANNEL_DATA_FAIL,
  payload: error,
});

export const deletePortchannelData = (portid) => ({
  // return{
  type: DELETE_PORTCHANNEL,
  payload: portid,
  // };
});

// DELETE ALL MEMBERS
export const deletePortchannelAllMembersSuccess = (data) => ({
  type: DELETE_PORTCHANNEL_ALL_MEMBERS_SUCCESS,
  payload: data,
});

export const deletePortchannelAllMembersFail = (error) => ({
  type: DELETE_PORTCHANNEL_ALL_MEMBERS_FAIL,
  payload: error,
});

export const deletePortchannelAllMembersData = (portid) => ({
  // return{
  type: DELETE_PORTCHANNEL_ALL_MEMBERS,
  payload: portid,
  // };
});

// DELETE PARTICULAR MEMBERS
export const deletePortchannelParticularMembersSuccess = (data) => ({
  type: DELETE_PORTCHANNEL_PARTICULAR_MEMBERS_SUCCESS,
  payload: data,
});

export const deletePortchannelParticularMembersFail = (error) => ({
  type: DELETE_PORTCHANNEL_PARTICULAR_MEMBERS_FAIL,
  payload: error,
});

export const deletePortchannelParticularMembersData = (portid, ports) => ({
  // return{
  type: DELETE_PORTCHANNEL_PARTICULAR_MEMBERS,
  payload: portid,
  // };
});
// INTERFACE COUNTER
//Get
export const getInterfacecountSuccess = (data) => ({
  type: GET_INTERFACE_COUNT_SUCCESS,
  payload: data,
});

export const getInterfacecountFail = (error) => ({
  type: GET_INTERFACE_COUNT_FAIL,
  payload: error,
});

export const getInterfacecountData = () => ({
  type: GET_INTERFACE_COUNT,
});
// DPBSTAT
export const getDPBSTATSuccess = (data) => ({
  type: GET_DPBSTAT_SUCCESS,
  payload: data,
});

export const getDPBSTATFail = (error) => ({
  type: GET_DPBSTAT_FAIL,
  payload: error,
});

export const getDPBSTATData = () => ({
  type: GET_DPBSTAT,
});

// RULE STATS

export const getRuleStatInit = () => ({
  type: GET_RULE_STATS_INIT,
});

export const getRuleStatSuccess = (data) => ({
  type: GET_RULE_STATS_SUCCESS,
  payload: data,
});

export const getRuleStatFail = (error) => ({
  type: GET_RULE_STATS_FAIL,
  payload: error,
});

export const getRuleStatData = (data) => ({
  type: GET_RULE_STATS,
  payload: data,
});

// SNMP COMM

export const getSNMPCOMMInit = () => ({
  type: GET_SNMP_COMM_INIT,
});
export const getSNMPCOMMSuccess = (data) => ({
  type: GET_SNMP_COMM_SUCCESS,
  payload: data,
});

export const getSNMPCOMMFail = (error) => ({
  type: GET_SNMP_COMM_FAIL,
  payload: error,
});

export const getSNMPCOMMData = (data) => ({
  type: GET_SNMP_COMM,
  payload: data,
});

export const createSNMPCOMMInit = () => ({
  type: CREATE_SNMP_COMM_INIT,
});
export const createSNMPCOMMSuccess = (data) => ({
  type: CREATE_SNMP_COMM_SUCCESS,
  payload: data,
});

export const createSNMPCOMMFail = (error) => ({
  type: CREATE_SNMP_COMM_FAIL,
  payload: error,
});

export const createSNMPCOMMData = (data) => ({
  type: CREATE_SNMP_COMM,
  payload: data,
});

export const deleteSNMPCOMMInit = () => ({
  type: DELETE_SNMP_COMM_INIT,
});
export const deleteSNMPCOMMSuccess = (data) => ({
  type: DELETE_SNMP_COMM_SUCCESS,
  payload: data,
});
export const deleteSNMPCOMMFail = (error) => ({
  type: DELETE_SNMP_COMM_FAIL,
  payload: error,
});
export const deleteSNMPCOMM = (data) => ({
  type: DELETE_SNMP_COMM,
  payload: data,
});

// SNMP TRAP

export const getSNMPTRAPSuccess = (data) => ({
  type: GET_SNMP_TRAP_SUCCESS,
  payload: data,
});

export const getSNMPTRAPFail = (error) => ({
  type: GET_SNMP_TRAP_FAIL,
  payload: error,
});

export const getSNMPTRAPData = (data) => ({
  type: GET_SNMP_TRAP,
  payload: data,
});

// GET A SNMPTRAP CONFIG
export const putSNMPTRAPInit = () => ({
  type: PUT_SNMP_TRAP_INIT,
});
export const putSNMPTRAPSuccess = (data) => ({
  type: PUT_SNMP_TRAP_SUCCESS,
  payload: data,
});
export const putSNMPTRAPFail = (error) => ({
  type: PUT_SNMP_TRAP_FAIL,
  payload: error,
});
export const putSNMPTRAPData = (data) => ({
  type: PUT_SNMP_TRAP,
  payload: data,
});

export const createSNMPTRAPInit = () => ({
  type: CREATE_SNMP_TRAP_INIT,
});
export const createSNMPTRAPSuccess = (data) => ({
  type: CREATE_SNMP_TRAP_SUCCESS,
  payload: data,
});
export const createSNMPTRAPFail = (error) => ({
  type: CREATE_SNMP_TRAP_FAIL,
  payload: error,
});
export const createSNMPTRAPData = (data) => ({
  type: CREATE_SNMP_TRAP,
  payload: data,
});

export const deleteSNMPTRAPInit = () => ({
  type: DELETE_SNMP_TRAP_INIT,
});
export const deleteSNMPTRAPSuccess = (data) => ({
  type: DELETE_SNMP_TRAP_SUCCESS,
  payload: data,
});
export const deleteSNMPTRAPFail = (error) => ({
  type: DELETE_SNMP_TRAP_FAIL,
  payload: error,
});
export const deleteSNMPTRAP = (data) => ({
  type: DELETE_SNMP_TRAP,
  payload: data,
});

// image versioning

export const getImageVersioningSuccess = (data) => ({
  type: GET_IMAGEVERSION_SUCCESS,
  payload: data,
});
export const getImageVersioningFail = (error) => ({
  type: GET_IMAGEVERSION_FAIL,
  payload: error,
});
export const getImageVersioning = (data) => ({
  type: GET_IMAGEVERSION,
  payload: data,
});

export const setImageVersioningSuccess = (data) => ({
  type: SET_IMAGEVERSION_SUCCESS,
  payload: data,
});
export const setImageVersioningFail = (error) => ({
  type: SET_IMAGEVERSION_FAIL,
  payload: error,
});
export const setImageVersioning = (data) => ({
  type: SET_IMAGEVERSION,
  payload: data,
});

// Image upgrade

export const setImageUpgradeSuccess = (data) => ({
  type: SET_IMAGEUPGRADE_SUCCESS,
  payload: data,
});
export const setImageUpgradeFail = (error) => ({
  type: SET_IMAGEUPGRADE_FAIL,
  payload: error,
});
export const setImageUpgrade = (data) => ({
  type: SET_IMAGEUPGRADE,
  payload: data,
});

// ROUTE IP

export const getROUTEIPSuccess = (data) => ({
  type: GET_ROUTE_IP_SUCCESS,
  payload: data,
});

export const getROUTEIPFail = (error) => ({
  type: GET_ROUTE_IP_FAIL,
  payload: error,
});

export const getROUTEIPData = (data) => ({
  type: GET_ROUTE_IP,
  payload: data,
});
// GET A ROUTEIP CONFIG

export const putROUTEIPSuccess = (data) => ({
  type: PUT_ROUTE_IP_SUCCESS,
  payload: data,
});

export const putROUTEIPFail = (error) => ({
  type: PUT_ROUTE_IP_FAIL,
  payload: error,
});

export const putROUTEIPData = (data) => ({
  type: PUT_ROUTE_IP,
  payload: data,
});

export const createROUTEIPSuccess = (data) => ({
  type: CREATE_ROUTE_IP_SUCCESS,
  payload: data,
});

export const createROUTEIPFail = (error) => ({
  type: CREATE_ROUTE_IP_FAIL,
  payload: error,
});

export const createROUTEIPData = (data) => ({
  type: CREATE_ROUTE_IP,
  payload: data,
});

export const deleteROUTEIPSuccess = (data) => ({
  type: DELETE_ROUTE_IP_SUCCESS,
  payload: data,
});
export const deleteROUTEIPFail = (error) => ({
  type: DELETE_ROUTE_IP_FAIL,
  payload: error,
});
export const deleteROUTEIP = (data) => ({
  type: DELETE_ROUTE_IP,
  payload: { data },
});

// MGMT IP

export const getMGMTIPSuccess = (data) => ({
  type: GET_MGMT_IP_SUCCESS,
  payload: data,
});

export const getMGMTIPFail = (error) => ({
  type: GET_MGMT_IP_FAIL,
  payload: error,
});

export const getMGMTIPData = (data) => ({
  type: GET_MGMT_IP,
  payload: data,
});
// GET A MGMTIP CONFIG

export const putMGMTIPSuccess = (data) => ({
  type: PUT_MGMT_IP_SUCCESS,
  payload: data,
});

export const putMGMTIPFail = (error) => ({
  type: PUT_MGMT_IP_FAIL,
  payload: error,
});

export const putMGMTIPData = (data) => ({
  type: PUT_MGMT_IP,
  payload: data,
});

export const createMGMTIPSuccess = (data) => ({
  type: CREATE_MGMT_IP_SUCCESS,
  payload: data,
});

export const createMGMTIPFail = (error) => ({
  type: CREATE_MGMT_IP_FAIL,
  payload: error,
});

export const createMGMTIPData = (data) => ({
  type: CREATE_MGMT_IP,
  payload: data,
});

export const deleteMGMTIPSuccess = (data) => ({
  type: DELETE_MGMT_IP_SUCCESS,
  payload: data,
});
export const deleteMGMTIPFail = (error) => ({
  type: DELETE_MGMT_IP_FAIL,
  payload: error,
});
export const deleteMGMTIP = (data) => ({
  type: DELETE_MGMT_IP,
  payload: { data },
});

//GET MAP DATA BY DEVICE ID
//POST

export const getMapByDeviceIDInit = () => ({
  type: GET_MAP_DATA_BY_DEVICEID_INIT,
});
export const getMapByDeviceIDSuccess = (data) => ({
  type: GET_MAP_DATA_BY_DEVICEID_SUCCESS,
  payload: data,
});

export const getMapByDeviceIDFail = (error) => ({
  type: GET_MAP_DATA_BY_DEVICEID_FAIL,
  payload: error,
});

export const getMapByDeviceIDData = (data) => ({
  type: GET_MAP_DATABY_DEVICEID,
  payload: { data },
});

/// DELETE All Member Ports
export const deleteAllMemberPortSuccess = (data) => ({
  type: DELETE_ALL_MEMBERPORTS_SUCCESS,
  payload: data,
});

export const deleteAllMemberPortFail = (error) => {
  return {
    type: DELETE_ALL_MEMBERPORTS_FAIL,
    payload: error,
  };
};

export const deleteAllMemberPort = (mid) => ({
  type: DELETE_ALL_MEMBERPORTS,
  payload: mid,
});

// Delete Particular Member Port
export const deleteParticularPortSuccess = (data) => ({
  type: DELETE_PARTICULAR_MEMBERPORT_SUCCESS,
  payload: data,
});

export const deleteParticularPortFailure = (error) => {
  return {
    type: DELETE_PARTICULAR_MEMBERPORT_FAIL,
    payload: error,
  };
};

export const deleteParticularPort = (mid) => ({
  type: DELETE_PARTICULAR_MEMBERPORT,
  payload: mid,
});

//OVERVIEW DATA

export const getOverviewInit = () => ({
  type: GET_OVERVIEW_DATA_INIT,
});
export const getOverviewSuccess = (data) => ({
  type: GET_OVERVIEW_DATA_SUCCESS,
  payload: data,
});
export const getOverviewFailure = (error) => {
  return {
    type: GET_OVERVIEW_DATA_FAIL,
    payload: error,
  };
};
export const getOverviewData = (deviceId) => ({
  type: GET_OVERVIEW_DATA,
  payload: deviceId,
});
