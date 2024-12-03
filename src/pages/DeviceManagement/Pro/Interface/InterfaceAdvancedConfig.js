import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import axios from "axios";
import { Table, Card, CardBody, Spinner, Input, Button, UncontrolledTooltip } from "reactstrap";
import { toast } from "react-toastify";
import { GET_INTERFACE_INTFCONFIG, UPDATE_INTF_CONFIG } from "../../../../helpers/url_helper";
import { useParams } from "react-router-dom";
import { tableStyles, buttonStyles, iconStyles, layoutStyles } from "../CommonStyle";
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

const InterfaceAdvancedConfig = forwardRef((props, ref) => {
  const { isAdmin } = useDeviceManagement();
  const { id: deviceId } = useParams();
  const [interfaceData, setInterfaceData] = useState({});
  const [editedData, setEditedData] = useState({});
  const [selectedInterfaces, setSelectedInterfaces] = useState([]);
  const [tableLoading, setTableLoading] = useState(false);
  const [savingInterfaces, setSavingInterfaces] = useState({});
  const [isAnySelected, setIsAnySelected] = useState(false);
  const [hoveredRow, setHoveredRow] = useState(null);


  const staticFields = {
    Fec: ["enable", "disable"],
    Mode: ["tx-rx", "txforce", "loopback"],
    Speed: ["1000", "10000"]
  };

  const tableHeaders = [
    { key: "select", label: "" },
    { key: "interface", label: "Interface" },
    { key: "fec", label: "FEC" },
    { key: "mode", label: "Mode" },
    { key: "speed", label: "Speed" },
    { key: "actions", label: "" }
  ];

  useImperativeHandle(ref, () => ({
    fetchAdvancedConfig: fetchInterfaceConfig
  }));

  const fetchInterfaceConfig = async () => {
    setTableLoading(true);
    try {
      const response = await axios.post(GET_INTERFACE_INTFCONFIG, {
        deviceId: deviceId
      });

      if (response) {
        const parsedData = {};
        Object.entries(response["Interface Id"] || {}).forEach(([key, value]) => {
          parsedData[key] = {
            ...value,
            Speed: value.Speed ? parseInt(value.Speed) : null
          };
        });
        setInterfaceData(parsedData);
        setEditedData({});
        setSelectedInterfaces([]);
      }
    } catch (error) {
      console.error("Error fetching interface config:", error);
    } finally {
      setTableLoading(false);
    }
  };

  useEffect(() => {
    fetchInterfaceConfig();
  }, []);

  const handleSelectInterface = (interfaceId) => {
    setSelectedInterfaces(prev => {
      const newSelected = prev.includes(interfaceId)
        ? prev.filter(id => id !== interfaceId)
        : [...prev, interfaceId];
      setIsAnySelected(newSelected.length > 0);
      return newSelected;
    });
  };

  const handleSelectAll = (e) => {
    const newSelected = e.target.checked ? Object.keys(interfaceData) : [];
    setSelectedInterfaces(newSelected);
    setIsAnySelected(newSelected.length > 0);
  };

  const handleFieldChange = (interfaceId, field, value) => {
    setEditedData(prev => ({
      ...prev,
      [interfaceId]: {
        ...(prev[interfaceId] || {}),
        [field]: field === "Speed" ? parseInt(value) : value
      }
    }));
  };

  const handleSave = async (interfaceId) => {
    setSavingInterfaces(prev => ({ ...prev, [interfaceId]: true }));
    try {
      const values = editedData[interfaceId] || {};
      const payload = {
        deviceId: deviceId,
        isUpdate: "true",
        id: interfaceId,
        ...values
      };

      const response = await axios.post(UPDATE_INTF_CONFIG, payload);

      if (response?.statusCode === 200) {
        toast.success("Interface configuration updated successfully", {
          toastId: `success-${interfaceId}`,
          pauseOnFocusLoss: false
        });
        await fetchInterfaceConfig();
      } else {
        toast.error(response?.message || "Failed to update interface configuration", {
          toastId: `error-${interfaceId}`,
          pauseOnFocusLoss: false
        });
        await fetchInterfaceConfig();
      }
    } catch (error) {
      console.error("Error saving interface config:", error);
      toast.error("Failed to update interface configuration", {
        toastId: `error-${interfaceId}`,
        pauseOnFocusLoss: false
      });
      await fetchInterfaceConfig();
    } finally {
      setSavingInterfaces(prev => ({ ...prev, [interfaceId]: false }));
    }
  };

  const sortInterfaces = (a, b) => {
    const aMatch = a.match(/([a-zA-Z]+)(\d+)/);
    const bMatch = b.match(/([a-zA-Z]+)(\d+)/);

    if (!aMatch || !bMatch) return a.localeCompare(b);

    const prefixComparison = aMatch[1].localeCompare(bMatch[1]);
    if (prefixComparison !== 0) return prefixComparison;

    return parseInt(aMatch[2]) - parseInt(bMatch[2]);
  };

  return (
    <div style={{ ...tableStyles.container, position: 'relative' }}>
      <Table bordered hover className="mb-0" scrollable>
        <thead style={{ position: 'sticky', top: 0, zIndex: 2, backgroundColor: '#fff' }}>
        <tr
            onMouseEnter={() => setHoveredRow('header')}
            onMouseLeave={() => setHoveredRow(null)}
          >
            {isAdmin && (
              <th style={{
                ...tableStyles.stickyLeftCellCheckbox,
                position: 'sticky',
                left: 0,
                zIndex: 3,
                backgroundColor: '#fff',
                width: '50px',
                minWidth: '50px',
                maxWidth: '50px',
                padding: '0.5rem 0',
                textAlign: 'center'
              }}>
                   <Input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={selectedInterfaces.length === Object.keys(interfaceData).length}
                  style={{
                    visibility: (hoveredRow === 'header' || isAnySelected) ? 'visible' : 'hidden'
                  }}
                />
              </th>
            )}
            <th style={{
              ...tableStyles.headerCell,
              position: 'sticky',
              zIndex: 3,
              backgroundColor: '#fff'
            }}>Interface</th>
            {tableHeaders.slice(2).map((header, index) => (
              <th key={index} style={{
                ...tableStyles.headerCell,
                position: 'sticky',
                top: 0,
                zIndex: 2,
                backgroundColor: '#fff',
                textAlign: 'center'
              }}>{header.label}</th>
            ))}
            
          </tr>
        </thead>
        {tableLoading ? (
          <tbody>
            <tr>
              <td colSpan={tableHeaders.length} className="text-center">
                <Spinner size="sm" style={iconStyles.spinner} />
              </td>
            </tr>
          </tbody>
        ) : Object.keys(interfaceData).length === 0 ? (
          <tbody>
            
            <tr>
              <td colSpan={tableHeaders.length} className="text-center">
                No Data Found
              </td>
            </tr>
          </tbody>
        ) : (
          <tbody>
         
          {Object.entries(interfaceData)
            .sort(([a], [b]) => sortInterfaces(a, b))
            .map(([interfaceId, data]) => (
              <tr 
              key={interfaceId}
              onMouseEnter={() => setHoveredRow(interfaceId)}
              onMouseLeave={() => setHoveredRow(null)}
            >
                {isAdmin && (
                  <td style={{
                    ...tableStyles.stickyLeftCellCheckbox,
                    position: 'sticky',
                    left: 0,
                    zIndex: 1,
                    backgroundColor: '#fff',
                    width: '50px',
                    minWidth: '50px',
                    maxWidth: '50px',
                    padding: '0.5rem 0',
                    textAlign: 'center'
                  }}>
                      <Input
                      type="checkbox"
                      checked={selectedInterfaces.includes(interfaceId)}
                      onChange={() => handleSelectInterface(interfaceId)}
                      style={{
                        visibility: (hoveredRow === interfaceId || isAnySelected) ? 'visible' : 'hidden'
                      }}
                    />
                  </td>
                )}
                <td style={{
                  ...tableStyles.stickyLeftCell,
                  position: 'sticky',
                  zIndex: 1,
                  backgroundColor: '#fff',
                  textAlign: 'center'
                }}>{interfaceId}</td>
                <td style={{ textAlign: 'center' }}>
                  {selectedInterfaces.includes(interfaceId) ? (
                    <Input
                      type="select"
                      value={editedData[interfaceId]?.Fec || data.Fec || ""}
                      onChange={(e) => handleFieldChange(interfaceId, "Fec", e.target.value)}
                      style={{ margin: '0 auto', width: '80%' }}
                    >
                      <option value="">Select FEC</option>
                      {staticFields.Fec.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </Input>
                  ) : (
                    data.Fec || ""
                  )}
                </td>
                <td style={{ textAlign: 'center' }}>
                  {selectedInterfaces.includes(interfaceId) ? (
                    <Input
                      type="select"
                      value={editedData[interfaceId]?.Mode || data.Mode || ""}
                      onChange={(e) => handleFieldChange(interfaceId, "Mode", e.target.value)}
                      style={{ margin: '0 auto', width: '80%' }}
                    >
                      <option value="">Select Mode</option>
                      {staticFields.Mode.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </Input>
                  ) : (
                    data.Mode || ""
                  )}
                </td>
                <td style={{ textAlign: 'center' }}>
                  {selectedInterfaces.includes(interfaceId) ? (
                    <Input
                      type="select"
                      value={editedData[interfaceId]?.Speed || data.Speed || ""}
                      onChange={(e) => handleFieldChange(interfaceId, "Speed", e.target.value)}
                      style={{ margin: '0 auto', width: '80%' }}
                    >
                      <option value="">Select Speed</option>
                      {staticFields.Speed.map(option => (
                        <option key={option} value={parseInt(option)}>{option}</option>
                      ))}
                    </Input>
                  ) : (
                    data.Speed || ""
                  )}
                </td>
                {isAdmin && (
                  <td className="text-center">
                    {selectedInterfaces.includes(interfaceId) && (
                      <Button
                        id={`save-${interfaceId}`}
                        onClick={() => handleSave(interfaceId)}
                        disabled={savingInterfaces[interfaceId]}
                        style={{
                          width: '28px',
                          height: '28px',
                          padding: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: '4px',
                          background: '#e6fff0',
                          border: '1px solid #10b981',
                          color: '#10b981',
                          margin: '0 auto'
                        }}
                      >
                        {savingInterfaces[interfaceId] ? (
                          <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                          <i className="ri-save-line" style={{ fontSize: '14px' }} />
                        )}
                      </Button>
                    )}
                    {selectedInterfaces.includes(interfaceId) && (
                      <UncontrolledTooltip placement="top" target={`save-${interfaceId}`}>
                        Save Changes
                      </UncontrolledTooltip>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        )}
      </Table>
    </div>
  );
});

InterfaceAdvancedConfig.displayName = 'InterfaceAdvancedConfig';

export default InterfaceAdvancedConfig;
