import React, { useCallback, memo, useState, useEffect } from "react";
import { Handle, Position, getIncomers, getOutgoers, useNodeId } from "@xyflow/react";
import { Card, Spinner } from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { toast } from 'react-toastify';
import axios from "axios";
import { useDispatch, useSelector } from 'react-redux';
import { DOMAIN, PROTOCOL, PORT_8081 } from "../../../../../../helpers/url_helper";
import { getMapByDeviceIDData } from "../../../../../../store/actions";
import { ReactComponent as Blue } from '../../../../../../assets/images/packetbroker/blue.svg';
import '../../styles/rulePopover.css';

function ExistingFilter({ data, isConnectable }) {
  const mapList = useSelector((state) => state.PacketProker_reducer?.mapList || []);
  const currentMap = mapList.find(map => map.mapId === data.mapData.mapId);
  const { setEditMap, EditMap, deviceId, allNodes, allEdges, isAdmin, setCollapseConfigPane, setConfTab, collapseConfigPane, RuleIdList, setConfigModal, se } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const nodeId = useNodeId();
  const [ExistingFromNode, setExistingFromNode] = useState(currentMap?.from);
  const [ExistingToNode, setExistingToNode] = useState(currentMap?.to);
  const [loading, setLoading] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
  const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
  const incomerNode = incomers.map((incomer) => incomer.data.label).join(',');
  const outgoerNode = outgoers.map((outgoer) => outgoer.data.label).join(',');

  const HandleSelectNode = useCallback((event) => {
    event.stopPropagation();
    setEditMap(data?.mapData);
  }, [data, setEditMap]);

  const handleEditClick = useCallback((event) => {
    event.stopPropagation();
    setEditMap(data?.mapData);
    setConfTab('1');
    setConfigModal(true);
  }, [data, setEditMap, setConfigModal]);

  const handleStats = useCallback((event) => {
    setCollapseConfigPane(!collapseConfigPane)
    setEditMap(data?.mapData);
    setConfTab('4');
    setConfigModal(true);
    event.stopPropagation();
  }, [setConfTab, setCollapseConfigPane]);



  const isSelected = EditMap?.mapId === data?.mapData?.mapId;
  useEffect(() => {
    if (incomerNode !== ExistingFromNode || outgoerNode !== ExistingToNode) {
      handleUpdateFilter();
    }
  }, [ExistingFromNode, ExistingToNode, incomerNode, outgoerNode]);
  const handleUpdateFilter = useCallback(async (event) => {
    if (incomerNode && outgoerNode && isAdmin) {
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
          const errorMessage = JSON.parse(response.message).errval;
          toast.error(`Failed to update map ${data?.mapData?.mapId}: ${errorMessage}`, { autoClose: 3000 });
        }
      } catch (error) {
        setLoading(false);
        toast.error(`Failed to update map ${data?.mapData?.mapId} ${error.message}`, { autoClose: 3000 });
      }
    }
  }, [nodeId, allNodes, allEdges, dispatch, deviceId]);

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

  useEffect(() => {
    if (data?.mapData?.mapId === EditMap?.mapId) {
      setPopoverOpen(true);
    } else {
      setPopoverOpen(false);
    }
  }, [data?.mapData?.mapId, EditMap?.mapId]);


  return (
    <>
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
      />
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={isConnectable}
      />
      <div>
        <div className="col text-center align-items-center justify-content-center tp40" id={`Popover-${nodeId}`}
          onClick={HandleSelectNode}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}>
          {loading && <Spinner color="primary" />}

          <Blue className="filterImagesvg" />
          <strong><span htmlFor="text">{data.label}</span></strong>
          {isAdmin && (
          <nav className="nav deletefilterconfig">
            <ul className="nav__menu">
              <li className="nav__menu-item ">
                <a><i className="ri-more-2-fill optionIcon"></i></a>
                <ul className="nav__submenu">
                  <li className="nav__submenu-item " onClick={handleEditClick}>
                    <a><i className="ri-pencil-fill"></i> Edit</a>
                  </li>
                  <li className="nav__submenu-item " onClick={handleStats}>
                    <a><i className="ri-line-chart-fill"></i> Stats</a>
                  </li>
                  <li className="nav__submenu-item " onClick={handleDeleteFilter}>
                    <a><i className="ri-delete-bin-5-fill"></i> Delete</a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        )}
        </div>



        {showTooltip && (
          <div style={{
            position: 'absolute',
            zIndex: 1080,
            backgroundColor: '#dfdbdb',
            borderRadius: '0.5rem',
            padding: '0.5rem',
            left: '-50%',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            width: 'max-content',
            maxWidth: '400px'  
          }}>
            <div style={{
              position: 'absolute',
              top: '-10px',
              left: '50%',
              marginLeft: '-10px',
              borderWidth: '0 10px 10px',
              borderStyle: 'solid',
              borderColor: 'transparent transparent #d5cece'
            }}></div>
            <div style={{
              maxHeight: '150px',
              overflowY: 'auto'
            }}>
              {Object.entries(data.mapData)
                .filter(([key]) => !['id', 'arangoId', 'deviceId', 'isCLI', 'pushVlan'].includes(key))
                .map(([key, value]) => (
                  <div key={key} style={{
                    marginBottom: '0.5rem',
                    fontSize: '0.9rem',
                    wordBreak: 'break-all' 
                  }}>
                    <strong>{key}:</strong> {JSON.stringify(value)}
                  </div>
                ))
              }
            </div>
          </div>
        )}
      </div>

    </>
  );
}

export default memo(ExistingFilter);