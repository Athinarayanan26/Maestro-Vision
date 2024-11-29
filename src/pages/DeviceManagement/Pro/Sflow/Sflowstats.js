import React, { useState, useEffect, forwardRef, useImperativeHandle, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  Input,
  Table,
  PopoverBody,
  Spinner,
  UncontrolledPopover
} from "reactstrap";
import { PRO_GET_SFLOW_STAT_URL, PRO_UPDATE_SFLOW_STAT_URL } from "../../../../helpers/url_helper";
import NoDataFound from "../NoData";
import { toast } from "react-toastify";
import { tableStyles, snmpInformsStyles } from "../CommonStyle";
import { useDeviceManagement } from "../../Context/DeviceManagementContext";

const STATIC_FIELDS = [
  "Package Sequence",
  "Package Sequence Counter",
  "Package Sequence Flow",
  "Sflow Append Queue Failed",
  "Sflow Buffer Create",
  "Sflow Buffer Delete",
  "Sflow Counters Sample Send",
  "Sflow Flow Sample Send"
];

const Sflowstats = forwardRef((props, ref) => {
  const { id: deviceId } = useParams();
  const { arrowNavTab, trafficSubTab } = useDeviceManagement();
  const [selectedInterfaces, setSelectedInterfaces] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sflowStats, setSflowStats] = useState(null);
  const [isClearing, setIsClearing] = useState(false);
  const [interfaceFilter, setInterfaceFilter] = useState('');
  const [isFilterActive, setIsFilterActive] = useState(false);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);

  const fetchStats = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(PRO_GET_SFLOW_STAT_URL, {
        deviceId
      });
      setSflowStats(response);
      return response;
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (arrowNavTab === "traffic" && trafficSubTab === "sflow") {
      // Initial fetch
      fetchStats();

      // Set up interval for fetching every 10 seconds
      const interval = setInterval(() => {
        fetchStats();
      }, 10000);

      // Cleanup interval on component unmount or tab change
      return () => clearInterval(interval);
    }
  }, [arrowNavTab, trafficSubTab, deviceId]);

  const handleInterfaceSelect = (interfaceName) => {
    setSelectedInterfaces(prev => {
      if (prev.includes(interfaceName)) {
        return prev.filter(name => name !== interfaceName);
      }
      return [...prev, interfaceName];
    });
  };

  const handleClearSelectedStats = async () => {
    if (selectedInterfaces.length === 0) {
      toast.warning("Please select interfaces to clear", {
        toastId: "select-warning",
        pauseOnFocusLoss: false
      });
      return false;
    }

    try {
      const payload = {
        deviceId,
        isUpdate: "true"
      };

      // Add all fields for selected interfaces to payload
      selectedInterfaces.forEach(interfaceName => {
        STATIC_FIELDS.forEach(field => {
          payload[`${interfaceName}/${field}`] = 0;
        });
      });

      const response = await axios.post(PRO_UPDATE_SFLOW_STAT_URL, payload);

      if (response?.statusCode === 200) {
        toast.success("Stats cleared successfully", {
          toastId: "clear-success",
          pauseOnFocusLoss: false
        });
        setSelectedInterfaces([]);
        await fetchStats();
        return true;
      } else {
        toast.error(response?.message || "Failed to clear stats", {
          toastId: "clear-error",
          pauseOnFocusLoss: false
        });
        return false;
      }
    } catch (error) {
      console.error("Error clearing stats:", error);
      toast.error("Failed to clear stats", {
        toastId: "clear-error",
        pauseOnFocusLoss: false
      });
      return false;
    }
  };

  useImperativeHandle(ref, () => ({
    handleRefresh: fetchStats,
    handleClearSelectedStats,
    isLoading,
    isClearing
  }));

  const filteredInterfaces = Object.entries(sflowStats?.['Interface Id'] || {})
  .filter(([interfaceName]) =>
    interfaceName.toLowerCase().includes(interfaceFilter.toLowerCase())
  )
  .sort(([a], [b]) => {
    const [, letterA = '', numA = 0] = a.match(/([a-zA-Z]+)(\d+)/) || [];
    const [, letterB = '', numB = 0] = b.match(/([a-zA-Z]+)(\d+)/) || [];
    
    if (letterA !== letterB) {
      return letterA.localeCompare(letterB);
    }
    return parseInt(numA) - parseInt(numB);
  });

  // Add select all handler
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allInterfaces = filteredInterfaces.map(([interfaceName]) => interfaceName);
      setSelectedInterfaces(allInterfaces);
    } else {
      setSelectedInterfaces([]);
    }
  };

  return (
    <Table bordered hover responsive className={snmpInformsStyles.table.alignMiddle}>
      <thead>
        <tr onMouseEnter={() => setIsHeaderHovered(true)}
          onMouseLeave={() => setIsHeaderHovered(false)}>
          <th style={{ ...tableStyles.stickyLeftCellCheckbox }}>
            {(isHeaderHovered || selectedInterfaces.length > 0) && (
              <Input
                type="checkbox"
                onChange={handleSelectAll}
                checked={selectedInterfaces.length === filteredInterfaces.length && filteredInterfaces.length > 0}
                indeterminate={selectedInterfaces.length > 0 && selectedInterfaces.length < filteredInterfaces.length}
              />
            )}
          </th>
          <th style={{ ...tableStyles.stickyLeftCell }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>Interface</span>
              <button
                id="interface-filter-btn"
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '2px',
                  cursor: 'pointer',
                  color: interfaceFilter ? '#0d6efd' : '#666'
                }}
                onClick={() => setIsFilterActive(!isFilterActive)}
              >
                <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
              </button>
              <UncontrolledPopover
                placement="bottom"
                target="interface-filter-btn"
                isOpen={isFilterActive}
                toggle={() => setIsFilterActive(false)}
                trigger="legacy"
              >
                <PopoverBody>
                  <Input
                    type="text"
                    placeholder="Filter interface..."
                    value={interfaceFilter}
                    onChange={(e) => setInterfaceFilter(e.target.value)}
                    autoFocus
                  />
                </PopoverBody>
              </UncontrolledPopover>
            </div>
          </th>
          {STATIC_FIELDS.map((field, index) => (
            <th key={index} style={{ ...tableStyles.headerCell }}>{field}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {isLoading ? (
          <tr>
            <td colSpan={STATIC_FIELDS.length + 2} className="text-center">
              <Spinner color="primary" className="m-2" />
            </td>
          </tr>
        ) : !sflowStats?.['Interface Id'] || Object.keys(sflowStats['Interface Id']).length === 0 ? (
          <tr>
            <td colSpan={STATIC_FIELDS.length + 2}>
              <NoDataFound />
            </td>
          </tr>
        ) : (
          filteredInterfaces.map(([interfaceName, data]) => (
            <tr key={interfaceName}
              onMouseEnter={() => setHoveredRow(interfaceName)}
              onMouseLeave={() => setHoveredRow(null)}>
              <td style={{ ...tableStyles.stickyLeftCellCheckbox }}>
                {(hoveredRow === interfaceName || selectedInterfaces.length > 0) && (
                  <Input
                    type="checkbox"
                    checked={selectedInterfaces.includes(interfaceName)}
                    onChange={() => handleInterfaceSelect(interfaceName)}
                  />
                )}
              </td>
              <td style={{ ...tableStyles.stickyLeftCell }}>{interfaceName}</td>
              {STATIC_FIELDS.map((field, index) => (
                <td key={index}>{data[field] || 0}</td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
});

Sflowstats.displayName = 'Sflowstats';
export default Sflowstats;