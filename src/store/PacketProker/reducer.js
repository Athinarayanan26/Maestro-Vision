import {
  // Get Map config
  GET_MAP_CONFIG_DATA_SUCCESS,
  GET_MAP_CONFIG_DATA_FAIL,  
  // Set Map config
  SET_MAP_CONFIG_DATA_SUCCESS,
  SET_MAP_CONFIG_DATA_FAIL,
    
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
  //POST
  SET_RULE_DATA_SUCCESS,
  SET_RULE_DATA_FAIL,
  //PUT
  UPDATE_RULE_DATA_SUCCESS,
  UPDATE_RULE_DATA_FAIL,
  //DELETE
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
} from "./actionTypes";

const INIT_STATE = {
  MapDataConfig: [],
  MapData:[],
  RulesData:[],
  PortchannelData:[],
  InterfaceCountData:[],
  DPBSTATData:[],
  MapDataList:[],
  error: {},
};

const PacketProker_reducer = (state = INIT_STATE, action) => {
  console.log("Map data reducer...")
  switch (action.type) {
    // Map configuration
    case GET_MAP_CONFIG_DATA_SUCCESS:
      return {
        ...state,
        MapDataConfig: action.payload,
      };

    case GET_MAP_CONFIG_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    
    case SET_MAP_CONFIG_DATA_SUCCESS:
      return {
        ...state,
        MapDataConfig: action.payload,
      };
  
    case SET_MAP_CONFIG_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };  

    // MAP
    //GET
    case GET_MAP_DATA_SUCCESS:
      return {
        ...state,
        MapData: action.payload,
      };
    case GET_MAP_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };
      
    // //POST
    // case SET_MAP_DATA_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case SET_MAP_DATA_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };
    // //PUT
    // case UPDATE_MAP_DATA_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case UPDATE_MAP_DATA_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };
    // //DELETE
    // case DELETE_MAP_DATA_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case DELETE_MAP_DATA_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };
    
    // // RULES
    // //GET
    // case GET_RULE_DATA_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case GET_RULE_DATA_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };
    // //POST
    // case SET_RULE_DATA_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case SET_RULE_DATA_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };
    // //PUT
    // case UPDATE_RULE_DATA_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case UPDATE_RULE_DATA_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };
    // //DELETE
    // case DELETE_RULE_DATA_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case DELETE_RULE_DATA_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };

    // // PORTCHANNEL
    // //GET
    // case GET_PORTCHANNEL_DATA_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case GET_PORTCHANNEL_DATA_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };
    // //POST
    // case SET_PORTCHANNEL_DATA_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case SET_PORTCHANNEL_DATA_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };
    // //PUT
    // case UPDATE_PORTCHANNEL_DATA_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case UPDATE_PORTCHANNEL_DATA_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };
    // //DELETE
    // case DELETE_PORTCHANNEL_DATA_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case DELETE_PORTCHANNEL_DATA_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };

    // // INTERFACE COUNTER
    // //GET
    // case GET_INTERFACE_COUNT_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case GET_INTERFACE_COUNT_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };

    // // DPBSTAT
    // //GET
    // case GET_DPBSTAT_SUCCESS:
    //   return {
    //     ...state,
    //     MapDataList: action.payload,
    //   };
    // case GET_DPBSTAT_FAIL:
    //   return {
    //     ...state,
    //     error: action.payload,
    //   };


    default:
      return {...state};
  }
};

export default PacketProker_reducer;