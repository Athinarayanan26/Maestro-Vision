import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Table,
  Spinner, 
  Input,
  Row,
  Col
} from "reactstrap";
import { GET_INGRESS_GROUP_STATS_DATA, CLEAR_INGRESS_GROUP_STATS } from "../../../../../helpers/url_helper";
import { useParams } from "react-router-dom";
import NoDataFound from "../../NoData";

const IngressGroupStats = forwardRef(function IngressGroupStats({ onSelectionChange }, ref){
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(false);
  const [statsData, setStatsData] = useState({});
  const [selectedFields, setSelectedFields] = useState([]);
  const [clearing, setClearing] = useState(false);
  const [hoveredInterface, setHoveredInterface] = useState(null);
  const [hoveredRow, setHoveredRow] = useState(null);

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
        deviceId: deviceId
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
        Object.keys(fields).forEach(fieldName => {
          if (fieldName !== "Deduplication Stat" &&
            fieldName !== "Packet Type Bps" &&
            fieldName !== "Packet Type Octets" &&
            fieldName !== "Packet Type Packets" &&
            fieldName !== "Packet Type Pps") {
            allFields.push(`${interfaceName}/${fieldName}`);
          }
        });
      });
      setSelectedFields(allFields);
    } else {
      setSelectedFields([]);
    }
  };

  const handleCheckboxChange = (interfaceName, fieldName) => {
    const key = `${interfaceName}/${fieldName}`;
    setSelectedFields(prev => {
      if (prev.includes(key)) {
        return prev.filter(f => f !== key);
      }
      return [...prev, key];
    });
  };

  const clearStats = async () => {
    if (selectedFields.length === 0) return;

    setClearing(true);
    try {
      const response = await axios.post(CLEAR_INGRESS_GROUP_STATS, {
        deviceId: deviceId,
        ...selectedFields.reduce((acc, field) => ({
          ...acc,
          [field]: 0
        }), {})
      });

      if (response?.statusCode === 200) {
        toast.success("Stats cleared successfully", {
          toastId: "clear-success",
          pauseOnFocusLoss: false,
          autoClose: 3000
        });
        fetchStats(true);
        setSelectedFields([]);
      } else {
        toast.error(response?.message || "Failed to clear stats", {
          toastId: "clear-error",
          pauseOnFocusLoss: false,
          autoClose: 3000
        });
      }
    } catch (error) {
      toast.error("Failed to clear stats", {
        toastId: "clear-error",
        pauseOnFocusLoss: false,
        autoClose: 3000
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
    return Object.keys(firstInterface)
      .filter(key =>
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

  if (!loading && (!statsData || Object.keys(statsData).length === 0)) {
    return (
      <div className="text-center">
        <NoDataFound/>
      </div>
    );
  }

  return (
    <div>
      <div 
        className="mb-3 select-all-container"
        style={{ 
          padding: '8px',
          borderRadius: '4px',
          display: 'inline-flex',
          alignItems: 'center',
          cursor: 'pointer'
        }}
      >
        <Input
          type="checkbox"
          onChange={handleSelectAll}
          checked={selectedFields.length === interfaces.length * fields.length}
          className="me-2 "
        />
        <label style={{marginTop:'12px'}}>Select All</label>
      </div>

      <Row>
        {interfaces.map((interfaceName, idx) => (
          <Col md={3} key={interfaceName} className="mb-4">
            <div className="table-responsive">
              <Table bordered hover>
                <thead>
                <tr 
                    style={{ textAlign: "center" }}
                    onMouseEnter={() => setHoveredInterface(interfaceName)}
                    onMouseLeave={() => setHoveredInterface(null)}
                  >
                     <th style={{ textAlign: "center", width: "10%" }}>
                      {(hoveredInterface === interfaceName || 
                        fields.some(field => selectedFields.includes(`${interfaceName}/${field}`))) && (
                        <Input
                          type="checkbox"
                          checked={fields.every(field =>
                            selectedFields.includes(`${interfaceName}/${field}`)
                          )}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedFields(prev => [
                                ...prev,
                                ...fields.map(field => `${interfaceName}/${field}`)
                              ]);
                            } else {
                              setSelectedFields(prev =>
                                prev.filter(field => !field.startsWith(`${interfaceName}/`))
                              );
                            }
                          }}
                        />
                      )}
                    </th>
                    <th colSpan={2}>{interfaceName}</th>
                  </tr>
                </thead>
                <tbody>
                {fields.map((fieldName) => {
                    const rowKey = `${interfaceName}-${fieldName}`;
                    const isSelected = selectedFields.includes(`${interfaceName}/${fieldName}`);
                    return (
                      <tr 
                        key={rowKey}
                        onMouseEnter={() => setHoveredRow(rowKey)}
                        onMouseLeave={() => setHoveredRow(null)}
                      >
                        <td style={{ textAlign: "center" }}>
                          {(hoveredRow === rowKey || 
                            isSelected || 
                            hoveredInterface === interfaceName ||
                            fields.some(field => selectedFields.includes(`${interfaceName}/${field}`))) && (
                            <Input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleCheckboxChange(interfaceName, fieldName)}
                            />
                          )}
                        </td>
                        <td style={{ textAlign: "center", width: "40%" }}>{fieldName}</td>
                        <td style={{ textAlign: "center", width: "50%" }}>{statsData[interfaceName][fieldName]}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
});


export default IngressGroupStats;
