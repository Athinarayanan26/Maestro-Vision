import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { Table, Form, Button, Spinner, Card, CardBody } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { updateInterfaceConfigData, getInterfaceData } from "../../../store/Interfaces/action";
import { useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { FecMode } from "./interfaceCommonConfigData";

// Add CSS styles at component level
const styles = {
  container: {
    position: 'relative',
    height: '500px',
    border: '1px solid #dee2e6',
  },
  tableContainer: {
    height: '100%',
    overflow: 'auto',
  },
  table: {
    margin: 0,
    // borderCollapse: 'separate',
    borderSpacing: 0,
    width: '100%',
  },
  stickyHeader: {
    position: 'sticky',
    top: 0,
    backgroundColor: '#fff',
    zIndex: 2,
    boxShadow: '0 2px 2px -1px rgba(0, 0, 0, 0.1)'
  },
  stickyLeftCell: {
    position: 'sticky',
    left: 0,
    backgroundColor: '#fff',
    zIndex: 3,
    minWidth: '200px',
    boxShadow: '2px 0 2px -1px rgba(0, 0, 0, 0.1)'
  },
  headerCell: {
    position: 'sticky',
    top: 0,
    backgroundColor: '#fff',
    zIndex: 1,
    minWidth: '200px',
    padding: '12px'
  },
  stickyBodyCell: {
    position: 'sticky',
    left: 0,
    backgroundColor: '#fff',
    zIndex: 1,
    borderRight: '1px solid #dee2e6'
  },
  tableCell: {
    minWidth: '200px',
    padding: '12px',
    backgroundColor: '#fff',
  },
  buttonContainer: {
    display: 'flex',
    gap: '8px',
    marginTop: '8px'
  },
  button: {
    minWidth: '60px'
  },
  formControl: {
    width: '100%',
    minHeight: '35px'
  },
  spinnerContainer: {
    display: 'flex',
    justifyContent: 'center',
    padding: '20px'
  },

};

const InterfaceConfigSonic = forwardRef(function InterfaceConfigSonic(props, ref) {
  const deviceId = useParams().id;
  const dispatch = useDispatch();
  const [editedData, setEditedData] = useState({});
  const [savingStates, setSavingStates] = useState({});

  // Get interface data from Redux store
  const interfaceDataSet = useSelector((state) => state.Interface_reducer?.interfaceData);
  const InterfaceDataLoading = useSelector((state) => state.Interface_reducer?.InterfaceDataLoading);

  // Admin check
  const { usersDataList } = useSelector((state) => ({
    usersDataList: state?.Users?.usersDataList,
  }));
  const sessionstoragedata = JSON.parse(sessionStorage?.getItem("authUser"));
  const sessionUsername = sessionstoragedata?.username;
  const currentUser = usersDataList?.find((user) => user?.username === sessionUsername);
  const isAdmin = currentUser && currentUser?.roles?.includes("ROLE_ADMIN");

  useEffect(() => {
    dispatch(getInterfaceData(deviceId));
  }, [deviceId]);

// ... continuing from previous part

const handleFieldChange = (interfaceName, field, value) => {
    setEditedData(prev => ({
      ...prev,
      [interfaceName]: {
        ...(prev[interfaceName] || {}),
        [field]: value
      }
    }));
  };

  const handleSave = async (interfaceName) => {
    setSavingStates(prev => ({ ...prev, [interfaceName]: true }));
    
    const originalInterface = interfaceDataSet.interfaceList.find(i => i.name === interfaceName) || 
                            interfaceDataSet.portChannelDTOList.find(i => i.name === interfaceName);
    
    const updatedFields = {};
    const fieldsToCheck = ['adminStatus', 'mtu', 'speed', 'lagValue', 'breakoutMode'];
    
    fieldsToCheck.forEach(field => {
      if (editedData[interfaceName]?.[field] !== undefined && 
          editedData[interfaceName][field] !== originalInterface[field]) {
        updatedFields[field] = editedData[interfaceName][field];
      }
    });

    const requestBody = {
      deviceId: deviceId,
      name: interfaceName,
      isUpdate: true,
      ...updatedFields
    };

    try {
      await dispatch(updateInterfaceConfigData(requestBody));
      await dispatch(getInterfaceData(deviceId));
      setEditedData(prev => ({ ...prev, [interfaceName]: {} }));
    //   toast.success("Interface configuration updated successfully");
    } catch (error) {
      toast.error("Error updating interface configuration");
    } finally {
      setSavingStates(prev => ({ ...prev, [interfaceName]: false }));
    }
  };

  const handleReset = (interfaceName) => {
    setEditedData(prev => ({ ...prev, [interfaceName]: {} }));
  };

  const renderInterfaceTable = (interfaces, title) => {
    if (!interfaces?.length) return null;
    const isEthernetTable = title === "Ethernet Interfaces";

    const containerStyle = {
        ...styles.container,
        height: isEthernetTable ? '500px' : 'auto',
        maxHeight: isEthernetTable ? '500px' : '300px'
      };

    return (
      <Card className="mb-4">
        <CardBody>
          <h5 className="mb-3">{title}</h5>
          <div style={containerStyle}>
            <div style={styles.tableContainer} className="table-container">
              <Table bordered hover style={styles.table}>
                <thead>
                  <tr>
                    <th style={{...styles.stickyLeftCell, ...styles.stickyHeader}}>Name</th>
                    {isEthernetTable ? (
                      <>
                        <th style={styles.headerCell}>Admin Status</th>
                        <th style={styles.headerCell}>MTU</th>
                        <th style={styles.headerCell}>Speed</th>
                        <th style={styles.headerCell}>FEC</th>
                        <th style={styles.headerCell}>IPv4 Address</th>
                        <th style={styles.headerCell}>IPv6 Address</th>
                        <th style={styles.headerCell}>LAG ID</th>
                        <th style={styles.headerCell}>Description</th>
                        <th style={styles.headerCell}>Port Breakout</th>
                        <th style={styles.headerCell}>Source Port Label</th>
                      </>
                    ) : (
                      <>
                        <th style={styles.headerCell}>Admin Status</th>
                        <th style={styles.headerCell}>Bandwidth</th>
                        <th style={styles.headerCell}>Member Ports</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {interfaces.map((intf) => (
                    <tr key={intf.name}>
                      <td style={styles.stickyBodyCell}>
                        <div>
                          {intf.name}
                          <div style={styles.buttonContainer}>
                            <Button
                             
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
                                color: '#10b981'
                            }}
                              onClick={() => handleSave(intf.name)}
                              disabled={!Object.keys(editedData[intf.name] || {}).length || savingStates[intf.name]}
                            >
                                          {savingStates[intf.name] ? <Spinner size="sm" /> : <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                                          }
                            </Button>
                            <Button
                         
                              style={{
                                 width: '28px',
                                 height: '28px',
                                 padding: 0,
                                 display: 'flex',
                                 alignItems: 'center',
                                 justifyContent: 'center',
                                 borderRadius: '4px',
                                 background: '#e6f3ff',
                                 border: '1px solid #0d6efd',
                                 color: '#0d6efd'
                             }}
                              onClick={() => handleReset(intf.name)}
                              disabled={!Object.keys(editedData[intf.name] || {}).length || savingStates[intf.name]}
                            >
                           <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                            </Button>
                          </div>
                        </div>
                      </td>

                      {isEthernetTable ? (
                        <>
                          <td style={styles.tableCell}>
                            <Form.Select
                              style={styles.formControl}
                              value={editedData[intf.name]?.adminStatus || intf.adminStatus}
                              onChange={(e) => handleFieldChange(intf.name, "adminStatus", e.target.value)}
                              disabled={savingStates[intf.name]}
                            >
                              <option value="up">Up</option>
                              <option value="down">Down</option>
                            </Form.Select>
                          </td>
                          <td style={styles.tableCell}>
                            <Form.Control
                              style={styles.formControl}
                              type="number"
                              value={editedData[intf.name]?.mtu || intf.mtu}
                              onChange={(e) => handleFieldChange(intf.name, "mtu", e.target.value)}
                              disabled={savingStates[intf.name]}
                            />
                          </td>
                          <td style={styles.tableCell}>
                            <Form.Select
                              style={styles.formControl}
                              value={editedData[intf.name]?.speed || intf.speed}
                              onChange={(e) => handleFieldChange(intf.name, "speed", e.target.value)}
                              disabled={savingStates[intf.name]}
                            >
                              {intf.supportedSpeeds?.map(speed => (
                                <option key={speed} value={speed}>{speed}</option>
                              ))}
                            </Form.Select>
                          </td>
                          <td style={styles.tableCell}>
                            <Form.Select
                              style={styles.formControl}
                              disabled
                              value={intf.fec || ''}
                            >
                              <option value="">Select FEC</option>
                              {Object.entries(FecMode).map(([key, value]) => (
                                <option key={key} value={value.value || value}>
                                  {value.label || value}
                                </option>
                              ))}
                            </Form.Select>
                          </td>
                          <td style={styles.tableCell}>
                            <Form.Control
                              style={styles.formControl}
                              type="text"
                              value={intf.ipv4Address || ""}
                              disabled
                            />
                          </td>
                          <td style={styles.tableCell}>
                            <Form.Control
                              style={styles.formControl}
                              type="text"
                              value={intf.ipv6Address || ""}
                              disabled
                            />
                          </td>
                          <td style={styles.tableCell}>
                            <Form.Control
                              style={styles.formControl}
                              type="number"
                              value={editedData[intf.name]?.lagValue || intf.lagValue}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (value === "" || (parseInt(value) >= 1 && parseInt(value) <= 16)) {
                                  handleFieldChange(intf.name, "lagValue", value);
                                }
                              }}
                              disabled={savingStates[intf.name]}
                            />
                          </td>
                          <td style={styles.tableCell}>
                            <Form.Control
                              style={styles.formControl}
                              type="text"
                              value={intf.description || ""}
                              disabled
                            />
                          </td>
                          <td style={styles.tableCell}>
                            <Form.Select
                              style={styles.formControl}
                              value={editedData[intf.name]?.breakoutMode || intf.breakoutMode}
                              onChange={(e) => handleFieldChange(intf.name, "breakoutMode", e.target.value)}
                              disabled={!intf.breakoutMode || savingStates[intf.name]}
                            >
                              {["2x50G", "4x25G", "4x10G", "1x100G"].map(mode => (
                                <option key={mode} value={mode}>{mode}</option>
                              ))}
                            </Form.Select>
                          </td>
                          <td style={styles.tableCell}>
                            <Form.Control
                              style={styles.formControl}
                              type="text"
                              value={intf.sourcePortLabel || ""}
                              disabled
                            />
                          </td>
                        </>
                      ) : (
                        <>
                          <td style={styles.tableCell}>
                            <Form.Select
                              style={styles.formControl}
                              value={editedData[intf.name]?.adminStatus || intf.adminStatus}
                              onChange={(e) => handleFieldChange(intf.name, "adminStatus", e.target.value)}
                              disabled={savingStates[intf.name]}
                            >
                              <option value="up">Up</option>
                              <option value="down">Down</option>
                            </Form.Select>
                          </td>
                          <td style={styles.tableCell}>
                            <Form.Control
                              style={styles.formControl}
                              type="number"
                              value={editedData[intf.name]?.speed || intf.speed}
                              onChange={(e) => handleFieldChange(intf.name, "bandwidth", e.target.value)}
                              disabled={savingStates[intf.name]}
                            />
                          </td>
                          <td style={styles.tableCell}>
                            <Form.Control
                              style={styles.formControl}
                              type="text"
                              value={intf.memberPorts?.join(", ") || "None"}
                              disabled
                            />
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </div>
        </CardBody>
      </Card>
    );
  };

  const handleRefresh = async () => {
    try {
      await dispatch(getInterfaceData(deviceId));
      // Reset any edited data when refreshing
      setEditedData({});
      setSavingStates({});
      return Promise.resolve();
    } catch (error) {
      console.error("Error refreshing interface data:", error);
      return Promise.reject(error);
    }
  };

  useImperativeHandle(ref, () => ({
    handleRefresh
  }));



  if (!isAdmin) return null;

  return (
    <div className="interface-config-container">
      <ToastContainer 
        position="top-right" 
        autoClose={3000} 
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      
      {InterfaceDataLoading ? (
        <div style={styles.spinnerContainer}>
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      ) : (
        <>
          {renderInterfaceTable(interfaceDataSet?.interfaceList, "Ethernet Interfaces")}
          {renderInterfaceTable(interfaceDataSet?.portChannelDTOList, "PortChannel Interfaces")}
        </>
      )}
    </div>
  );
})



export default InterfaceConfigSonic;