import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Table,
  Spinner,
  Input,
  UncontrolledPopover,
  PopoverBody,
} from "reactstrap";
import {
  GET_INGRESS_GROUP_STATS_DATA,
  CLEAR_INGRESS_GROUP_STATS_LIST,
} from "../../../../../helpers/url_helper";
import { useParams } from "react-router-dom";
import NoDataFound from "../../NoData";

const IngressGroupStats = forwardRef(function IngressGroupStats(
  { onSelectionChange },
  ref
) {
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(false);
  const [statsData, setStatsData] = useState({});
  const [selectedFields, setSelectedFields] = useState([]);
  const [clearing, setClearing] = useState(false);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [hoveredHeader, setHoveredHeader] = useState(false);
  const [interfaceFilter, setInterfaceFilter] = useState("");
  const [isFilterActive, setIsFilterActive] = useState(false);

  useEffect(() => {
    // Initial fetch
    fetchStats(true);

    // Set up polling every 10 seconds
    const interval = setInterval(() => {
      fetchStats(false);
    }, 10000);

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    onSelectionChange(selectedFields);
  }, [selectedFields, onSelectionChange]);

  const fetchStats = async (showLoader) => {
    if (showLoader) setLoading(true);
    try {
      const response = await axios.post(GET_INGRESS_GROUP_STATS_DATA, {
        deviceId: deviceId,
      });
      setStatsData(response.Id);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allFields = [];
      Object.entries(statsData).forEach(([interfaceName, fields]) => {
        Object.keys(fields).forEach((fieldName) => {
          if (
            fieldName !== "Deduplication Stat" &&
            fieldName !== "Packet Type Bps" &&
            fieldName !== "Packet Type Octets" &&
            fieldName !== "Packet Type Packets" &&
            fieldName !== "Packet Type Pps"
          ) {
            allFields.push(`${interfaceName}/${fieldName}`);
          }
        });
      });
      setSelectedFields(allFields);
    } else {
      setSelectedFields([]);
    }
  };

  const clearStats = async () => {
    if (selectedFields.length === 0) return;

    setClearing(true);
    let payload = {
      deviceId: deviceId,
    };

    if ((statsData.length = selectedFields.length)) {
      payload["stringList"] = selectedFields;
    } else {
      payload["isClearAll"] = true;
    }

    try {
      const response = await axios.post(
        CLEAR_INGRESS_GROUP_STATS_LIST,
        payload
      );

      if (response?.statusCode === 200) {
        toast.success("Stats cleared successfully", {
          toastId: "clear-success",
          pauseOnFocusLoss: false,
          autoClose: 3000,
        });
        fetchStats(true);
        setSelectedFields([]);
      } else {
        toast.error(response?.message || "Failed to clear stats", {
          toastId: "clear-error",
          pauseOnFocusLoss: false,
          autoClose: 3000,
        });
      }
    } catch (error) {
      toast.error("Failed to clear stats", {
        toastId: "clear-error",
        pauseOnFocusLoss: false,
        autoClose: 3000,
      });
    } finally {
      setClearing(false);
    }
  };

  useImperativeHandle(ref, () => ({
    clearStats,
    fetchStats,
  }));

  const getColumnHeaders = () => {
    if (!statsData || Object.keys(statsData).length === 0) {
      return [
        "Deduplication Stat",
        "Packet Type Bps",
        "Packet Type Octets",
        "Packet Type Packets",
        "Packet Type Pps",
      ];
    }
    const firstInterface = Object.values(statsData)[0];
    return Object.keys(firstInterface)
      .filter(
        (key) =>
          key !== "Deduplication Stat" &&
          key !== "Packet Type Bps" &&
          key !== "Packet Type Octets" &&
          key !== "Packet Type Packets" &&
          key !== "Packet Type Pps"
      )
      .sort((a, b) => a.localeCompare(b));
  };

  // Sort interfaces naturally (e.g. Interface1, Interface2, Interface10 in correct order)
  const interfaces = Object.keys(statsData).sort((a, b) => {
    const numA = parseInt(a.match(/\d+/)?.[0] || 0);
    const numB = parseInt(b.match(/\d+/)?.[0] || 0);
    return numA - numB;
  });

  const fields = getColumnHeaders();

  const filteredInterfaces = interfaces.filter((interfaceName) =>
    interfaceName.toLowerCase().includes(interfaceFilter.toLowerCase())
  );

  const renderTableContent = () => {
    if (loading) {
      return (
        <tr>
          <td colSpan={fields.length + 2} className="text-center">
            <Spinner color="primary" />
          </td>
        </tr>
      );
    }

    if (!statsData || Object.keys(statsData).length === 0) {
      return (
        <tr>
          <td colSpan={fields.length + 2} className="text-center">
            <NoDataFound />
          </td>
        </tr>
      );
    }

    return filteredInterfaces.map((interfaceName) => (
      <tr
        key={interfaceName}
        onMouseEnter={() => setHoveredRow(interfaceName)}
        onMouseLeave={() => setHoveredRow(null)}
      >
        <td style={{ textAlign: "center" }}>
          {/* {(hoveredRow === interfaceName || selectedFields.length > 0) && ( */}
          <Input
            type="checkbox"
            checked={fields.every((field) =>
              selectedFields.includes(`${interfaceName}/${field}`)
            )}
            onChange={(e) => {
              if (e.target.checked) {
                setSelectedFields((prev) => [
                  ...prev,
                  ...fields.map((field) => `${interfaceName}/${field}`),
                ]);
              } else {
                setSelectedFields((prev) =>
                  prev.filter((field) => !field.startsWith(`${interfaceName}/`))
                );
              }
            }}
          />
          {/* )} */}
        </td>
        <td style={{ textAlign: "center" }}>{interfaceName}</td>
        {fields.map((fieldName) => (
          <td
            key={`${interfaceName}-${fieldName}`}
            style={{ textAlign: "center" }}
          >
            {statsData[interfaceName][fieldName]}
          </td>
        ))}
      </tr>
    ));
  };

  return (
    <div>
      <div className="table-responsive">
        <Table bordered striped hover>
          <thead>
            <tr
              onMouseEnter={() => setHoveredHeader(true)}
              onMouseLeave={() => setHoveredHeader(false)}
            >
              <th style={{ textAlign: "center" }}>
                {/* {(hoveredHeader || selectedFields.length > 0) && ( */}
                <Input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={
                    selectedFields.length === interfaces.length * fields.length
                  }
                />
                {/* )} */}
              </th>
              <th style={{ textAlign: "center" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "4px",
                  }}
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
              {fields.map((fieldName) => (
                <th key={fieldName} style={{ textAlign: "center" }}>
                  {fieldName}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>{renderTableContent()}</tbody>
        </Table>
      </div>
    </div>
  );
});

export default IngressGroupStats;
