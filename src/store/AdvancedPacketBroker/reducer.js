import {
  // Get Device list
  PRO_GET_DEVICE_LIST_SUCCESS,
  PRO_GET_DEVICE_LIST_FAIL,
  // Get System Info
  PRO_GET_SYSTEM_INFO_SUCCESS,
  PRO_GET_SYSTEM_INFO_FAIL,
  // Get SFOW CONFIG
  PRO_GET_SFLOW_CONFIG_SUCCESS,
  PRO_GET_SFLOW_CONFIG_FAIL,
  // Get SFOW STAT
  PRO_GET_SFLOW_STAT_SUCCESS,
  PRO_GET_SFLOW_STAT_FAIL,
  // Get NETFLOW CONFIG
  PRO_GET_NETFLOW_CONFIG_SUCCESS,
  PRO_GET_NETFLOW_CONFIG_FAIL,
  // Get NETFOW STAT
  PRO_GET_NETFLOW_STAT_SUCCESS,
  PRO_GET_NETFLOW_STAT_FAIL,
  
  // Get INTERFACE CONFIG
  PRO_GET_INTERFACE_CONFIG_SUCCESS,
  PRO_GET_INTERFACE_CONFIG_FAIL,  
  // Set INTERFACE CONFIG
  PRO_SET_INTERFACE_CONFIG_SUCCESS,
  PRO_SET_INTERFACE_CONFIG_FAIL,
  // Get INTERFACE STAT
  PRO_GET_INTERFACE_STAT_SUCCESS,
  PRO_GET_INTERFACE_STAT_FAIL,
  // Get INTERFACE STATUS
  PRO_GET_INTERFACE_STATUS_SUCCESS,
  PRO_GET_INTERFACE_STATUS_FAIL,

  // Get INTERFACE PHY
  PRO_GET_INTERFACE_PHY_DATA,
  PRO_GET_INTERFACE_PHY_SUCCESS,
  PRO_GET_INTERFACE_PHY_FAIL,

  // Get FLOWREGEX CONFIG
  PRO_GET_FLOWREGEX_CONFIG_SUCCESS,
  PRO_GET_FLOWREGEX_CONFIG_FAIL,
    
  // Get FLOWREGEX CONFIG
  PRO_GET_FLOWREGEX_STAT_SUCCESS,
  PRO_GET_FLOWREGEX_STAT_FAIL,

  // Get ACL config
  PRO_GET_ACL_CONFIG_SUCCESS,
  PRO_GET_ACL_CONFIG_FAIL,

  } from "./actionTypes";
  
  const INIT_STATE = {
    pro_getdevicelist: [],
    pro_getsysteminfo: [],
    pro_getsflowconfig: [],
    pro_getsflowstat: [],
    pro_getnetflowconfig: [],
    pro_getnetflowstat: [],
    pro_getinterfaceconfig: [],
    pro_setinterfaceconfig: [],
    pro_getinterfacestat: [],
    pro_getinterfacestatus: [],    
    pro_getflowregexconfig: [], 
    pro_getflowregexstat: [],
    pro_getinterfacephy: [],
    pro_getinterfacephyLoading: false,
    pro_getacldata: [],
    error:{}
  };
  
  const AdvancedPP_reducer = (state = INIT_STATE, action) => {
    switch (action.type) {
      
      // Device list
      case PRO_GET_DEVICE_LIST_SUCCESS:
        return {
          ...state,
          pro_getdevicelist: action.payload,
        };
  
      case PRO_GET_DEVICE_LIST_FAIL:
        return {
          ...state,
          error: action.payload,
        };
      // System info
      case PRO_GET_SYSTEM_INFO_SUCCESS:
        return {
          ...state,
          pro_getsysteminfo: action.payload,
        };
  
      case PRO_GET_SYSTEM_INFO_FAIL:
        return {
          ...state,
          error: action.payload,
        };
      
        // sflow config
        case PRO_GET_SFLOW_CONFIG_SUCCESS:
          return {
            ...state,
            pro_getsflowconfig: action.payload,
          };
    
        case PRO_GET_SFLOW_CONFIG_FAIL:
          return {
            ...state,
            error: action.payload,
          };  
      
          // sflow stat
          case PRO_GET_SFLOW_STAT_SUCCESS:
            return {
              ...state,
              pro_getsflowstat: action.payload,
            };
      
          case PRO_GET_SFLOW_STAT_FAIL:
            return {
              ...state,
              error: action.payload,
            };  
          // netflow config
          case PRO_GET_NETFLOW_CONFIG_SUCCESS:
            return {
              ...state,
              pro_getnetflowconfig: action.payload,
            };
      
          case PRO_GET_NETFLOW_CONFIG_FAIL:
            return {
              ...state,
              error: action.payload,
            };  
        
            // netflow stat
            case PRO_GET_NETFLOW_STAT_SUCCESS:
              return {
                ...state,
                pro_getnetflowstat: action.payload,
              };
        
            case PRO_GET_NETFLOW_STAT_FAIL:
              return {
                ...state,
                error: action.payload,
              };  
            // interface config
            case PRO_GET_INTERFACE_CONFIG_SUCCESS:
              return {
                ...state,
                pro_getinterfaceconfig: action.payload,
              };
        
            case PRO_GET_INTERFACE_CONFIG_FAIL:
              return {
                ...state,
                error: action.payload,
              };  

            // set interface config
            case PRO_SET_INTERFACE_CONFIG_SUCCESS:
              return {
                ...state,
                pro_setinterfaceconfig: action.payload,
              };
        
            case PRO_SET_INTERFACE_CONFIG_FAIL:
              return {
                ...state,
                error: action.payload,
              };            
              // interface stat
              case PRO_GET_INTERFACE_STAT_SUCCESS:
                return {
                  ...state,
                  pro_getinterfacestat: action.payload,
                };
          
              case PRO_GET_INTERFACE_STAT_FAIL:
                return {
                  ...state,
                  error: action.payload,
                };   
          
              // interface status
              case PRO_GET_INTERFACE_STATUS_SUCCESS:
                return {
                  ...state,
                  pro_getinterfacestatus: action.payload,
                };
            
              case PRO_GET_INTERFACE_STATUS_FAIL:
                return {
                  ...state,
                  error: action.payload,
                };  
                
              // interface phy
              case PRO_GET_INTERFACE_PHY_DATA:
                return {
                  ...state,
                  pro_getinterfacephyLoading: true,
                };
              case PRO_GET_INTERFACE_PHY_SUCCESS:
                return {
                  ...state,
                  pro_getinterfacephy: action.payload,
                  pro_getinterfacephyLoading: false,
                };
            
              case PRO_GET_INTERFACE_PHY_FAIL:
                return {
                  ...state,
                  error: action.payload,
                  pro_getinterfacephyLoading: false,
                };  
                
              // flowregex config
              case PRO_GET_FLOWREGEX_CONFIG_SUCCESS:
              return {
                ...state,
                pro_getflowregexconfig: action.payload,
              };
        
            case PRO_GET_FLOWREGEX_CONFIG_FAIL:
              return {
                ...state,
                error: action.payload,
              };   
                
              // flowregex stat
              case PRO_GET_FLOWREGEX_STAT_SUCCESS:
                return {
                  ...state,
                  pro_getflowregexstat: action.payload,
                };
          
              case PRO_GET_FLOWREGEX_STAT_FAIL:
                return {
                  ...state,
                  error: action.payload,
                };      
              case PRO_GET_ACL_CONFIG_SUCCESS:
                return {
                  ...state,
                  pro_getacldata: action.payload,
                };
              case PRO_GET_ACL_CONFIG_FAIL:
                return {
                  ...state,
                  error: action.payload,
                };   
      default:
        return state;
    }
  };
  
  export default AdvancedPP_reducer;
  