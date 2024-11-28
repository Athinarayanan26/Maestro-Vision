import React, { useState, useEffect, useImperativeHandle, forwardRef } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Col,
  Table,
  Input,
  UncontrolledPopover,
  PopoverBody,
  Spinner
} from "reactstrap";
import { CLEAR_ALL_NETFLOW_STATS, CLEAR_NETFLOW_STAT, PRO_GET_NETFLOW_STAT_URL } from "../../../../helpers/url_helper";
import NoDataFound from "../NoData";
import { useDeviceManagement } from "../../Context/DeviceManagementContext";

const STATS_FIELDS = [
  "Netflow Send Template Pkts",
  "Netflow Send Data Pkts", 
  "Netflow Data Delete Timer",
  "Package Sequence",
  "Reserved",
  "Collected Pkt Cnt",
  "Netflow Data Submit Timer Fail",
  "Collected Bytes Cnt",
  "Netflow Session Create",
  "Netflow Session Delete",
  "Netflow Data Submit Timer"
];

const NetflowStats = forwardRef(function NetflowStats({ onSelectionChange, isReloading }, ref) {
  document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "MV-NMS" : "MV-NMS" + " | NetFlow Information";
  const { isAdmin, arrowNavTab, trafficSubTab } = useDeviceManagement();
  const { id: deviceId } = useParams();
  const [selectedFields, setSelectedFields] = useState([]);
  const [isClearing, setIsClearing] = useState(false);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [activeFilter, setActiveFilter] = useState(false);
  const [metricFilter, setMetricFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [netflowStats, setNetflowStats] = useState({});

  const fetchNetflowStats = async () => {
    try {
      setLoading(true);
      const response = await axios.post(PRO_GET_NETFLOW_STAT_URL, {
        deviceId: deviceId
      });
  
      setNetflowStats(response);
    } catch (error) {
      console.error("Error fetching netflow stats:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    if (arrowNavTab === "traffic" && trafficSubTab === "netflow") {
      fetchNetflowStats();

      // Set up interval for fetching every 10 seconds
      const interval = setInterval(() => {
        fetchNetflowStats();
      }, 10000);

      // Cleanup interval on component unmount or tab change
      return () => clearInterval(interval);
    }
  }, [arrowNavTab, trafficSubTab, deviceId]);

  useEffect(() => {
    onSelectionChange(selectedFields.length > 0);
  }, [selectedFields, onSelectionChange]);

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
      setSelectedFields(STATS_FIELDS);
    } else {
      setSelectedFields([]);
    }
  };

  const renderFilterPopover = () => (
    <PopoverBody>
      <Input
        type="text"
        placeholder="Filter metrics..."
        value={metricFilter}
        onChange={(e) => setMetricFilter(e.target.value)}
        autoFocus
      />
    </PopoverBody>
  );

  const getFilteredData = () => {
    return STATS_FIELDS.filter(field =>
      field.toLowerCase().includes(metricFilter.toLowerCase())
    )
    .sort((a, b) => a.localeCompare(b))  // Add this line to sort alphabetically
    .map(field => [field, netflowStats?.[field] || 0]);
  };

  useImperativeHandle(ref, () => ({
    handleClearStats: async () => {
      setIsClearing(true);
      try {
        const isAllSelected = selectedFields.length === STATS_FIELDS.length;
        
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
          fetchNetflowStats();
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
      fetchNetflowStats();
    }
  }));

  return (
    <div>
      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        <Table bordered striped hover>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 1 }}>
            <tr
              onMouseEnter={() => setIsHeaderHovered(true)}
              onMouseLeave={() => setIsHeaderHovered(false)}
            >
              <th style={{ width: '50px' }} className="text-center">
                <Input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={selectedFields.length === STATS_FIELDS.length}
                  style={{ 
                    opacity: isHeaderHovered || selectedFields.length > 0 ? 1 : 0,
                    transition: 'opacity 0.2s ease'
                  }}
                />
              </th>
              <th>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  gap: '4px'
                }}>
                  <span>Metric</span>
                  <button
                    id="filter-metric"
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: '2px',
                      cursor: 'pointer',
                      color: metricFilter ? '#0d6efd' : '#666'
                    }}
                    onClick={() => setActiveFilter(!activeFilter)}
                  >
                    <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
                  </button>
                  <UncontrolledPopover
                    placement="right"
                    target="filter-metric"
                    isOpen={activeFilter}
                    toggle={() => setActiveFilter(!activeFilter)}
                    trigger="legacy"
                  >
                    {renderFilterPopover()}
                  </UncontrolledPopover>
                </div>
              </th>
              <th style={{ textAlign: 'center' }}>Value</th>
            </tr>
          </thead>
          <tbody>
            {getFilteredData().map(([key, value], index) => (
              <tr 
                key={index}
                onMouseEnter={() => setHoveredRow(index)}
                onMouseLeave={() => setHoveredRow(null)}
                style={{
                  backgroundColor: hoveredRow === index ? 'rgba(0, 0, 0, 0.02)' : 'transparent',
                  transition: 'background-color 0.2s ease'
                }}
              >
                <td className="text-center">
                  <Input
                    type="checkbox"
                    checked={selectedFields.includes(key)}
                    onChange={() => handleCheckboxChange(key)}
                    style={{ 
                      opacity: (hoveredRow === index || selectedFields.length > 0) ? 1 : 0,
                      transition: 'opacity 0.2s ease'
                    }}
                  />
                </td>
                <td>{key}</td>
                <td style={{ textAlign: 'center' }}>
                  {loading ? (
                    <Spinner 
                      size="sm" 
                      style={{ 
                        width: '20px', 
                        height: '20px' 
                      }}
                    />
                  ) : (
                    value
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
});

export default NetflowStats;