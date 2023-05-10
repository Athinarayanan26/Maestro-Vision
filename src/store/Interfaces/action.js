import {
  GET_INTERFACE_DATA_SUCCESS,
  GET_INTERFACE_DATA_FAIL,
  GET_INTERFACE_DATA,
  UPDATE_INTERFACE_CONFIG_DATA,
  UPDATE_INTERFACE_CONFIG_DATA_FAIL,
  UPDATE_INTERFACE_CONFIG_DATA_SUCCESS
} from './actionTypes'

export const getInterfaceDataSuccess = data => ({
  type:GET_INTERFACE_DATA_SUCCESS,
  payload:data,
})
export const getInterfaceDataFail = error => ({
  type:GET_INTERFACE_DATA_FAIL,
  payload:error,
})
export const getInterfaceData = (deviceId) =>({
  type: GET_INTERFACE_DATA,
  payload: deviceId
})


export const updateInterfaceConfigDataSuccess = data => ({
  type:UPDATE_INTERFACE_CONFIG_DATA_SUCCESS,
  payload:data,
})
export const updateInterfaceConfigDataFail = error => ({
  type:UPDATE_INTERFACE_CONFIG_DATA_FAIL,
  payload:error,
})
export const updateInterfaceConfigData = (interfaceConfigData) =>({
  type: UPDATE_INTERFACE_CONFIG_DATA,
  payload: interfaceConfigData
})
