import React, { useCallback, memo, useState, useEffect } from "react";
import { Handle, Position, getIncomers, getOutgoers, useNodeId } from "@xyflow/react";
import { Card, Spinner, Button } from "reactstrap";
import SimpleBar from "simplebar-react";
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
import '../../styles/rulePopover.css';

function ExistingFilter({ data, isConnectable }) {
  const mapList = useSelector((state) => state.PacketProker_reducer?.mapList || []);
  const currentMap = mapList.find(map => map.mapId === data.mapData.mapId);
  const { setEditMap, EditMap, deviceId, allNodes, allEdges, isAdmin, setConfTab, ConfTab , RuleIdList,    setRuleIdList, setIndexTab } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const nodeId = useNodeId();
  const [ExistingFromNode, setExistingFromNode] = useState(currentMap?.from);
  const [ExistingToNode, setExistingToNode] = useState(currentMap?.to);
  const [loading, setLoading] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
  const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
  const incomerNode = incomers.map((incomer) => incomer.data.label).join(',');
  const outgoerNode = outgoers.map((outgoer) => outgoer.data.label).join(',');

  const handleEditClick = useCallback((event) => {
    setRuleIdList([]);
    setConfTab('1');
    event.stopPropagation();
    setEditMap(data?.mapData);
  }, [data, setEditMap]);
  const handleEditConfig = useCallback((event) => {
    setConfTab('1');
    setIndexTab('2');
    event.stopPropagation();
    setEditMap(data?.mapData);
  }, [data, setEditMap]);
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

  const handleRuleClick = (ruleId) => {
    console.log(`Rule ${ruleId} clicked`);
    // Add your logic here for handling rule click
  };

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
      <Card className={`border ${isSelected ? 'border-success' : 'border'} rounded-2 p-4`} id={`Popover-${nodeId}`} onClick={handleEditClick}>  {/*  onClick={handleEditClick}  */}
        <div className="row ">
          <div className="col d-flex align-items-center justify-content-center">
            {loading && <Spinner color="primary" />}

            <Blue className="filterImagesvg" />
            <strong><span htmlFor="text">map {data.label}</span></strong>
          </div>
        </div>

        {isAdmin && (
          <button
            className='deletefilterconfiguration'
            onClick={handleDeleteFilter} >
            <i
              className='ri-delete-bin-5-fill'
            />
          </button>
        )}
        {isAdmin && (
          <button
            className="editmapconfiguration"
            onClick={handleEditConfig} >
            <i
              className='ri-pencil-fill'
            />
          </button>
        )}
        <input type="checkbox" className="form-check-input position-absolute top-0 start-10 translate-middle text-danger " checked={isSelected} onChange={() => { }} style={{ opacity: 0 }} />
        <input type="checkbox" className="form-check-input position-absolute bottom-0 start-0 " checked={popoverOpen} onClick={() => setPopoverOpen(!popoverOpen)} onChange={(e) => { if (!e.target.checked) setPopoverOpen(false); }} />
      </Card>
      {popoverOpen && (
        <div className="rulepopover-container">
          <div className="rulepopover">
            <div className="rulePopoverArrow"></div>
            <div className="ruleBoxContainer">
              {RuleIdList.map((rule) => (
                <div key={rule} className="rule-box" onClick={() => handleRuleClick(rule)}>
                  <div>{rule}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default memo(ExistingFilter);