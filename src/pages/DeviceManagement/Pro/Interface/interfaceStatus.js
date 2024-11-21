import React, { forwardRef, useImperativeHandle, useState, useEffect } from "react";
import { Table } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { Spinner } from "reactstrap";
import { useParams } from "react-router-dom";
import { GET_INTERFACE_STATUS, GET_INTERFACE_PHY } from "../../../../helpers/url_helper";
import NoData from "../NoData";

const InterfaceStatus = forwardRef((props, ref) => {
  const [interfaceStatus, setInterfaceStatus] = useState({});
  const [interfacePhyData, setInterfacePhyData] = useState({});
  const [loading, setLoading] = useState(false);
  const deviceId = useParams().id;

  const fetchInterfaceStatus = async () => {
    setLoading(true);
    try {
      const [statusResponse, phyResponse] = await Promise.all([
        axios.post(GET_INTERFACE_STATUS, {
          deviceId: deviceId
        }),
        axios.post(GET_INTERFACE_PHY, {
          deviceId: deviceId
        })
      ]);
      setInterfaceStatus(statusResponse["Interface Id"] || {});
      setInterfacePhyData(phyResponse["Interface Id"] || {});
    } catch (error) {
      console.error("Error fetching interface data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterfaceStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Expose the fetch method to parent
  useImperativeHandle(ref, () => ({
    fetchInterfaceStatus
  }));

  // Custom sorting function for interface names
  const sortInterfaces = (a, b) => {
    // Extract numbers from interface names
    const aMatch = a.match(/\d+/g);
    const bMatch = b.match(/\d+/g);

    if (!aMatch || !bMatch) return a.localeCompare(b);

    // Compare each number group
    const aNumbers = aMatch.map(Number);
    const bNumbers = bMatch.map(Number);

    for (let i = 0; i < Math.min(aNumbers.length, bNumbers.length); i++) {
      if (aNumbers[i] !== bNumbers[i]) {
        return aNumbers[i] - bNumbers[i];
      }
    }

    return a.localeCompare(b);
  };

  return (
    <div className="interface-status-container">
      <div style={{ height: "calc(100vh - 200px)", overflowY: "auto" }}>
        <Table striped bordered hover responsive>
          <thead style={{ position: "sticky", top: 0, backgroundColor: "#fff", zIndex: 1 }}>
            <tr>
              <th style={{ minWidth: "150px", position: "sticky", left: 0, backgroundColor: "#fff", zIndex: 2 }}>
                Interface Name
              </th>
              <th>Admin Status</th>
              <th>Duplex</th>
              <th>Link Status</th>
              <th>MTU</th>
              <th>Service Link Status</th>
              <th>Speed</th>
              <th>Port Type</th>
            </tr>
          </thead>
          {loading ? (
            <tbody>
              <tr>
                <td colSpan="8" className="text-center">
                  <Spinner  />
                </td>
              </tr>
            </tbody>
          ) : Object.keys(interfaceStatus).length === 0 ? (
            <tbody>
              <tr>
                <td colSpan="8" className="text-center">
                  <NoData />
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {Object.entries(interfaceStatus)
                .sort(([a], [b]) => sortInterfaces(a, b))
                .map(([interfaceName, status]) => (
                  <tr key={interfaceName}>
                    <td style={{ position: "sticky", left: 0, backgroundColor: "#fff", zIndex: 1 }}>
                      {interfaceName}
                    </td>
                    <td>{status["Admin Status"]}</td>
                    <td>{status["Duplex"]}</td>
                    <td>{status["Link Status"]}</td>
                    <td>{status["MTU"]}</td>
                    <td>{status["Service Link Status"]}</td>
                    <td>{status["Speed"]}</td>
                    <td>{interfacePhyData[interfaceName]?.["Port Type"] || "-"}</td>
                  </tr>
                ))}
            </tbody>
          )}
        </Table>
      </div>
    </div>
  );
});

InterfaceStatus.displayName = 'InterfaceStatus';

export default InterfaceStatus;
