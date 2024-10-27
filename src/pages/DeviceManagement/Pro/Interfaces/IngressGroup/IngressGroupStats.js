import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Card,
  CardBody,
  Table,
  Spinner,
  Input,
  Button,
  FormGroup,
  Label
} from "reactstrap";
import { GET_INGRESS_GROUP_STATS_DATA, CLEAR_INGRESS_GROUP_STATS } from "../../../../../helpers/url_helper";
import { useParams } from "react-router-dom";

const IngressGroupStats = forwardRef(({ onSelectionChange }, ref) => {
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(false);
  const [statsData, setStatsData] = useState({});
  const [selectedInterfaces, setSelectedInterfaces] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    onSelectionChange(selectedInterfaces);
  }, [selectedInterfaces, onSelectionChange]);

  const fetchStats = async () => {
    setLoading(true);
    try {
        setLoading(false);
      const response = await axios.post(GET_INGRESS_GROUP_STATS_DATA, {
        deviceId: deviceId
      });
      
        setStatsData(response.Id);       
    } catch (error) {
      
      setLoading(false);
    }
  };

  const handleSelectAll = (e) => {
    setSelectAll(e.target.checked);
    if (e.target.checked) {
      setSelectedInterfaces(Object.keys(statsData));
    } else {
      setSelectedInterfaces([]);
    }
  };

  const handleSelectInterface = (interfaceId) => {
    const newSelected = selectedInterfaces.includes(interfaceId)
      ? selectedInterfaces.filter(id => id !== interfaceId)
      : [...selectedInterfaces, interfaceId];
    
    setSelectedInterfaces(newSelected);
    setSelectAll(newSelected.length === Object.keys(statsData).length);
  };

  const clearStats = async () => {
    try {
      setClearing(true);
      const response = await axios.post(CLEAR_INGRESS_GROUP_STATS, {
        deviceId: deviceId,
        interfaces: selectedInterfaces
      });
      if (response?.statusCode === 200) {
        toast.success("Stats cleared successfully", {
          toastId: "clear-stats-success",
          pauseOnFocusLoss: false
        });
        fetchStats();
      } else {
        toast.error(response?.message || "Failed to clear stats", {
          toastId: "clear-stats-error",
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to clear stats", {
        toastId: "clear-stats-error",
        pauseOnFocusLoss: false
      });
    } finally {
      setClearing(false);
    }
  };

  useImperativeHandle(ref, () => ({
    clearStats,
    fetchStats
  }));

  if (loading) {
    return (
      <div className="text-center">
        <Spinner color="primary" />
      </div>
    );
  }

  const getColumnHeaders = () => {
    if (!statsData || Object.keys(statsData).length === 0) return [];
    const firstInterface = Object.values(statsData)[0];
    return Object.keys(firstInterface).filter(key => 
      key !== "Deduplication Stat" && 
      key !== "Packet Type Bps" && 
      key !== "Packet Type Octets" && 
      key !== "Packet Type Packets" && 
      key !== "Packet Type Pps"
    );
  };

  return (

        <div className="table-responsive">
          <Table className="table-striped table-bordered mb-0" hover>
            <thead>
              <tr>
                <th style={{width: '50px'}}>
                  <Input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAll}
                  />
                </th>
                <th style={{width: '150px'}}>Interface</th>
                {getColumnHeaders().map((header, index) => (
                  <th key={index} style={{minWidth: '120px'}}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(statsData).sort().map(([interfaceId, stats], rowIndex) => (
                <tr key={interfaceId}>
                  <td>
                    <Input
                      type="checkbox"
                      checked={selectedInterfaces.includes(interfaceId)}
                      onChange={() => handleSelectInterface(interfaceId)}
                    />
                  </td>
                  <td>{interfaceId}</td>
                  {getColumnHeaders().map((header, colIndex) => (
                    <td key={`${rowIndex}-${colIndex}`}>{stats[header] || 0}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Table>
        </div>

  );
});

IngressGroupStats.displayName = 'IngressGroupStats';

export default IngressGroupStats;
