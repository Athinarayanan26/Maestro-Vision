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
  GET_MAP_DATA_SUCCESS,
  GET_MAP_DATA_FAIL,
  //POST
  SET_MAP_DATA_SUCCESS,
  SET_MAP_DATA_FAIL,
  //PUT
  UPDATE_MAP_DATA_SUCCESS,
  UPDATE_MAP_DATA_FAIL,
  //DELETE
  DELETE_MAP_DATA_SUCCESS,
  DELETE_MAP_DATA_FAIL,

  // RULES
  //GET
  GET_RULE_DATA_SUCCESS,
  GET_RULE_DATA_FAIL,
  GET_ONE_RULE_DATA_SUCCESS,
  GET_ONE_RULE_DATA_FAIL,
  //POST
  SET_RULE_DATA,
  SET_RULE_DATA_SUCCESS,
  SET_RULE_DATA_FAIL,
  //PUT
  UPDATE_RULE_DATA_SUCCESS,
  UPDATE_RULE_DATA_FAIL,
  //DELETE
  DELETE_RULE_DATA,
  DELETE_RULE_DATA_SUCCESS,
  DELETE_RULE_DATA_FAIL,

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
  GET_MAP_DATABY_DEVICEID,

  DELETE_ALL_MEMBERPORTS_FAIL,
  DELETE_ALL_MEMBERPORTS_SUCCESS,

  //delete particular port 
  DELETE_PARTICULAR_MEMBERPORT_FAIL,
  DELETE_PARTICULAR_MEMBERPORT_SUCCESS,

  // RULE STATS
  GET_RULE_STATS,
  GET_RULE_STATS_SUCCESS,
  GET_RULE_STATS_FAIL,

  //SNMP COMM
  GET_SNMP_COMM_SUCCESS,
  GET_SNMP_COMM_FAIL,
  CREATE_SNMP_COMM_SUCCESS,
  CREATE_SNMP_COMM_FAIL,
  DELETE_SNMP_COMM_SUCCESS,
  DELETE_SNMP_COMM_FAIL,
  //SNMP TRAP
  GET_SNMP_TRAP_SUCCESS,
  GET_SNMP_TRAP_FAIL,
  PUT_SNMP_TRAP_SUCCESS,
  PUT_SNMP_TRAP_FAIL,
  CREATE_SNMP_TRAP_SUCCESS,
  CREATE_SNMP_TRAP_FAIL,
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
  //Get Map Data By Posting Device ID
  GET_MAP_DATA_BY_DEVICEID_SUCCESS,
  GET_MAP_DATA_BY_DEVICEID_FAIL,
  //DND overview data
  GET_OVERVIEW_DATA,
  GET_OVERVIEW_DATA_SUCCESS,
  GET_OVERVIEW_DATA_FAIL,
} from "./actionTypes";

const INIT_STATE = {
  mapDataList: [],
  addMapData: [],
  mapCreationResponse: {},
  getRule_red: [],
  getOneRule_red: [],
  setRule_red: [],
  setRule_redLoading: false,
  setRule_redSuccess: false,
  delRule_red: [],
  delRule_redLoading: false,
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
  maprulestatsLoading: false,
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
  mapListLoading: false,
  overviewData: [],
  overviewDataLoading: false,
};

const PacketProker_reducer = (state = INIT_STATE, action) => {
  switch (action.type) {
    case GET_MAP_DATA_SUCCESS:
      return {
        ...state,
        mapDataList: action.payload,
      };

    case GET_MAP_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    // Set map

    case SET_MAP_DATA_SUCCESS:
      return {
        ...state,
        mapCreationResponse: action.payload,
      };

    case SET_MAP_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    // Get Rule
    case GET_RULE_DATA_SUCCESS:
      return {
        ...state,
        getRule_red: action.payload,
      };

    case GET_RULE_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    // Get One Rule

    case GET_ONE_RULE_DATA_SUCCESS:
      return {
        ...state,
        getOneRule_red: action.payload,
      };

    case GET_ONE_RULE_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    // Set Rule
    case SET_RULE_DATA:
      return {
        ...state,
        setRule_redLoading: true,
        setRule_redSuccess: false,
      };  
    case SET_RULE_DATA_SUCCESS:
      return {
        ...state,
        setRule_red: action.payload,
        setRule_redSuccess: true,
        setRule_redLoading: false,
      };

    case SET_RULE_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
        setRule_redLoading: false,
        setRule_redSuccess: false,
      };
    case DELETE_RULE_DATA:
      return {
        ...state,
        delRule_red: action.payload,
        delRule_redLoading: true,
        delRule_redSuccess: false,
      };
    case DELETE_RULE_DATA_SUCCESS:
      return {
        ...state,
        delRule_red: action.payload,
        delRule_redLoading: false,
        delRule_redSuccess: true,
      };

    case DELETE_RULE_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
        delRule_redLoading: false,
        delRule_redSuccess: false,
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
    case GET_RULE_STATS:
      return {
        ...state,
        maprulestatsLoading: true,
      };
    case GET_RULE_STATS_SUCCESS:
      return {
        ...state,
        maprulestats: action.payload,
        maprulestatsLoading: false,
      };
    case GET_RULE_STATS_FAIL:
      return {
        ...state,
        error: action.payload,
        maprulestatsLoading: false,
      };
    // SNMP COMM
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
    case CREATE_SNMP_COMM_SUCCESS:
      return {
        ...state,
        createsnmpcommloading: true,
        createsnmpcomm: action.payload,
      };

    case CREATE_SNMP_COMM_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case DELETE_SNMP_COMM_SUCCESS:
      return {
        ...state,
        deletesnmpcomm: action.payload,
      };

    case DELETE_SNMP_COMM_FAIL:
      return {
        ...state,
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
    case PUT_SNMP_TRAP_SUCCESS:
      return {
        ...state,
        putsnmptrap: action.payload,
      };

    case PUT_SNMP_TRAP_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case CREATE_SNMP_TRAP_SUCCESS:
      return {
        ...state,
        createsnmptrap: action.payload,
      };

    case CREATE_SNMP_TRAP_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case DELETE_SNMP_TRAP_SUCCESS:
      return {
        ...state,
        deletesnmptrap: action.payload,
      };

    case DELETE_SNMP_TRAP_FAIL:
      return {
        ...state,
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
    case GET_MAP_DATABY_DEVICEID:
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
    case GET_OVERVIEW_DATA:
      return {
        ...state,
        overviewDataLoading: true,
      };
    case GET_OVERVIEW_DATA_SUCCESS:
      return {
        ...state,
        overviewData: action.payload,
        overviewDataLoading: false,
      };
    case GET_OVERVIEW_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
        overviewDataLoading: false,
      }
    default:
      return state;
  }
};

export default PacketProker_reducer;
