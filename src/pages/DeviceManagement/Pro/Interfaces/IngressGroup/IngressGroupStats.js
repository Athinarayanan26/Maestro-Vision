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
import { useParams } from "react-router-dom";
import {
  GET_INGRESS_GROUP_STATS_DATA,
  CLEAR_INGRESS_GROUP_STATS_LIST,
} from "../../../../../helpers/url_helper";
import NoDataFound from "../../NoData";

const EXCLUDED_FIELDS = [
  "Deduplication Stat",
  "Packet Type Bps",
  "Packet Type Octets",
  "Packet Type Packets",
  "Packet Type Pps",
];

const IngressGroupStats = forwardRef(function IngressGroupStats(
  { onSelectionChange },
  ref
) {
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(false);
  const [statsData, setStatsData] = useState({});
  const [selectedFields, setSelectedFields] = useState([]);
  const [interfaceFilter, setInterfaceFilter] = useState("");
  const [isFilterActive, setIsFilterActive] = useState(false);

  useEffect(() => {
    fetchStats(true);
    const interval = setInterval(() => fetchStats(false), 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    onSelectionChange(selectedFields);
  }, [selectedFields]);

  const fetchStats = async (showLoader) => {
    if (showLoader) setLoading(true);
    try {
      const response = await axios.post(GET_INGRESS_GROUP_STATS_DATA, {
        deviceId,
      });
      setStatsData(response.Id || {});
    } catch (err) {
      console.error("Error fetching stats", err);
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedFields(filteredInterfaces);
    } else {
      setSelectedFields([]);
    }
  };

  const clearStats = async () => {
    if (selectedFields.length === 0) return;

    const payload = {
      deviceId,
      ...(selectedFields.length === getTotalSelectableFields()
        ? { isClearAll: true }
        : { stringList: selectedFields }),
    };

    try {
      const response = await axios.post(
        CLEAR_INGRESS_GROUP_STATS_LIST,
        payload
      );
      if (response?.statusCode === 200) {
        toast.success("Stats cleared successfully", {
          toastId: "clear-success",
        });
        fetchStats(true);
        setSelectedFields([]);
      } else {
        toast.error(response?.message || "Failed to clear stats", {
          toastId: "clear-error",
        });
      }
    } catch {
      toast.error("Failed to clear stats", { toastId: "clear-error" });
    }
  };

  useImperativeHandle(ref, () => ({ clearStats, fetchStats }));

  const getColumnHeaders = () => {
    const interfaces = Object.values(statsData);
    if (interfaces.length === 0) return [];
    return Object.keys(interfaces[0]).filter(
      (key) => !EXCLUDED_FIELDS.includes(key)
    );
  };

  const getTotalSelectableFields = () => {
    return filteredInterfaces.length;
  };

  const interfaces = Object.keys(statsData).sort((a, b) => {
    const numA = parseInt(a.match(/\d+/)?.[0] || 0);
    const numB = parseInt(b.match(/\d+/)?.[0] || 0);
    return numA - numB;
  });

  const fields = getColumnHeaders();

  const filteredInterfaces = interfaces.filter((name) =>
    name.toLowerCase().includes(interfaceFilter.toLowerCase())
  );

  const isRowSelected = (interfaceName) =>
    selectedFields.includes(interfaceName);

  const handleInterfaceCheckboxChange = (interfaceName, e) => {
    if (e.target.checked) {
      setSelectedFields((prev) => [...new Set([...prev, interfaceName])]);
    } else {
      setSelectedFields((prev) =>
        prev.filter((name) => name !== interfaceName)
      );
    }
  };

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
      <tr key={interfaceName}>
        <td className="text-center">
          <Input
            type="checkbox"
            checked={isRowSelected(interfaceName)}
            onChange={(e) => {
              handleInterfaceCheckboxChange(interfaceName, e);
            }}
          />
        </td>
        <td className="text-center">{interfaceName}</td>
        {fields.map((fieldName) => (
          <td key={`${interfaceName}_${fieldName}`} className="text-center">
            {statsData[interfaceName][fieldName]}
          </td>
        ))}
      </tr>
    ));
  };

  return (
    <div className="table-responsive">
      <Table bordered striped hover>
        <thead>
          <tr>
            <th className="text-center">
              <Input
                type="checkbox"
                onChange={handleSelectAll}
                checked={selectedFields.length === filteredInterfaces.length}
              />
            </th>
            <th className="text-center">
              <div className="d-flex align-items-center justify-content-center gap-1">
                <span>Interface</span>
                <button
                  id="interface-filter"
                  style={{
                    background: "none",
                    border: "none",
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
              <th key={fieldName} className="text-center">
                {fieldName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{renderTableContent()}</tbody>
      </Table>
    </div>
  );
});

IngressGroupStats.displayName = "IngressGroupStats";

export default IngressGroupStats;
