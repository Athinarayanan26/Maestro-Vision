import React, { useState, useEffect, useImperativeHandle } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getNetflowStatData } from "../../../../store/AdvancedPacketBroker/action";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Col,
  Table,
  Input,
} from "reactstrap";
import { CLEAR_ALL_NETFLOW_STATS, CLEAR_NETFLOW_STAT } from "../../../../helpers/url_helper";
import { forwardRef } from "react";

const NetflowStats = forwardRef(function NetflowStats({ onSelectionChange }, ref) {
  document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | NetFlow Information";

  const dispatch = useDispatch();
  const { id: deviceId } = useParams();
  const [selectedFields, setSelectedFields] = useState([]);
  const [isClearing, setIsClearing] = useState(false);
  const [hoveredRow, setHoveredRow] = useState(null);

  const netflowStats = useSelector(state => state.AdvancedPP_reducer.pro_getnetflowstat);
  const isLoading = useSelector(state => state.AdvancedPP_reducer.pro_getnetflowstatLoading);

  useEffect(() => {
    dispatch(getNetflowStatData(deviceId));
  }, [dispatch]);

  const handleCheckboxChange = (field) => {
    setSelectedFields(prev => {
      if (prev.includes(field)) {
        return prev.filter(f => f !== field);
      }
      return [...prev, field];
    });
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedFields(Object.keys(netflowStats || {}));
    } else {
      setSelectedFields([]);
    }
  };

  useEffect(() => {
    onSelectionChange(selectedFields.length > 0);
  }, [selectedFields, onSelectionChange]);

  useImperativeHandle(ref, () => ({
    handleClearStats: async () => {
      setIsClearing(true);
      try {
        const isAllSelected = selectedFields.length === Object.keys(netflowStats).length;
        
        let response;
        if (isAllSelected) {
          response = await axios.post(CLEAR_ALL_NETFLOW_STATS, {
            deviceId,
          });
        } else {
          response = await axios.post(CLEAR_NETFLOW_STAT, {
            deviceId,
            isUpdate: true,
            ...selectedFields.reduce((acc, field) => ({
              ...acc,
              [field]: 0
            }), {})
          });
        }

        if (response?.statusCode === 200) {
          toast.success(`Stats cleared successfully for ${isAllSelected ? 'all fields' : selectedFields.join(', ')}`, {
            toastId: "clear-success",
            pauseOnFocusLoss: false
          });
          dispatch(getNetflowStatData(deviceId));
          setSelectedFields([]);
        } else {
          toast.error(`Failed to clear stats for ${isAllSelected ? 'all fields' : selectedFields.join(', ')}: ${response?.message || ''}`, {
            toastId: "clear-error",
            pauseOnFocusLoss: false
          });
        }
      } catch (error) {
        toast.error(`Failed to clear stats for ${selectedFields.join(', ')}`, {
          toastId: "clear-error",
          pauseOnFocusLoss: false
        });
      } finally {
        setIsClearing(false);
      }
    },
    fetchData: () => {
      dispatch(getNetflowStatData(deviceId));
    }
  }));

  if (isLoading || !netflowStats) return <Loader />;

  return (
    <div>
      <Col lg={12}>
        <Table className="align-middle table-nowrap mb-0" hover>
          <thead>
            <tr>
              <th>
                <Input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={selectedFields.length === Object.keys(netflowStats).length}
                  style={{ 
                    visibility: selectedFields.length > 0 ? 'visible' : 'hidden' 
                  }}
                />
              </th>
              <th>Metric</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(netflowStats).map(([key, value], index) => (
              <tr 
                key={index}
                onMouseEnter={() => setHoveredRow(index)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <td>
                  <Input
                    type="checkbox"
                    checked={selectedFields.includes(key)}
                    onChange={() => handleCheckboxChange(key)}
                    style={{ 
                      visibility: (hoveredRow === index || selectedFields.length > 0) ? 'visible' : 'hidden' 
                    }}
                  />
                </td>
                <td>{key}</td>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Col>
    </div>
  );
});

export default NetflowStats;