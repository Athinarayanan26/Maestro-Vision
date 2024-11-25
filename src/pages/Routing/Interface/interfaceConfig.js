// import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
// import { Table, Form, Button, Spinner, Card, CardBody } from "react-bootstrap";
// import { useDispatch, useSelector } from "react-redux";
// import { updateInterfaceConfigData, getInterfaceData } from "../../../store/Interfaces/action";
// import { useParams } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import { FecMode } from "./interfaceCommonConfigData";

// // Add CSS styles at component level
// const styles = {
//   container: {
//     position: 'relative',
//     height: '500px',
//     border: '1px solid #dee2e6',
//   },
//   tableContainer: {
//     height: '100%',
//     overflow: 'auto',
//   },
//   table: {
//     margin: 0,
//     // borderCollapse: 'separate',
//     borderSpacing: 0,
//     width: '100%',
//   },
//   stickyHeader: {
//     position: 'sticky',
//     top: 0,
//     backgroundColor: '#fff',
//     zIndex: 2,
//     boxShadow: '0 2px 2px -1px rgba(0, 0, 0, 0.1)'
//   },
//   stickyLeftCell: {
//     position: 'sticky',
//     left: 0,
//     backgroundColor: '#fff',
//     zIndex: 3,
//     minWidth: '200px',
//     boxShadow: '2px 0 2px -1px rgba(0, 0, 0, 0.1)'
//   },
//   headerCell: {
//     position: 'sticky',
//     top: 0,
//     backgroundColor: '#fff',
//     zIndex: 1,
//     minWidth: '200px',
//     padding: '12px'
//   },
//   stickyBodyCell: {
//     position: 'sticky',
//     left: 0,
//     backgroundColor: '#fff',
//     zIndex: 1,
//     borderRight: '1px solid #dee2e6'
//   },
//   tableCell: {
//     minWidth: '200px',
//     padding: '12px',
//     backgroundColor: '#fff',
//   },
//   buttonContainer: {
//     display: 'flex',
//     gap: '8px',
//     marginTop: '8px'
//   },
//   button: {
//     minWidth: '60px'
//   },
//   formControl: {
//     width: '100%',
//     minHeight: '35px'
//   },
//   spinnerContainer: {
//     display: 'flex',
//     justifyContent: 'center',
//     padding: '20px'
//   },

// }; 

// const InterfaceConfigSonic = forwardRef(function InterfaceConfigSonic(props, ref) {
//   const deviceId = useParams().id;
//   const dispatch = useDispatch();
//   const [editedData, setEditedData] = useState({});
//   const [savingStates, setSavingStates] = useState({});

//   // Get interface data from Redux store
//   const interfaceDataSet = useSelector((state) => state.Interface_reducer?.interfaceData);
//   const InterfaceDataLoading = useSelector((state) => state.Interface_reducer?.InterfaceDataLoading);

//   // Admin check
//   const { usersDataList } = useSelector((state) => ({
//     usersDataList: state?.Users?.usersDataList,
//   }));
//   const sessionstoragedata = JSON.parse(sessionStorage?.getItem("authUser"));
//   const sessionUsername = sessionstoragedata?.username;
//   const currentUser = usersDataList?.find((user) => user?.username === sessionUsername);
//   const isAdmin = currentUser && currentUser?.roles?.includes("ROLE_ADMIN");

//   useEffect(() => {
//     dispatch(getInterfaceData(deviceId));
//   }, [deviceId]);

// // ... continuing from previous part

// const handleFieldChange = (interfaceName, field, value) => {
//     setEditedData(prev => ({
//       ...prev,
//       [interfaceName]: {
//         ...(prev[interfaceName] || {}),
//         [field]: value
//       }
//     }));
//   };

//   const handleSave = async (interfaceName) => {
//     setSavingStates(prev => ({ ...prev, [interfaceName]: true }));
    
//     const originalInterface = interfaceDataSet.interfaceList.find(i => i.name === interfaceName) || 
//                             interfaceDataSet.portChannelDTOList.find(i => i.name === interfaceName);
    
//     const updatedFields = {};
//     const fieldsToCheck = ['adminStatus', 'mtu', 'speed', 'lagValue', 'breakoutMode'];
    
//     fieldsToCheck.forEach(field => {
//       if (editedData[interfaceName]?.[field] !== undefined && 
//           editedData[interfaceName][field] !== originalInterface[field]) {
//         updatedFields[field] = editedData[interfaceName][field];
//       }
//     });

//     const requestBody = {
//       deviceId: deviceId,
//       name: interfaceName,
//       isUpdate: true,
//       ...updatedFields
//     };

//     try {
//       await dispatch(updateInterfaceConfigData(requestBody));
//       await dispatch(getInterfaceData(deviceId));
//       setEditedData(prev => ({ ...prev, [interfaceName]: {} }));
//     //   toast.success("Interface configuration updated successfully");
//     } catch (error) {
//       toast.error("Error updating interface configuration");
//     } finally {
//       setSavingStates(prev => ({ ...prev, [interfaceName]: false }));
//     }
//   };

//   const handleReset = (interfaceName) => {
//     setEditedData(prev => ({ ...prev, [interfaceName]: {} }));
//   };

//   const renderInterfaceTable = (interfaces, title) => {
//     if (!interfaces?.length) return null;
//     const isEthernetTable = title === "Ethernet Interfaces";

//     const containerStyle = {
//         ...styles.container,
//         height: isEthernetTable ? '500px' : 'auto',
//         maxHeight: isEthernetTable ? '500px' : '300px'
//       };

//     return (
//       <Card className="mb-4">
//         <CardBody>
//           <h5 className="mb-3">{title}</h5>
//           <div style={containerStyle}>
//             <div style={styles.tableContainer} className="table-container">
//               <Table bordered hover style={styles.table}>
//                 <thead>
//                   <tr>
//                     <th style={{...styles.stickyLeftCell, ...styles.stickyHeader}}>Name</th>
//                     {isEthernetTable ? (
//                       <>
//                         <th style={styles.headerCell}>Admin Status</th>
//                         <th style={styles.headerCell}>MTU</th>
//                         <th style={styles.headerCell}>Speed</th>
//                         <th style={styles.headerCell}>FEC</th>
//                         <th style={styles.headerCell}>IPv4 Address</th>
//                         <th style={styles.headerCell}>IPv6 Address</th>
//                         <th style={styles.headerCell}>LAG ID</th>
//                         <th style={styles.headerCell}>Description</th>
//                         <th style={styles.headerCell}>Port Breakout</th>
//                         <th style={styles.headerCell}>Source Port Label</th>
//                       </>
//                     ) : (
//                       <>
//                         <th style={styles.headerCell}>Admin Status</th>
//                         <th style={styles.headerCell}>Bandwidth</th>
//                         <th style={styles.headerCell}>Member Ports</th>
//                       </>
//                     )}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {interfaces.map((intf) => (
//                     <tr key={intf.name}>
//                       <td style={styles.stickyBodyCell}>
//                         <div>
//                           {intf.name}
//                           <div style={styles.buttonContainer}>
//                             <Button
                             
//                               style={{
//                                 width: '28px',
//                                 height: '28px',
//                                 padding: 0,
//                                 display: 'flex',
//                                 alignItems: 'center',
//                                 justifyContent: 'center',
//                                 borderRadius: '4px',
//                                 background: '#e6fff0',
//                                 border: '1px solid #10b981',
//                                 color: '#10b981'
//                             }}
//                               onClick={() => handleSave(intf.name)}
//                               disabled={!Object.keys(editedData[intf.name] || {}).length || savingStates[intf.name]}
//                             >
//                                           {savingStates[intf.name] ? <Spinner size="sm" /> : <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
//                                           }
//                             </Button>
//                             <Button
                         
//                               style={{
//                                  width: '28px',
//                                  height: '28px',
//                                  padding: 0,
//                                  display: 'flex',
//                                  alignItems: 'center',
//                                  justifyContent: 'center',
//                                  borderRadius: '4px',
//                                  background: '#e6f3ff',
//                                  border: '1px solid #0d6efd',
//                                  color: '#0d6efd'
//                              }}
//                               onClick={() => handleReset(intf.name)}
//                               disabled={!Object.keys(editedData[intf.name] || {}).length || savingStates[intf.name]}
//                             >
//                            <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
//                             </Button>
//                           </div>
//                         </div>
//                       </td>

//                       {isEthernetTable ? (
//                         <>
//                           <td style={styles.tableCell}>
//                             <Input type="select"
//                               style={styles.formControl}
//                               value={editedData[intf.name]?.adminStatus || intf.adminStatus}
//                               onChange={(e) => handleFieldChange(intf.name, "adminStatus", e.target.value)}
//                               disabled={savingStates[intf.name]}
//                             >
//                               <option value="up">Up</option>
//                               <option value="down">Down</option>
//                             </Input>
//                           </td>
//                           <td style={styles.tableCell}>
//                             <Input
//                               style={styles.formControl}
//                               type="number"
//                               value={editedData[intf.name]?.mtu || intf.mtu}
//                               onChange={(e) => handleFieldChange(intf.name, "mtu", e.target.value)}
//                               disabled={savingStates[intf.name]}
//                             />
//                           </td>
//                           <td style={styles.tableCell}>
//                             <Input type="select"
//                               style={styles.formControl}
//                               value={editedData[intf.name]?.speed || intf.speed}
//                               onChange={(e) => handleFieldChange(intf.name, "speed", e.target.value)}
//                               disabled={savingStates[intf.name]}
//                             >
//                               {intf.supportedSpeeds?.map(speed => (
//                                 <option key={speed} value={speed}>{speed}</option>
//                               ))}
//                             </Input>
//                           </td>
//                           <td style={styles.tableCell}>
//                             <Input type="select"
//                               style={styles.formControl}
//                               disabled
//                               value={intf.fec || ''}
//                             >
//                               <option value="">Select FEC</option>
//                               {Object.entries(FecMode).map(([key, value]) => (
//                                 <option key={key} value={value.value || value}>
//                                   {value.label || value}
//                                 </option>
//                               ))}
//                             </Input>
//                           </td>
//                           <td style={styles.tableCell}>
//                             <Input
//                               style={styles.formControl}
//                               type="text"
//                               value={intf.ipv4Address || ""}
//                               disabled
//                             />
//                           </td>
//                           <td style={styles.tableCell}>
//                             <Input
//                               style={styles.formControl}
//                               type="text"
//                               value={intf.ipv6Address || ""}
//                               disabled
//                             />
//                           </td>
//                           <td style={styles.tableCell}>
//                             <Input
//                               style={styles.formControl}
//                               type="number"
//                               value={editedData[intf.name]?.lagValue || intf.lagValue}
//                               onChange={(e) => {
//                                 const value = e.target.value;
//                                 if (value === "" || (parseInt(value) >= 1 && parseInt(value) <= 16)) {
//                                   handleFieldChange(intf.name, "lagValue", value);
//                                 }
//                               }}
//                               disabled={savingStates[intf.name]}
//                             />
//                           </td>
//                           <td style={styles.tableCell}>
//                             <Input
//                               style={styles.formControl}
//                               type="text"
//                               value={intf.description || ""}
//                               disabled
//                             />
//                           </td>
//                           <td style={styles.tableCell}>
//                             <Input type="select"
//                               style={styles.formControl}
//                               value={editedData[intf.name]?.breakoutMode || intf.breakoutMode}
//                               onChange={(e) => handleFieldChange(intf.name, "breakoutMode", e.target.value)}
//                               disabled={!intf.breakoutMode || savingStates[intf.name]}
//                             >
//                               {["2x50G", "4x25G", "4x10G", "1x100G"].map(mode => (
//                                 <option key={mode} value={mode}>{mode}</option>
//                               ))}
//                             </Input>
//                           </td>
//                           <td style={styles.tableCell}>
//                             <Input
//                               style={styles.formControl}
//                               type="text"
//                               value={intf.sourcePortLabel || ""}
//                               disabled
//                             />
//                           </td>
//                         </>
//                       ) : (
//                         <>
//                           <td style={styles.tableCell}>
//                             <Input type="select"
//                               style={styles.formControl}
//                               value={editedData[intf.name]?.adminStatus || intf.adminStatus}
//                               onChange={(e) => handleFieldChange(intf.name, "adminStatus", e.target.value)}
//                               disabled={savingStates[intf.name]}
//                             >
//                               <option value="up">Up</option>
//                               <option value="down">Down</option>
//                             </Input>
//                           </td>
//                           <td style={styles.tableCell}>
//                             <Input
//                               style={styles.formControl}
//                               type="number"
//                               value={editedData[intf.name]?.speed || intf.speed}
//                               onChange={(e) => handleFieldChange(intf.name, "bandwidth", e.target.value)}
//                               disabled={savingStates[intf.name]}
//                             />
//                           </td>
//                           <td style={styles.tableCell}>
//                             <Input
//                               style={styles.formControl}
//                               type="text"
//                               value={intf.memberPorts?.join(", ") || "None"}
//                               disabled
//                             />
//                           </td>
//                         </>
//                       )}
//                     </tr>
//                   ))}
//                 </tbody>
//               </Table>
//             </div>
//           </div>
//         </CardBody>
//       </Card>
//     );
//   };

//   const handleRefresh = async () => {
//     try {
//       await dispatch(getInterfaceData(deviceId));
//       // Reset any edited data when refreshing
//       setEditedData({});
//       setSavingStates({});
//       return Promise.resolve();
//     } catch (error) {
//       console.error("Error refreshing interface data:", error);
//       return Promise.reject(error);
//     }
//   };

//   useImperativeHandle(ref, () => ({
//     handleRefresh
//   }));



//   if (!isAdmin) return null;

//   return (
//     <div className="interface-config-container">
//       <ToastContainer 
//         position="top-right" 
//         autoClose={3000} 
//         hideProgressBar={false}
//         newestOnTop={false}
//         closeOnClick
//         rtl={false}
//         pauseOnFocusLoss
//         draggable
//         pauseOnHover
//       />
      
//       {InterfaceDataLoading ? (
//         <div style={styles.spinnerContainer}>
//           <Spinner animation="border" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </Spinner>
//         </div>
//       ) : (
//         <>
//           {renderInterfaceTable(interfaceDataSet?.interfaceList, "Ethernet Interfaces")}
//           {renderInterfaceTable(interfaceDataSet?.portChannelDTOList, "PortChannel Interfaces")}
//         </>
//       )}
//     </div>
//   );
// })



// export default InterfaceConfigSonic;

import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import {
  Card,
  CardBody,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  Row,
  Col,
  Spinner,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { updateInterfaceConfigData, getInterfaceData } from "../../../store/Interfaces/action";
import { useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import classnames from "classnames";
import { FecMode } from "./interfaceCommonConfigData";
import "react-toastify/dist/ReactToastify.css";
import { PROTOCOL, DOMAIN, PORT_8081 } from "../../../helpers/url_helper";
import axios from "axios";

const styles = {
  tabsContainer: {
    position: 'sticky',
    top: 0,
    background: 'white',
    zIndex: 1000,
    padding: '10px 0'
  },
  modifiedIndicator: {
    color: 'orange',
    fontSize: '14px',
    padding: '0px',
    marginRight: '4px'
  },
  actionButton: {
    width: '28px',
    height: '28px',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '4px'
  },
  saveButton: {
    background: '#e6fff0',
    border: '1px solid #10b981',
    color: '#10b981'
  },
  resetButton: {
    background: '#e6f3ff',
    border: '1px solid #0d6efd',
    color: '#0d6efd'
  },
  dropdownMenu: {
    maxHeight: '300px',
    overflowY: 'auto',
    minWidth: '200px'
  },
  deleteButton: {
    background: '#ffe6e6',
    border: '1px solid #dc3545',
    color: '#dc3545' 
  }
};

const InterfaceConfigSonic = forwardRef((props, ref) => {
  const deviceId = useParams().id;
  const dispatch = useDispatch();
  const [editedData, setEditedData] = useState({});
  const [savingStates, setSavingStates] = useState({});
  const [selectedInterfaces, setSelectedInterfaces] = useState([]);
  const [activeTab, setActiveTab] = useState("");

  const interfaceDataSet = useSelector((state) => state.Interface_reducer?.interfaceData);
  const InterfaceDataLoading = useSelector((state) => state.Interface_reducer?.InterfaceDataLoading);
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

  useEffect(() => {
    if (interfaceDataSet?.interfaceList?.length && !activeTab) {
      const firstInterface = interfaceDataSet.interfaceList[0].name;
      setSelectedInterfaces([firstInterface]);
      setActiveTab(firstInterface);
    }
  }, [interfaceDataSet]);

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
    
    try {
        // Handle Port Channel interfaces
        if (interfaceName.startsWith('PortChannel')) {
            const requestBody = {
                deviceId: deviceId,
                portId: interfaceName,
                admin_status: editedData[interfaceName]?.adminStatus ? "up" : "down",
                isUpdate: true,
            };
    
            const response = await axios.post(
                `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/port-channel`,
                requestBody
            );
    
          
                await dispatch(getInterfaceData(deviceId));
                setEditedData(prev => ({ ...prev, [interfaceName]: {} }));
            
        } 
        // Handle Ethernet interfaces
        else {
            const originalInterface = interfaceDataSet.interfaceList.find(i => i.name === interfaceName);
            
            const fieldsToUpdate = [
                "adminStatus",
                "mtu",
                "lagValue",
                "breakoutMode",
                "sourcePortLabel",
                "speed",
            ];
        
            const updatedFields = {};
        
            fieldsToUpdate.forEach((field) => {
                if (editedData[interfaceName]?.[field] !== originalInterface[field]) {
                    updatedFields[field] = editedData[interfaceName]?.[field];
                }
            });
        
            if (editedData[interfaceName]?.lagValue === "") {
                updatedFields.lagValue = originalInterface?.lagValue;
                updatedFields.isLagRemoved = true;
                updatedFields.isInterface = true;
            }
        
            const requestBody = {
                deviceId: deviceId,
                name: interfaceName,
                ...updatedFields,
            };
        
            const cleanedRequestBody = {
                adminStatus: editedData[interfaceName]?.adminStatus ?? originalInterface?.adminStatus,
                ...Object.fromEntries(
                    Object.entries(requestBody).filter(([_, value]) => value !== undefined && value !== '')
                )
            };
        
            await dispatch(updateInterfaceConfigData(cleanedRequestBody));
            await new Promise((resolve) => setTimeout(resolve, 3000));
            await dispatch(getInterfaceData(deviceId));
            setEditedData(prev => ({ ...prev, [interfaceName]: {} }));
        }
    } catch (error) {
        console.error(error);
    } finally {
        setSavingStates(prev => ({ ...prev, [interfaceName]: false }));
    }
};

const handleDelete = async (interfaceName) => {
  if (!interfaceName.startsWith('PortChannel')) return;

  

  setSavingStates(prev => ({ ...prev, [interfaceName]: true }));

  const requestBody = {
      deviceId: deviceId,
      portId: interfaceName,
  };

  try {
      const response = await axios.delete(
          `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/port-channel`,
          {
              data: requestBody,
              headers: {
                  "Content-Type": "application/json",
              },
          }
      );

      if (response.status === 200) {
          toast.success("Port channel deleted successfully");
          await dispatch(getInterfaceData(deviceId));
          handleCloseTab(interfaceName, { stopPropagation: () => {} });
      } else {
          toast.error("Error in deleting this port channel");
      }
  } catch (error) {
      toast.error("An error occurred while deleting the port channel");
      console.error(error);
  } finally {
      setSavingStates(prev => ({ ...prev, [interfaceName]: false }));
  }
};


  const handleReset = (interfaceName) => {
    setEditedData(prev => ({ ...prev, [interfaceName]: {} }));
  };

  const handleSelectInterface = (interfaceId) => {
    if (!selectedInterfaces.includes(interfaceId)) {
      setSelectedInterfaces(prev => [...prev, interfaceId]);
      if (!activeTab) {
        setActiveTab(interfaceId);
      }
    }
  };

  const handleCloseTab = (interfaceId, e) => {
    e.stopPropagation();
    setSelectedInterfaces(prev => prev.filter(id => id !== interfaceId));
    if (activeTab === interfaceId) {
      setActiveTab(selectedInterfaces.find(id => id !== interfaceId) || "");
    }
  };

  const toggleTab = (tab) => {
    if (activeTab !== tab) {
      setActiveTab(tab);
    }
  };

  const renderTabs = () => (
    <div style={styles.tabsContainer}>
      <Nav tabs style={{ flexWrap: "nowrap", display: 'flex', alignItems: 'center' }}>
        {selectedInterfaces.map((interfaceId) => (
          <NavItem key={interfaceId} className="position-relative">
            <NavLink
              className={classnames({ active: activeTab === interfaceId })}
              onClick={() => toggleTab(interfaceId)}
              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              {isInterfaceModified(interfaceId) && 
                <span style={styles.modifiedIndicator}>•</span>
              }
              {interfaceId}
              <Button
                close
                size="sm"
                onClick={(e) => handleCloseTab(interfaceId, e)}
                style={{ fontSize: '8px', marginLeft: '8px' }}
              />
            </NavLink>
          </NavItem>
        ))}
     <NavItem>
        <UncontrolledDropdown>
          <DropdownToggle tag="span" className="nav-link" style={{ cursor: 'pointer' }}>
            <i className="fas fa-plus"></i>
          </DropdownToggle>
          <DropdownMenu style={styles.dropdownMenu}>
            {/* Ethernet Interfaces */}
            {interfaceDataSet?.interfaceList?.filter(intf => !selectedInterfaces.includes(intf.name))
              .map(intf => (
                <DropdownItem 
                  key={intf.name} 
                  onClick={() => handleSelectInterface(intf.name)}
                  className="text-wrap"
                >
                  <div>
                    <strong>{intf.name}</strong>
                    {intf.description && (
                      <div className="small text-muted">{intf.description}</div>
                    )}
                  </div>
                </DropdownItem>
              ))
            }
            {/* Port Channel Interfaces */}
            {interfaceDataSet?.portChannelDTOList?.filter(intf => !selectedInterfaces.includes(intf.name))
              .map(intf => (
                <DropdownItem 
                  key={intf.name} 
                  onClick={() => handleSelectInterface(intf.name)}
                  className="text-wrap"
                >
                  <div>
                    <strong>{intf.name}</strong>
                    {intf.description && (
                      <div className="small text-muted">{intf.description}</div>
                    )}
                  </div>
                </DropdownItem>
              ))
            }
            {/* Show message if no interfaces available */}
            {(!interfaceDataSet?.interfaceList?.length && !interfaceDataSet?.portChannelDTOList?.length) && (
              <DropdownItem disabled>No interfaces available</DropdownItem>
            )}
          </DropdownMenu>
        </UncontrolledDropdown>
      </NavItem>
      </Nav>
    </div>
  );

  const renderInterfaceFields = (interfaceData) => {
    const isEthernetInterface = interfaceData.name.startsWith('Ethernet');
  
    if (isEthernetInterface) {
      // Render Ethernet Interface Configuration
      return (
        <Col xs={12}>
          {/* Basic Configuration Section */}
         
          <Row className="mb-3">
            <Col md={3}>
            <FormGroup>
              <Label>Admin Status</Label>
              <div className="form-check form-switch">
              <Input
    type="switch"
    className="form-check-input"
    id={`adminStatus-${interfaceData.name}`}
    checked={editedData[interfaceData.name]?.adminStatus ?? interfaceData.adminStatus}
    onChange={(e) => handleFieldChange(interfaceData.name, "adminStatus", e.target.checked)}
    disabled={savingStates[interfaceData.name]}
/>
             
              </div>
            </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>MTU</Label>
                <Input
                  type="number"
                  value={editedData[interfaceData.name]?.mtu || interfaceData.mtu}
                  onChange={(e) => handleFieldChange(interfaceData.name, "mtu", e.target.value)}
                  disabled={savingStates[interfaceData.name]}
                />
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>Speed</Label>
                <Input type="select"
    value={editedData[interfaceData.name]?.speed ?? interfaceData.speed}
    onChange={(e) => handleFieldChange(interfaceData.name, "speed", e.target.value)}
    disabled={savingStates[interfaceData.name]}
>
    {interfaceData.supportedSpeeds?.map(speed => (
        <option key={speed} value={speed}>{speed}</option>
    ))}
</Input>
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>FEC</Label>
                <Input type="select"
                  disabled
                  value={interfaceData.fec || ''}
                >
                  <option value="">Select FEC</option>
                  {Object.entries(FecMode).map(([key, value]) => (
                    <option key={key} value={value.value || value}>
                      {value.label || value}
                    </option>
                  ))}
                </Input>
              </FormGroup>
            </Col>
          </Row>
  
        <Row className="mb-3">
          <Col md={6}>
            <FormGroup>
              <Label>IPv4 Address</Label>
              <Input
                type="text"
                value={interfaceData.ipv4Address || ""}
                disabled
                placeholder="IPv4 Address"
              />
            </FormGroup>
          </Col>
          <Col md={6}>
            <FormGroup>
              <Label>IPv6 Address</Label>
              <Input
                type="text"
                value={interfaceData.ipv6Address || ""}
                disabled
                placeholder="IPv6 Address"
              />
            </FormGroup>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col md={3}>
            <FormGroup>
              <Label>LAG ID</Label>
              <Input
    type="number"
    value={editedData[interfaceData.name]?.lagValue ?? interfaceData.lagValue ?? ''}
    onChange={(e) => {
        const value = e.target.value;
        if (value === "" || (parseInt(value) >= 1 && parseInt(value) <= 16)) {
            handleFieldChange(interfaceData.name, "lagValue", value);
        }
    }}
    disabled={savingStates[interfaceData.name]}
/>
            </FormGroup>
          </Col>
          <Col md={3}>
            <FormGroup>
              <Label>Description</Label>
              <Input
                type="text"
                value={interfaceData.description || ""}
                disabled
                placeholder="Description"
              />
            </FormGroup>
          </Col>
          <Col md={3}>
            <FormGroup>
              <Label>Source Port Label</Label>
              <Input
                type="text"
                value={interfaceData.sourcePort || ""}
                disabled
                placeholder="Source Port Label"
              />
            </FormGroup>
          </Col>
          <Col md={3}>
            <FormGroup>
              <Label>Port Breakout</Label>
              <Input type="select"
                value={editedData[interfaceData.name]?.breakoutMode || interfaceData.breakoutMode}
                onChange={(e) => handleFieldChange(interfaceData.name, "breakoutMode", e.target.value)}
                disabled={!interfaceData.breakoutMode || savingStates[interfaceData.name]}
              >
                {["2x50G", "4x25G", "4x10G", "1x100G"].map(mode => (
                  <option key={mode} value={mode}>{mode}</option>
                ))}
              </Input>
            </FormGroup>
          </Col>
        </Row>
      </Col>
      );
    } else {
      // Render Port Channel Configuration
      return (
        <Col xs={12}>
          <h6 className="fw-bold">Port Channel Configuration</h6>
          <Row className="mb-3">
            <Col md={4}>
               <FormGroup>
              <Label>Admin Status</Label>
              <div className="form-check form-switch">
                <Input
                  type="switch"
                  className="form-check-input"
                  id={`adminStatus-${interfaceData.name}`}
                  checked={(editedData[interfaceData.name]?.adminStatus || interfaceData.adminStatus) === "up"}
                  onChange={(e) => 
                    handleFieldChange(interfaceData.name, "adminStatus", e.target.checked ? "up" : "down")
                  }
                  disabled={savingStates[interfaceData.name]}
                />
        
              </div>
            </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Bandwidth</Label>
                <Input
                  type="text"
                  value={interfaceData.speed || ""}
                  disabled
                />
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Member Ports</Label>
                <Input
                  type="text"
                  value={interfaceData.memberPorts?.join(", ") || "None"}
                  disabled
                />
              </FormGroup>
            </Col>
          </Row>
        </Col>
      );
    }
  };

  const renderInterfaceContent = (interfaceId) => {
    const interfaceData = interfaceDataSet?.interfaceList?.find(i => i.name === interfaceId) ||
                         interfaceDataSet?.portChannelDTOList?.find(i => i.name === interfaceId);
    
    if (!interfaceData) return null;

    const isPortChannel = interfaceId.startsWith('PortChannel');


    return (
      <Card>
        <CardBody>
          <div className="d-flex justify-content-end mb-3">
            <Button
              style={{ ...styles.actionButton, ...styles.resetButton }}
              onClick={() => handleReset(interfaceId)}
              disabled={!isInterfaceModified(interfaceId)}
            >
              <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
            </Button>
            {isPortChannel && (
              <Button
                style={{ ...styles.actionButton, ...styles.deleteButton, marginLeft: '6px' }}
                onClick={() => handleDelete(interfaceId)}
                disabled={savingStates[interfaceId]}
              >
                <i className="ri-delete-bin-line" style={{ fontSize: '14px' }}></i>
              </Button>
            )}
            <Button
              style={{ ...styles.actionButton, ...styles.saveButton, marginLeft: '6px' }}
              onClick={() => handleSave(interfaceId)}
              disabled={!isInterfaceModified(interfaceId) || savingStates[interfaceId]}
            >
              {savingStates[interfaceId] ? (
                <Spinner size="sm" />
              ) : (
                <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
              )}
            </Button>
          </div>
          <Row>
            {/* Render form fields based on interface type */}
            {renderInterfaceFields(interfaceData)}
          </Row>
        </CardBody>
      </Card>
    );
  };

  const isInterfaceModified = (interfaceId) => {
    return editedData[interfaceId] && Object.keys(editedData[interfaceId]).length > 0;
  };

  useImperativeHandle(ref, () => ({
    handleRefresh: async () => {
      try {
        await dispatch(getInterfaceData(deviceId));
        setEditedData({});
        setSavingStates({});
        return Promise.resolve();
      } catch (error) {
        console.error("Error refreshing interface data:", error);
        return Promise.reject(error);
      }
    }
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
        <div className="text-center p-3">
          <Spinner color="primary" />
        </div>
      ) : (
        <>
          {renderTabs()}
          <TabContent activeTab={activeTab}>
            {selectedInterfaces.map((interfaceId) => (
              <TabPane key={interfaceId} tabId={interfaceId}>
                {renderInterfaceContent(interfaceId)}
              </TabPane>
            ))}
          </TabContent>
        </>
      )}
    </div>
  );
});

InterfaceConfigSonic.displayName = 'InterfaceConfigSonic';
export default InterfaceConfigSonic;