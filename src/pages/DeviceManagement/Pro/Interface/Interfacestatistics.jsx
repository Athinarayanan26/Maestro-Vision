import React, {
  forwardRef,
  useImperativeHandle,
  useState,
  useEffect,
  useMemo,
} from "react";
import { Table } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { Spinner, Input, UncontrolledPopover, PopoverBody } from "reactstrap";
import { useParams } from "react-router-dom";
import {
  GET_INTERFACE_STATS,
  CLEAR_ONE_INTERFACE_STATS,
  CLEAR_ALL_INTERFACE_STATS,
} from "../../../../helpers/url_helper";
import NoData from "../NoData";
import { useDeviceManagement } from "../../Context/DeviceManagementContext";
import debounce from "lodash/debounce";

const InterfaceStatistics = forwardRef((props, ref) => {
  const { isAdmin, networkSubTab, arrowNavTab } = useDeviceManagement();
  const [interfaceStats, setInterfaceStats] = useState({});
  const [loading, setLoading] = useState(false);
  const [clearingAll, setClearingAll] = useState(false);
  const [clearingInterface, setClearingInterface] = useState({});
  const deviceId = useParams().id;
  const [interfaceFilter, setInterfaceFilter] = useState("");
  const [isFilterActive, setIsFilterActive] = useState(false);

  const debouncedFilterChange = useMemo(() => {
    return debounce((value) => {
      setInterfaceFilter(value);
    }, 300);
  }, []);

  useEffect(() => {
    return () => debouncedFilterChange.cancel();
  }, [debouncedFilterChange]);

  useEffect(() => {
    fetchInterfaceStats(true);

    if (arrowNavTab === "network" && networkSubTab === "interfaceconfig") {
      const intervalId = setInterval(() => {
        fetchInterfaceStats(false);
      }, 10000);

      return () => clearInterval(intervalId);
    }
  }, [networkSubTab, arrowNavTab]);

  const fetchInterfaceStats = async (showLoader = false) => {
    if (showLoader) setLoading(true);

    try {
      const response = await axios.post(GET_INTERFACE_STATS, {
        deviceId: deviceId,
      });

      const sortedStats = Object.fromEntries(
        Object.entries(response["Interface Id"] || {}).sort((a, b) => {
          const aNum = parseInt(a[0].match(/\d+/)?.[0] || 0);
          const bNum = parseInt(b[0].match(/\d+/)?.[0] || 0);
          return aNum - bNum;
        })
      );

      setInterfaceStats(sortedStats);
    } catch (error) {
      console.error("Error fetching interface stats:", error);
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  const handleClearAll = async () => {
    setClearingAll(true);
    try {
      await axios.post(CLEAR_ALL_INTERFACE_STATS, { deviceId });
      toast.success("All interface statistics cleared successfully");
      fetchInterfaceStats(true);
    } catch (error) {
      toast.error("Failed to clear all interface statistics");
    } finally {
      setClearingAll(false);
    }
  };

  const handleClearInterface = async (interfaceName) => {
    setClearingInterface((prev) => ({ ...prev, [interfaceName]: true }));
    try {
      await axios.post(CLEAR_ONE_INTERFACE_STATS, {
        deviceId,
        intfId: interfaceName,
      });
      toast.success(
        `Interface ${interfaceName} statistics cleared successfully`
      );
      fetchInterfaceStats(true);
    } catch (error) {
      toast.error(`Failed to clear interface ${interfaceName} statistics`);
    } finally {
      setClearingInterface((prev) => ({ ...prev, [interfaceName]: false }));
    }
  };

  useImperativeHandle(ref, () => ({
    fetchInterfaceStats: () => fetchInterfaceStats(true),
    handleClear: () => handleClearAll(),
  }));

  const filteredInterfaces = Object.entries(interfaceStats).filter(([name]) =>
    name.toLowerCase().includes(interfaceFilter.toLowerCase())
  );

  const InterfaceRow = ({ name, stats }) => (
    <tr key={name}>
      <td
        style={{
          position: "sticky",
          left: 0,
          backgroundColor: "#fff",
          zIndex: 1,
        }}
      >
        {name}
      </td>
      <td>{stats["RX BPS"]}</td>
      <td>{stats["RX Error Packets"]}</td>
      <td>{stats["RX Octets"]}</td>
      <td>{stats["RX PPS"]}</td>
      <td>{stats["RX Packets"]}</td>
      <td>{stats["TX BPS"]}</td>
      <td>{stats["TX Error Packets"]}</td>
      <td>{stats["TX PPS"]}</td>
      <td>{stats["TX Octets"]}</td>
      <td>{stats["TX Packets"]}</td>
    </tr>
  );

  return (
    <div className="interface-stats-container">
      <div style={{ height: "calc(100vh - 200px)", overflowY: "auto" }}>
        <Table striped bordered hover responsive>
          <thead
            style={{
              position: "sticky",
              top: 0,
              backgroundColor: "#fff",
              zIndex: 1,
            }}
          >
            <tr>
              <th
                style={{
                  minWidth: "100px",
                  position: "sticky",
                  left: 0,
                  backgroundColor: "#fff",
                  zIndex: 2,
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "4px" }}
                >
                  <span>Interface</span>
                  <button
                    id="interface-filter"
                    style={{
                      background: "none",
                      border: "none",
                      padding: "2px",
                      cursor: "pointer",
                      color: interfaceFilter ? "#0d6efd" : "#666",
                    }}
                    onClick={() => setIsFilterActive(!isFilterActive)}
                    aria-label="Toggle interface filter"
                  >
                    <i
                      className="ri-filter-line"
                      style={{ fontSize: "14px" }}
                    ></i>
                  </button>
                  <UncontrolledPopover
                    placement="right"
                    target="interface-filter"
                    isOpen={isFilterActive}
                    toggle={() => setIsFilterActive(!isFilterActive)}
                    trigger="legacy"
                  >
                    <PopoverBody>
                      <Input
                        type="text"
                        placeholder="Filter interface..."
                        onChange={(e) => debouncedFilterChange(e.target.value)}
                        autoFocus
                      />
                    </PopoverBody>
                  </UncontrolledPopover>
                </div>
              </th>
              <th>RX BPS</th>
              <th>RX Error Packets</th>
              <th>RX Octets</th>
              <th>RX PPS</th>
              <th>RX Packets</th>
              <th>TX BPS</th>
              <th>TX Error Packets</th>
              <th>TX PPS</th>
              <th>TX Octets</th>
              <th>TX Packets</th>
            </tr>
          </thead>
          {loading ? (
            <tbody>
              <tr>
                <td colSpan="12" className="text-center">
                  <Spinner />
                </td>
              </tr>
            </tbody>
          ) : Object.keys(interfaceStats).length === 0 ? (
            <tbody>
              <tr>
                <td colSpan="12" className="text-center">
                  <NoData />
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {filteredInterfaces.map(([name, stats]) => (
                <InterfaceRow key={name} name={name} stats={stats} />
              ))}
            </tbody>
          )}
        </Table>
      </div>
    </div>
  );
});

InterfaceStatistics.displayName = "InterfaceStatistics";

export default InterfaceStatistics;
