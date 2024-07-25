import React, { useCallback, memo } from "react";
import { Handle, Position, getIncomers, getOutgoers, useNodeId } from "@xyflow/react";
import { Card } from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { toast } from 'react-toastify';
import axios from "axios";
import { useDispatch, useSelector } from 'react-redux';
import { DOMAIN, PROTOCOL, PORT_8081 } from "../../../../../../helpers/url_helper";
import { deleteMapData, getMapByDeviceIDData } from "../../../../../../store/actions";
import { ReactComponent as FilterSVG } from '../../../../../../assets/images/packetbroker/filter.svg';
/**
 * ExistingFilter component represents a filter node in the Advanced Packet Broker canvas.
 * It allows editing, updating, and deleting of the filter map.
 *
 * @component
 * @example
 * const data = { mapData: { mapId: 1 }, label: "Filter 1" };
 * const isConnectable = true;
 * return (
 *   <ExistingFilter data={data} isConnectable={isConnectable} />
 * );
 *
 * @param {Object} props - Component props
 * @param {Object} props.data - Data related to the filter node
 * @param {boolean} props.isConnectable - Determines if the node is connectable
 * @returns {JSX.Element} The rendered component
 */
function ExistingFilter({ data, isConnectable }) {
  const { setEditMap, EditMap, deviceId, allNodes, allEdges, isAdmin } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const nodeId = useNodeId();

  const handleEditClick = useCallback((event) => {
    event.stopPropagation();
    setEditMap(data?.mapData);
  }, [data, setEditMap]);
  const isSelected = EditMap?.mapId === data?.mapData?.mapId;

  const handleUpdateFilter = useCallback(async (event) => {
    event.stopPropagation();
    const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
    const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
    const incomerNode = incomers?.map((incomer) => incomer?.data?.label).join(',');
    const outgoerNode = outgoers?.map((outgoer) => outgoer?.data?.label).join(',');

    if (incomerNode && outgoerNode) {
      const createMapformData = {
        deviceId: deviceId,
        from: incomerNode,
        to: outgoerNode,
        mapId: data?.mapData?.mapId,
        description: `Map edited from Advanced Packet Broker`,
        isUpdate: true
      };

      const apiUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`;
      try {
        const response = await axios.post(apiUrl, createMapformData);
        if (response.statusCode === 200) {
          toast.success(response.message);
          dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
        } else {
          toast.error(response.message);
        }
      } catch (error) {
        toast.error(error.message);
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

      if (response?.statusCode === 200) {
        toast.success(response.message);
        dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
      } else {
        toast.error(response.message);
      }
    } catch (error) {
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
      <Card className={`border ${isSelected ? 'border-success' : 'border'} rounded-2 p-4`} onClick={handleEditClick} >
        <div className="row ">
          <div className="col d-flex align-items-center justify-content-center">
            <FilterSVG style={{ height: "72px", width: "90px", padding: "0", marginBottom: "-15", marginTop: "-15px" }} />

            <strong><span htmlFor="text">map {data.label}</span></strong>
          </div>
        </div>
        {isAdmin && (
          <button
            style={{ fontSize: '1.2em', cursor: 'pointer', position: 'absolute', background: 'red', color: 'white', top: '-20px', right: '-20px', zIndex: '9999', borderRadius: '50%', border: 'none' }}
            onClick={handleDeleteFilter}><i
              className="ri-delete-bin-6-line"
            />
          </button>
        )}
        {isAdmin && (
          
          <button
          style={{ fontSize: '1.2em', cursor: 'pointer', position: 'absolute', background: 'white', color: 'blue', top: '-20px', left: '-20px', zIndex: '9999', borderRadius: '50%', border: 'none' }}
          onClick={handleUpdateFilter}
            className="ri-edit-2-fill"
          />
        )}
        <input type="radio" className="form-check-input position-absolute top-0 start-10 translate-middle text-danger" checked={isSelected} onChange={() => { }} style={{ opacity: 0 }} />
      </Card>
    </>
  );
}

export default memo(ExistingFilter);