import React, { useCallback, memo, useState, useEffect } from "react";
import { Handle, Position, getIncomers, getOutgoers, useNodeId } from "@xyflow/react";
import { Card, Spinner } from "reactstrap";

import { useAdvancedPacketBroker } from "../../Context/Context";
import { toast } from 'react-toastify';
import axios from "axios";
import { useDispatch, useSelector } from 'react-redux';
import { DOMAIN, PROTOCOL, PORT_8081 } from "../../../../../../helpers/url_helper";
import { deleteMapData, getMapByDeviceIDData } from "../../../../../../store/actions";
import { ReactComponent as FilterSVG } from '../../../../../../assets/images/packetbroker/filter.svg';
import { ReactComponent as RoutersSVG } from '../../../../../../assets/images/packetbroker/routers.svg';
import { ReactComponent as Connector } from '../../../../../../assets/images/packetbroker/connector.svg';
import { ReactComponent as Green } from '../../../../../../assets/images/packetbroker/green.svg';
import { ReactComponent as Blue } from '../../../../../../assets/images/packetbroker/blue.svg';
import { ReactComponent as Black } from '../../../../../../assets/images/packetbroker/black.svg';
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
} from "reactstrap";

function ExistingFilter({ data, isConnectable }) {
  const mapList = useSelector((state) => state.PacketProker_reducer?.mapList || []);
  const currentMap = mapList.find(map => map.mapId === data.mapData.mapId);
  const { setEditMap, EditMap, deviceId, allNodes, allEdges, isAdmin, setCollapseConfigPane, collapseConfigPane, setCardHeaderTab } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const nodeId = useNodeId();
  //Dropdown Toggle
  const [isProfileDropdown, setIsProfileDropdown] = useState(false);
  const [ExistingFromNode, setExistingFromNode] = useState(currentMap?.from);
  const [ExistingToNode, setExistingToNode] = useState(currentMap?.to);
  const [loading , setLoading] = useState(false);
  const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
  const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
  const incomerNode = incomers.map((incomer) => incomer.data.label).join(',');
  const outgoerNode = outgoers.map((outgoer) => outgoer.data.label).join(',');
  const toggleProfileDropdown = () => {
    setIsProfileDropdown(!isProfileDropdown);
  };
  const handleEditClick = useCallback((event) => {
    setCollapseConfigPane(!collapseConfigPane)
    event.stopPropagation();
    setEditMap(data?.mapData);
  }, [data, setEditMap]);

  const handleStats = useCallback((event) => {
    setCollapseConfigPane(!collapseConfigPane)
    setEditMap(data?.mapData);
    setCardHeaderTab('3');
    event.stopPropagation();
  }, [setCardHeaderTab, setCollapseConfigPane]);
  const isSelected = EditMap?.mapId === data?.mapData?.mapId;
  useEffect(() => {
    if (incomerNode !== ExistingFromNode || outgoerNode !== ExistingToNode) {
        console.log('incomerNode', incomerNode);
        console.log('ExistingFromNode', ExistingFromNode);
        console.log('outgoerNode', outgoerNode);
        console.log('ExistingToNode', ExistingToNode);
      handleUpdateFilter();
    }
  }, [ExistingFromNode, ExistingToNode, incomerNode, outgoerNode]);
  const handleUpdateFilter = useCallback(async (event) => {

    if (incomerNode && outgoerNode) {
      const createMapformData = {
        deviceId: deviceId,
        from: incomerNode,
        to: outgoerNode,
        mapId: data?.mapData?.mapId,
        description: data?.mapData?.description || '',
        isUpdate: true
      };
      const apiUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`;
      try {
        setLoading(true);

        const response = await axios.post(apiUrl, createMapformData);
        if (response.statusCode === 200) {
          setLoading(false);
          toast.success(`Map ${data?.mapData?.mapId} updated successfully`, { autoClose: 3000 });
          dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
        } else {
          setLoading(false);
          toast.error(`Failed to update map ${data?.mapData?.mapId}`, { autoClose: 3000 });
        }
      } catch (error) {
        setLoading(false);
        toast.error(`Failed to update map ${data?.mapData?.mapId}`, { autoClose: 3000 });
      }
    }
  }, [nodeId, allNodes, allEdges, dispatch, deviceId]);

  const handleDeleteMap = async () => {
    try {
      await dispatch(deleteMapData({ mapId: data?.mapData?.mapId, deviceId: deviceId }));

      toast.success("Map deleted successfully");
      setTimeout(() => {
        dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
      }, 1000);

    } catch (error) {
      toast.error("Failed to delete map");
    }
  };
  const handleDeleteFilter = useCallback(async (event) => {
    const requestBody = {
      mapId: data?.mapData?.mapId,
      deviceId: deviceId
    };

    try {
      const response = await axios.delete(
        `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`,
        {
          data: requestBody,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setLoading(true);
      if (response?.statusCode === 200) {
        setLoading(false);
        toast.success(response.message);
        dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
      } else {
        setLoading(false);
        toast.error(response.message);
      }
    } catch (error) {
      setLoading(false);
      toast.error("An error occurred while deleting the map");
    }
  }, [data, deviceId, dispatch]);
  return (
    <>
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        style={{ opacity: 5 }}
      />
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={isConnectable}
        style={{ opacity: 5 }}
      />
      <Card className={`border ${isSelected ? 'border-success' : 'border'} rounded-2 p-4`} >  {/*  onClick={handleEditClick}  */}
        <div className="row ">
          <div className="col d-flex align-items-center justify-content-center">
           { loading && <Spinner color="primary" />}

            <Blue className="filterImagesvg" />
            <strong><span htmlFor="text">map {data.label}</span></strong>
          </div>
        </div>
        {isAdmin && (
          <div>
          <nav className="nav deletefilterconfig">
            <ul className="nav__menu">
              <li
                className="nav__menu-item "
              >
                <a><i class="ri-more-2-fill optionIcon"></i></a>
                <ul className="nav__submenu">
                  <li className="nav__submenu-item " onClick={handleEditClick}>
                    <a><i class="ri-pencil-fill"></i> Edit</a>
                  </li>
                  <li className="nav__submenu-item " onClick={handleStats}>
                    <a><i class="ri-line-chart-fill"></i> Stats</a>
                  </li>
                  <li className="nav__submenu-item " onClick={handleDeleteFilter}>
                    <a><i class="ri-delete-bin-5-fill"></i> Delete</a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
          </div>
        )}
        {isAdmin && (

          <button
            className='editmapconfiguration'
            onClick={handleEditClick} >
            <i
              className="ri-edit-fill"
            />
          </button>
        )}

        <input type="radio" className="form-check-input position-absolute top-0 start-10 translate-middle text-danger" checked={isSelected} onClick={() => setCollapseConfigPane(!collapseConfigPane)} onChange={() => { }} style={{ opacity: 0 }} />
      </Card>
    </>
  );
}

export default memo(ExistingFilter);