import {
  // Add Maps
  ADD_MAP_SUCCESS,
  ADD_MAP_DATA,
  ADD_MAP_ERROR


} from "./actionType";
/* ============== Map actions ================ */

// Add Maps

export const addMapSuccess = (actionType, data) => ({
  type: ADD_MAP_SUCCESS,
  payload: { actionType, data },
});
export const addMapError = (actionType, error) => ({
  type: ADD_MAP_ERROR,
  payload: { actionType, error },
});
export const getAddedMaps = mapsData => ({
  type: ADD_MAP_DATA,
  payload: mapsData
});