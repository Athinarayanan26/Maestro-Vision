import React, { forwardRef, useImperativeHandle, useState, useEffect } from "react";
import { Table } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { Spinner } from "reactstrap";
import { useParams } from "react-router-dom";
import { GET_INTERFACE_PHY } from "../../../../helpers/url_helper";
import { tableStyles } from "../CommonStyle";

const InterfacePhy = forwardRef((props, ref) => {
  const [interfacePhyData, setInterfacePhyData] = useState({});
  const [loading, setLoading] = useState(false);
  const deviceId = useParams().id;

  const fetchInterfacePhy = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_INTERFACE_PHY, {
        deviceId: deviceId
      });
      setInterfacePhyData(response["Interface Id"] || {});
    } catch (error) {
      console.error("Error fetching interface PHY data:", error);
      toast.error("Failed to fetch interface PHY data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterfacePhy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Expose the fetch method to parent
  useImperativeHandle(ref, () => ({
    fetchInterfacePhy
  }));

  const getLinkStatusBadgeStyle = (status) => {
    return {
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500',
      display: 'inline-block',
      textTransform: 'capitalize',
      ...(status === 'up' 
        ? { backgroundColor: '#e6fff0', color: '#10b981', border: '1px solid #10b981' }
        : { backgroundColor: '#ffe6e6', color: '#ef4444', border: '1px solid #ef4444' })
    };
  };

  const sortInterfaces = (a, b) => {
    // Extract numbers from interface names
    const numA = parseInt(a.match(/\d+/)?.[0] || 0);
    const numB = parseInt(b.match(/\d+/)?.[0] || 0);
    
    if (numA === numB) {
      // If numbers are same, sort alphabetically
      return a.localeCompare(b);
    }
    // Sort numerically
    return numA - numB;
  };

  return (
    <div className="interface-phy-container">
      {loading && (
        <div className="text-center">
          <Spinner size="sm" />
        </div>
      )}
      <div style={tableStyles.container}>
        <Table striped bordered hover responsive>
          <thead style={tableStyles.stickyHeader}>
            <tr>
              <th style={tableStyles.stickyLeftCell}>Interface Name</th>
              <th>Link Status</th>
              <th>Duplex</th>
              <th>Speed</th>
              <th>MTU</th>
              <th>Port Type</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(interfacePhyData)
              .sort(([a], [b]) => sortInterfaces(a, b))
              .map(([interfaceName, data]) => (
                <tr key={interfaceName}>
                  <td style={tableStyles.stickyLeftCell}>{interfaceName}</td>
                  <td>
                    <span style={getLinkStatusBadgeStyle(data["Port Info"]["Link Status"].toLowerCase())}>
                      {data["Port Info"]["Link Status"]}
                    </span>
                  </td>
                  <td>{data["Port Info"]["Duplex"]}</td>
                  <td>{data["Port Info"]["Speed"]}</td>
                  <td>{data["Port Info"]["MTU"]}</td>
                  <td>{data["Port Type"]}</td>
                </tr>
              ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
});

InterfacePhy.displayName = 'InterfacePhy';

export default InterfacePhy;
