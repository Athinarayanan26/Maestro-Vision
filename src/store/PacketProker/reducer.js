import {
  // Get Map config
  GET_MAP_CONFIG_DATA_SUCCESS,
  GET_MAP_CONFIG_DATA_FAIL,
  // Set Map config
  SET_MAP_CONFIG_DATA_SUCCESS,
  SET_MAP_CONFIG_DATA_FAIL,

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
  //POST
  SET_MAP_DATA_INIT,
  SET_MAP_DATA_SUCCESS,
  SET_MAP_DATA_FAIL,
  //PUT
  UPDATE_MAP_DATA_INIT,
  UPDATE_MAP_DATA_SUCCESS,
  UPDATE_MAP_DATA_FAIL,
  //DELETE
  DELETE_MAP_DATA_INIT,
  DELETE_MAP_DATA_SUCCESS,
  DELETE_MAP_DATA_FAIL,

  // RULES
  //GET
  GET_RULE_DATA_INIT,
  GET_RULE_DATA_SUCCESS,
  GET_RULE_DATA_FAIL,
  GET_ONE_RULE_DATA_INIT,
  GET_ONE_RULE_DATA_SUCCESS,
  GET_ONE_RULE_DATA_FAIL,
  //POST
  SET_RULE_DATA,
  SET_RULE_DATA_INIT,
  SET_RULE_DATA_SUCCESS,
  SET_RULE_DATA_FAIL,
  //PUT
  UPDATE_RULE_DATA_INIT,
  UPDATE_RULE_DATA_SUCCESS,
  UPDATE_RULE_DATA_FAIL,
  //DELETE
  DELETE_RULE_DATA_INIT,
  DELETE_RULE_DATA,
  DELETE_RULE_DATA_SUCCESS,
  DELETE_RULE_DATA_FAIL,
  //CLEAR STATS
  CLEAR_RULE_STATS_INIT,
  CLEAR_RULE_STATS,
  CLEAR_RULE_STATS_SUCCESS,
  CLEAR_RULE_STATS_FAIL,
  CLEAR_ONE_RULE_STATS_INIT,
  CLEAR_ONE_RULE_STATS,
  CLEAR_ONE_RULE_STATS_SUCCESS,
  CLEAR_ONE_RULE_STATS_FAIL,


  // PORTCHANNEL
  //GET
  GET_PORTCHANNEL_DATA_SUCCESS,
  GET_PORTCHANNEL_DATA_FAIL,
  //POST
  SET_PORTCHANNEL_DATA_SUCCESS,
  SET_PORTCHANNEL_DATA_FAIL,
  //PUT
  UPDATE_PORTCHANNEL_DATA_SUCCESS,
  UPDATE_PORTCHANNEL_DATA_FAIL,
  DELETE_PORTCHANNEL_ALL_MEMBERS_SUCCESS,
  DELETE_PORTCHANNEL_ALL_MEMBERS_FAIL,
  DELETE_PORTCHANNEL_PARTICULAR_MEMBERS_SUCCESS,
  DELETE_PORTCHANNEL_PARTICULAR_MEMBERS_FAIL,
  //DELETE
  DELETE_PORTCHANNEL_DATA_SUCCESS,
  DELETE_PORTCHANNEL_DATA_FAIL,

  // INTERFACE COUNTER
  //GET
  GET_INTERFACE_COUNT_SUCCESS,
  GET_INTERFACE_COUNT_FAIL,

  // DPBSTAT
  //GET
  GET_DPBSTAT_SUCCESS,
  GET_DPBSTAT_FAIL,

  //Get Map Data By Posting Device ID
  GET_MAP_DATA_BY_DEVICEID_INIT,
  GET_MAP_DATA_BY_DEVICEID_SUCCESS,
  GET_MAP_DATA_BY_DEVICEID_FAIL,

  DELETE_ALL_MEMBERPORTS_FAIL,
  DELETE_ALL_MEMBERPORTS_SUCCESS,

  //delete particular port 
  DELETE_PARTICULAR_MEMBERPORT_FAIL,
  DELETE_PARTICULAR_MEMBERPORT_SUCCESS,

  // RULE STATS
  GET_RULE_STATS_INIT,
  GET_RULE_STATS_SUCCESS,
  GET_RULE_STATS_FAIL,

  //SNMP COMM
  GET_SNMP_COMM_INIT,
  GET_SNMP_COMM_SUCCESS,
  GET_SNMP_COMM_FAIL,
  CREATE_SNMP_COMM_INIT,
  CREATE_SNMP_COMM_SUCCESS,
  CREATE_SNMP_COMM_FAIL,
  DELETE_SNMP_COMM_INIT,
  DELETE_SNMP_COMM_SUCCESS,
  DELETE_SNMP_COMM_FAIL,
  //SNMP TRAP
  GET_SNMP_TRAP_SUCCESS,
  GET_SNMP_TRAP_FAIL,
  PUT_SNMP_TRAP_INIT,
  PUT_SNMP_TRAP_SUCCESS,
  PUT_SNMP_TRAP_FAIL,
  CREATE_SNMP_TRAP_INIT,
  CREATE_SNMP_TRAP_SUCCESS,
  CREATE_SNMP_TRAP_FAIL,
  DELETE_SNMP_TRAP_INIT,
  DELETE_SNMP_TRAP_SUCCESS,
  DELETE_SNMP_TRAP_FAIL,
  //IMAGE
  GET_IMAGEVERSION_SUCCESS,
  GET_IMAGEVERSION_FAIL,
  SET_IMAGEVERSION_SUCCESS,
  SET_IMAGEVERSION_FAIL,
  SET_IMAGEUPGRADE_SUCCESS,
  SET_IMAGEUPGRADE_FAIL,
  //Route ip
  GET_ROUTE_IP_SUCCESS,
  GET_ROUTE_IP_FAIL,
  PUT_ROUTE_IP_SUCCESS,
  PUT_ROUTE_IP_FAIL,
  CREATE_ROUTE_IP_SUCCESS,
  CREATE_ROUTE_IP_FAIL,
  DELETE_ROUTE_IP_SUCCESS,
  DELETE_ROUTE_IP_FAIL,
  //mgmt ip
  GET_MGMT_IP_SUCCESS,
  GET_MGMT_IP_FAIL,
  //PUT mgmt ip
  PUT_MGMT_IP_SUCCESS,
  PUT_MGMT_IP_FAIL,
  //mgmt ip
  CREATE_MGMT_IP_SUCCESS,
  CREATE_MGMT_IP_FAIL,
  //DELETE mgmt ip
  DELETE_MGMT_IP_SUCCESS,
  DELETE_MGMT_IP_FAIL,

  //DND overview data
  GET_OVERVIEW_DATA,
  GET_OVERVIEW_DATA_INIT,
  GET_OVERVIEW_DATA_SUCCESS,
  GET_OVERVIEW_DATA_FAIL,
} from "./actionTypes";

const INIT_STATE = {
  mapDataList: [],
  addMapData: [],
  mapCreationResponse: {},
  mapDeleteResponse: {},
  getRule_red: [],
  getOneRule_red: [],
  setRule_red: [],
  setRule_redLoading: false,
  setRule_redSuccess: false,
  delRule_red: [],
  clearRulesStats: [],
  clearOneRulesStats: [],
  delRule_redError: {},
  delRule_redSuccess: false,
  setPortChannel: [],
  getPortchannel: [],
  deletePortchannel: [],
  updateportchannel: [],
  deleteAllPortchannelMembers: [],
  deleteParticularPortchannelMembers: [],
  error: {},
  coOrdinateDataSet: [],
  maprulestats: [],
  getsnmpcomm: [],
  createsnmpcomm: [],
  deletesnmpcomm: [],
  getsnmptrap: [],
  putsnmptrap: [],
  createsnmptrap: [],
  deletesnmptrap: [],
  getrouteip: [],
  putrouteip: [],
  createrouteip: [],
  deleterouteip: [],
  getimageversion: [],
  setimageversion: [],
  setimageupgrade: [],
  getmgmtip: [],
  putmgmtip: [],
  createmgmtip: [],
  deletemgmtip: [],
  isLoadingsetimageversion: null,
  isLoadingsetimageupgrade: null,
  deleteParticularPort: [],
  deleteAllMemberPorts: [],
  mapList: [],
  overviewData: [],
  //overviewDataLoading: false,
  // packetprokerLoading:false,
  // packetprokerLoading:false,
};

const PacketProker_reducer = (state = INIT_STATE, action) => {
  switch (action.type) {
    // Map configuration  
    case GET_MAP_DATA_INIT:
      return {
        ...state,
      };
    case GET_MAP_DATA_SUCCESS:
      return {
        ...state,
        mapLoading: false,
        mapDataList: action.payload,
      };
    case GET_MAP_DATA_FAIL:
      return {
        ...state,
        mapLoading: false,
        error: action.payload,
      };

    // Set map
    case SET_MAP_DATA_INIT:
      return {
        ...state,
        mapLoading: true,
      };
    case SET_MAP_DATA_SUCCESS:
      return {
        ...state,
        mapLoading: false,
        mapCreationResponse: action.payload,
      };

    case SET_MAP_DATA_FAIL:
      return {
        ...state,
        mapLoading: false,
        error: action.payload,
      };
    // Delete map deleteMapInit
    case DELETE_MAP_DATA_INIT:
      return {
        ...state,
        mapLoading: true,
      };
    case DELETE_MAP_DATA_SUCCESS:
      return {
        ...state,
        mapLoading: false,
        mapDeleteResponse: action.payload,
      };

    case DELETE_MAP_DATA_FAIL:
      return {
        ...state,
        mapLoading: false,
        error: action.payload,
      };


    // Get Rule
    case GET_RULE_DATA_INIT:
      return {
        ...state,
        ruleLoading: true,
      };
    case GET_RULE_DATA_SUCCESS:
      return {
        ...state,
        ruleLoading: false,
        getRule_red: action.payload,
      };

    case GET_RULE_DATA_FAIL:
      return {
        ...state,
        ruleLoading: false,
        error: action.payload,
      };

    // Get One Rule
    case GET_ONE_RULE_DATA_INIT:
      return {
        ...state,
        ruleLoading: true,
      };

    case GET_ONE_RULE_DATA_SUCCESS:
      return {
        ...state,
        ruleLoading: false,
        getOneRule_red: action.payload,
      };

    case GET_ONE_RULE_DATA_FAIL:
      return {
        ...state,
        ruleLoading: false,
        error: action.payload,
      };
    // Set Rule
    case SET_RULE_DATA_INIT:
      return {
        ...state,
        ruleLoading: true,
      };
    case SET_RULE_DATA:
      return {
        ...state,
        setRule_redLoading: true,
        setRule_redSuccess: false,
      };
    case SET_RULE_DATA_SUCCESS:
      return {
        ...state,
        ruleLoading: false,
        setRule_redLoading: false,
        setRule_redSuccess: true,
        setRule_red: action.payload,
      };

    case SET_RULE_DATA_FAIL:
      return {
        ...state,
        ruleLoading: false,
        setRule_redLoading: false,
        setRule_redSuccess: false,
        error: action.payload,
      };
    case DELETE_RULE_DATA_INIT:
      return {
        ...state,
        ruleLoading: true,
        delRule_redSuccess: false,
      };
    case DELETE_RULE_DATA:
      return {
        ...state,
        delRule_redLoading: true,
        delRule_redSuccess: false,
      };
    case DELETE_RULE_DATA_SUCCESS:
      return {
        ...state,
        ruleLoading: false,
        delRule_red: action.payload,
        delRule_redLoading: false,
        delRule_redSuccess: true,
      };

    case DELETE_RULE_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
        ruleLoading: false,
        delRule_redLoading: false,
        delRule_redSuccess: false,

      };
    // CLEAR Maps COUNTERS

    case CLEAR_RULE_STATS_INIT:
      return {
        ...state,
        ruleLoading: true,
      };
    case CLEAR_RULE_STATS_SUCCESS:
      return {
        ...state,
        ruleLoading: false,
        clearRulesStats: action.payload,
      };

    case CLEAR_RULE_STATS_FAIL:
      return {
        ...state,
        ruleLoading: false,
        error: action.payload,
      };
    // CLEAR One rule COUNTERS

    case CLEAR_ONE_RULE_STATS_INIT:
      return {
        ...state,
        ruleLoading: true,
      };
    case CLEAR_ONE_RULE_STATS_SUCCESS:
      return {
        ...state,
        ruleLoading: false,
        clearOneRulesStats: action.payload,
      };

    case CLEAR_ONE_RULE_STATS_FAIL:
      return {
        ...state,
        ruleLoading: false,
        error: action.payload,
      };

    // Get interface
    case GET_PACKET_BROKER_INTERFACES_DATA_SUCCESS:
      return {
        ...state,
        coOrdinateDataSet: action.payload,
      };

    case GET_PACKET_BROKER_INTERFACES_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    // Set interface
    case SET_PACKET_BROKER_INTERFACES_DATA_SUCCESS:
      return {
        ...state,
        addMapData: action.payload,
      };

    case SET_PACKET_BROKER_INTERFACES_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    //set PortChannel
    case SET_PORTCHANNEL_DATA_SUCCESS:
      return {
        ...state,
        setPortChannel: action.payload,
      };
    case SET_PORTCHANNEL_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    //Get portchannel
    case GET_PORTCHANNEL_DATA_SUCCESS:
      return {
        ...state,
        getPortchannel: action.payload,
      };

    case GET_PORTCHANNEL_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    //delete portchannel
    case DELETE_PORTCHANNEL_DATA_SUCCESS:
      return {
        ...state,
        deletePortchannel: action.payload,
      };
    case DELETE_PORTCHANNEL_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    //delete portchannel all members
    case DELETE_PORTCHANNEL_ALL_MEMBERS_SUCCESS:
      return {
        ...state,
        deleteAllPortchannelMembers: action.payload,
      };
    case DELETE_PORTCHANNEL_ALL_MEMBERS_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case DELETE_PORTCHANNEL_PARTICULAR_MEMBERS_SUCCESS:
      return {
        ...state,
        deleteParticularPortchannelMembers: action.payload,
      };
    case DELETE_PORTCHANNEL_PARTICULAR_MEMBERS_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    //updating portchannel
    case UPDATE_PORTCHANNEL_DATA_SUCCESS:
      return {
        ...state,
        updateportchannel: action.payload,
      };
    case UPDATE_PORTCHANNEL_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };


    case DELETE_ALL_MEMBERPORTS_SUCCESS:
      return {
        ...state,
        deleteAllMemberPorts: action.payload,
      };

    case DELETE_ALL_MEMBERPORTS_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case DELETE_PARTICULAR_MEMBERPORT_SUCCESS:
      return {
        ...state,
        deleteParticularPort: action.payload,
      };
    case DELETE_PARTICULAR_MEMBERPORT_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    // Map rule stats
    case GET_RULE_STATS_INIT:
      return {
        ...state,
        maprulestatsLoading: true,
        //ruleLoading: true,
      };
    case GET_RULE_STATS_SUCCESS:
      return {
        ...state,
        maprulestats: action.payload,
        maprulestatsLoading: false,
        //ruleLoading: false,
      };
    case GET_RULE_STATS_FAIL:
      return {
        ...state,
        error: action.payload,
        maprulestatsLoading: false,
        //ruleLoading: false,
      };
    // SNMP COMM
    case GET_SNMP_COMM_INIT:
      return {
        ...state,
      };
    case GET_SNMP_COMM_SUCCESS:
      return {
        ...state,
        getsnmpcomm: action.payload,
      };

    case GET_SNMP_COMM_FAIL:
      return {
        ...state,
        error: action.payload,
      };


    case CREATE_SNMP_COMM_INIT:
      return {
        ...state,
        snmpcommunityLoading: true
      };
    case CREATE_SNMP_COMM_SUCCESS:
      return {
        ...state,
        snmpcommunityLoading: false,
        createsnmpcomm: action.payload,
      };

    case CREATE_SNMP_COMM_FAIL:
      return {
        ...state,
        snmpcommunityLoading: false,
        error: action.payload,
      };

    case DELETE_SNMP_COMM_INIT:
      return {
        ...state,
        snmpcommunityLoading: true,
      };

    case DELETE_SNMP_COMM_SUCCESS:
      return {
        ...state,
        snmpcommunityLoading: false,
        deletesnmpcomm: action.payload,
      };

    case DELETE_SNMP_COMM_FAIL:
      return {
        ...state,
        snmpcommunityLoading: false,
        error: action.payload,
      };
    // SNMP TRAP
    case GET_SNMP_TRAP_SUCCESS:
      return {
        ...state,
        getsnmptrap: action.payload,
      };

    case GET_SNMP_TRAP_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case PUT_SNMP_TRAP_INIT:
      return {
        ...state,
        snmptrapLoading: true,
      };

    case PUT_SNMP_TRAP_SUCCESS:
      return {
        ...state,
        snmptrapLoading: false,
        putsnmptrap: action.payload,
      };

    case PUT_SNMP_TRAP_FAIL:
      return {
        ...state,
        snmptrapLoading: false,
        error: action.payload,
      };

    case CREATE_SNMP_TRAP_INIT:
      return {
        ...state,
        snmptrapLoading: true,
      };
    case CREATE_SNMP_TRAP_SUCCESS:
      return {
        ...state,
        snmptrapLoading: false,
        createsnmptrap: action.payload,
      };

    case CREATE_SNMP_TRAP_FAIL:
      return {
        ...state,
        snmptrapLoading: false,
        error: action.payload,
      };
    case DELETE_SNMP_TRAP_INIT:
      return {
        ...state,
        snmptrapLoading: true,
      };

    case DELETE_SNMP_TRAP_SUCCESS:
      return {
        ...state,
        snmptrapLoading: false,
        deletesnmptrap: action.payload,
      };

    case DELETE_SNMP_TRAP_FAIL:
      return {
        ...state,
        snmptrapLoading: false,
        error: action.payload,
      };

    // image verioning and upgrade

    case GET_IMAGEVERSION_SUCCESS:
      return {
        ...state,
        getimageversion: action.payload,
      };

    case GET_IMAGEVERSION_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case SET_IMAGEVERSION_SUCCESS:
      return {
        ...state,
        isLoadingsetimageversion: false,
        setimageversion: action.payload,
      };

    case SET_IMAGEVERSION_FAIL:
      return {
        ...state,
        isLoadingsetimageversion: true,
        error: action.payload,
      };

    case SET_IMAGEUPGRADE_SUCCESS:
      return {
        ...state,
        isLoadingsetimageupgrade: false,
        setimageupgrade: action.payload,
      };

    case SET_IMAGEUPGRADE_FAIL:
      return {
        ...state,
        isLoadingsetimageupgrade: false,
        error: action.payload,
      };
    // ROUTE IP
    case GET_ROUTE_IP_SUCCESS:
      return {
        ...state,
        getrouteip: action.payload,
      };

    case GET_ROUTE_IP_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case PUT_ROUTE_IP_SUCCESS:
      return {
        ...state,
        putrouteip: action.payload,
      };

    case PUT_ROUTE_IP_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case CREATE_ROUTE_IP_SUCCESS:
      return {
        ...state,
        createrouteip: action.payload,
      };

    case CREATE_ROUTE_IP_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case DELETE_ROUTE_IP_SUCCESS:
      return {
        ...state,
        deleterouteip: action.payload,
      };

    case DELETE_ROUTE_IP_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    // MGMT IP
    case GET_MGMT_IP_SUCCESS:
      return {
        ...state,
        getmgmtip: action.payload,
      };

    case GET_MGMT_IP_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case PUT_MGMT_IP_SUCCESS:
      return {
        ...state,
        putmgmtip: action.payload,
      };

    case PUT_MGMT_IP_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case CREATE_MGMT_IP_SUCCESS:
      return {
        ...state,
        createmgmtip: action.payload,
      };

    case CREATE_MGMT_IP_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case DELETE_MGMT_IP_SUCCESS:
      return {
        ...state,
        deletemgmtip: action.payload,
      };

    case DELETE_MGMT_IP_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    //Get Map Data By Posting Device ID
    case GET_MAP_DATA_BY_DEVICEID_INIT:
      return {
        ...state,
        mapListLoading: true,
      };
    case GET_MAP_DATA_BY_DEVICEID_SUCCESS:
      return {
        ...state,
        mapList: action.payload,
        mapListLoading: false,
      };
    case GET_MAP_DATA_BY_DEVICEID_FAIL:
      return {
        ...state,
        error: action.payload,
        mapListLoading: false,
      };
    case GET_OVERVIEW_DATA_INIT:
      return {
        ...state,
        overviewDataLoading: true,
      };
    case GET_OVERVIEW_DATA_SUCCESS:
      return {
        ...state,
        overviewDataLoading: false,
        overviewData: action.payload,
      };
    case GET_OVERVIEW_DATA_FAIL:
      return {
        ...state,
        overviewDataLoading: false,
        error: action.payload,
      }
    default:
      return {
        ...state,
        snmpcommunityLoading: undefined,
        snmptrapLoading: undefined,
        packetprokerLoading: undefined,
        packetprokerLoading: undefined,
        mapLoading: undefined,
        mapListLoading: undefined,
        ruleLoading: undefined,
        maprulestatsLoading: undefined,
        overviewDataLoading: undefined
        // Reset loading state
      };
  }
};

export default PacketProker_reducer;
