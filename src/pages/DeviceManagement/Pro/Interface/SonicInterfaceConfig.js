/**
@Description      : This file contain Sonic config form 
**/
import { FecMode } from "./interfaceCommonConfigData";
import React, { useState, useEffect } from "react";
import { Form, Row, Col } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import { Formik, Field } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { updateInterfaceConfigData } from "../../../../store/Interfaces/action";
import { getInterfaceData } from "../../../../store/Interfaces/action";
import { setInterfacesConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { isEmpty } from "lodash";
import { useParams } from "react-router-dom";
import '../Interface/interface.css'
import { getInterfacesConfigData } from "../../../../store/AdvancedPacketBroker/action";

import { Tabs, Tab, Box, Typography } from '@mui/material';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function SonicInterfaceConfig(props) {
  const deviceIpAddress = useParams().id;
  const dispatch = useDispatch();

  const [interfaceRequestBody, setInterfaceRequestBody] = useState({
    deviceId: deviceIpAddress,
    name: props.goldstonemodalProps?.name,
    isUpdate: true,
  });
  const [deduplicationconfig,setDeduplicationconfig]= useState(true);
  console.log(interfaceRequestBody)
  // const [lagIDRequestBody, setlagIDRequestBody] = useState({

  // });


  const [checkboxValue, setCheckboxValue] = useState(0);



  useEffect(() => {

    if (props.goldstonemodalProps) {
      setInterfaceRequestBody({
        deviceId: deviceIpAddress,
        name: props.goldstonemodalProps?.name,
        alias:props.goldstonemodalProps?.alias,
        adminStatus: props.goldstonemodalProps?.adminStatus,
        Deduplication_Enable: props.goldstonemodalProps?.Deduplication_Enable,
        Ignore_L5_Node: props.goldstonemodalProps?.Ignore_L5_Node,
        Interface_Type: props.goldstonemodalProps?.Interface_Type,
        Vid_Traf_Identification_Enable: props.goldstonemodalProps?.Vid_Traf_Identification_Enable,
        sourcePortLabel: props.goldstonemodalProps?.mac,
        ipv4_addr: props.goldstonemodalProps?.ipv4_addr,
        ipv6_addr: props.goldstonemodalProps?.ipv6_addr,
        ipv4_gateway: props.goldstonemodalProps?.ipv4_gateway,
        ipv6_gateway: props.goldstonemodalProps?.ipv6_gateway,
        ipaddr_mask: props.goldstonemodalProps?.ipaddr_mask,
        arp_send_flag: props.goldstonemodalProps?.arp_send_flag,
        neighbor_discover_flag: props.goldstonemodalProps?.neighbor_discover_flag,
        port_id: props.goldstonemodalProps?.port_id,        
        Deduplication_Config: props.goldstonemodalProps?.Deduplication_Config,
        Acl_Rule_Group: props.goldstonemodalProps?.Acl_Rule_Group,
        Decode_Vxlan_Port: props.goldstonemodalProps?.Decode_Vxlan_Port,
        Default_Action_ID: props.goldstonemodalProps?.Default_Action_ID,
        Tuple_Mode: props.goldstonemodalProps?.Tuple_Mode,
        Vlan_Access_List: props.goldstonemodalProps?.Vlan_Access_List,
        Rule_Group: props.goldstonemodalProps?.Rule_Group,
        Rule_To_Action: props.goldstonemodalProps?.Rule_To_Action,
        Accept_No_Vlan: props.goldstonemodalProps?.Accept_No_Vlan,
        Ip_Reass_Cosourcing_Drop: props.goldstonemodalProps?.Ip_Reass_Cosourcing_Drop,
        Ip_Reass_Output_Enable: props.goldstonemodalProps?.Ip_Reass_Output_Enable,
        Ip_Reass_Layers: props.goldstonemodalProps?.Ip_Reass_Layers,
        Listen_Port: props.goldstonemodalProps?.Listen_Port,
        Passthrough_Intf: props.goldstonemodalProps?.Passthrough_Intf,
        Passthrough_Server_Id: props.goldstonemodalProps?.Passthrough_Server_Id,
        Server_On: props.goldstonemodalProps?.Server_On,
        Inner_Enable: props.goldstonemodalProps?.Inner_Enable,
        Outer_Enable: props.goldstonemodalProps?.Outer_Enable,
        Mac_Addrress: props.goldstonemodalProps?.Mac_Addrress,
        Server_Ip_List: props.goldstonemodalProps?.Server_Ip_List,
        Tcpip_Stack_On: props.goldstonemodalProps?.Tcpip_Stack_On,
        Add_Vlan_Id: props.goldstonemodalProps?.Add_Vlan_Id,
        isUpdate: true,
        
      });
    }

    // if (interfaceRequestBody?.lagValue === "") {
    //   setlagIDRequestBody({
    //     deviceId: deviceIpAddress,
    //     name: props.goldstonemodalProps?.name,
    //     isInterface: true,
    //     isLagRemoved: true,
    //     lagValue: props.goldstonemodalProps?.lagValue,
    //   })

    // }
  }, [props.goldstonemodalProps]);


  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const interfacePhyinfo = {
    "IG1": {
        "port_info": {
            "duplex": "Full",
            "link_status": "down",
            "mtu": 1536,
            "speed": 10000
        },
        "port_type": "panel port"
    }
}


  const interfacespeedlabel = `Existing Speed: ${props?.goldstonemodalProps?.speed}`;
  const interfacespeedvalue = props?.goldstonemodalProps?.speed;

  if (interfacespeedvalue) {
    const numericalValue = parseFloat(interfacespeedvalue);
  }

  const supportedSpeedsArray = props.goldstonemodalProps?.supportedSpeeds || [];

  const sonicspeedOptions = [
    { value: interfacespeedvalue, label: interfacespeedvalue },
    ...(supportedSpeedsArray || [])
      .map((speed) => {
        const matches = speed.match(/\d+/);
        const numericValue = matches ? parseInt(matches[0]) : NaN;
        return {
          value: isNaN(numericValue) ? null : numericValue.toString(),
          label: (speed || "").trim(),
        };
      })
      .filter((option) => option?.value !== null),
  ];

  sonicspeedOptions.sort((a, b) => parseInt(a?.value) - parseInt(b?.value));

  const breakoutvalue =
    props?.goldstonemodalProps?.breakoutMode || "Port Breakout";
  const portSpeedOptions = [
    { value: breakoutvalue, label: breakoutvalue },
    { value: "2x50G", label: "2x50G" },
    { value: "4x25G", label: "4x25G" },
    { value: "4x10G", label: "4x10G" },
    { value: "1x100G", label: "1x100G" },
    //1x100G[40G]
  ];

  const handleFieldChange = (fieldName, fieldValue) => {
    setInterfaceRequestBody((prevRequestBody) => ({
      ...prevRequestBody,
      [fieldName]: fieldValue,
    }));
  };

  const handleSubmit = async () => {
    const originalInterfaceBody = props.goldstonemodalProps;
    console.log(originalInterfaceBody)
    
    dispatch(setInterfacesConfigData({
        "isUpdate": true,
        "deviceId": deviceIpAddress,
        "interfaceId": interfaceRequestBody["name"],
        "Alias": interfaceRequestBody["alias"],
        "Deduplication Enable": 0,
        "Ignore L5 Node": 0,
        "Interface Type": "normal",
        "Port List": ["WebTraffic"],
        "Ingress Config": {
            "Acl Rule Group": interfaceRequestBody["Acl_Rule_Group"],
            "Decode Vxlan Port": [],
            "Default Action ID": 0,
            "Tuple Mode": 0
        },
        "IP Reass Config": {
            "Ip Reass Cosourcing Drop": 0,
            "Ip Reass Layers": 1,
            "Ip Reass Output Enable": 1
        },
        "Tcp Reass Config": {
            "Inner Enable": interfaceRequestBody["Inner_Enable"] === false ? 0 : 1,
            "Outer Enable": interfaceRequestBody["Outer_Enable"] === false ? 0 : 1
        },
        "Tcpip Stack Config": {
            "Mac Addrress": interfaceRequestBody["Mac_Addrress"],
            "Server Ip List": [
                "10.0.0.14"
            ],
            "Tcpip Stack On": true
        },
        "Tcp Encap Config": {
            "Listen Port": 0,
            "Passthrough Intf": null,
            "Passthrough Server Id": 0,
            "Server On": false
        },
        "Vid Traf Identification Enable": interfaceRequestBody["Vid_Traf_Identification_Enable"] === false ? 0 : 1
    }))
    
    await new Promise((resolve) => setTimeout(resolve, 3000));     
    await dispatch(getInterfacesConfigData(deviceIpAddress));
    closeModal();
return;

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
      if (interfaceRequestBody[field] !== originalInterfaceBody[field]) {
        updatedFields[field] = interfaceRequestBody[field];
      }
    });

    if (interfaceRequestBody.lagValue === "") {
      updatedFields.lagValue = props?.goldstonemodalProps?.lagValue;
      updatedFields.isLagRemoved = true;
      updatedFields.isInterface = true;
    }

    const requestBody = {
      deviceId: deviceIpAddress,
      name: props.goldstonemodalProps?.name,
      isUpdate: true,
      ...updatedFields,
    };

    const cleanedRequestBody = removeEmptyFields(requestBody);

    dispatch(updateInterfaceConfigData(cleanedRequestBody));

    await new Promise((resolve) => setTimeout(resolve, 3000)); // Delay for 3000 milliseconds
    await dispatch(getInterfaceData(props?.deviceID));
    closeModal();
  };

  const closeModal = () => {
    setInterfaceRequestBody({});
    props.setShowModal(false);
  };

  const removeEmptyFields = (obj) => {
    const cleanedObj = { adminStatus: interfaceRequestBody?.adminStatus };
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key) && obj[key]) {
        cleanedObj[key] = obj[key];
      }
    }
    return cleanedObj;
  };

  const { user, success, error } = useSelector((state) => ({
    user: state.Profile.user,
    success: state.Profile.success,
    error: state.Profile.error,
  }));

  useEffect(() => {
    if (sessionStorage.getItem("authUser")) {
      const obj = JSON.parse(sessionStorage.getItem("authUser"));

      if (!isEmpty(user)) {
        obj.data.username = user.username;
        sessionStorage.removeItem("authUser");
        sessionStorage.setItem("authUser", JSON.stringify(obj));
      }
    }
  }, [user]);

  const { usersDataList } = useSelector((state) => ({
    usersDataList: state?.Users?.usersDataList,
  }));

  const sessionstoragedata = JSON.parse(sessionStorage?.getItem("authUser"));
  const sessionUsername = sessionstoragedata?.username;

  const currentUser = usersDataList?.find(
    (user) => user?.username === sessionUsername
  );
  const isAdmin = currentUser && currentUser?.roles?.includes("ROLE_ADMIN");
  return (
    <>
      {isAdmin && (
        <Modal
          className="sonicconfiguration"
          show={props.showModal}
          onHide={closeModal}
          dialogClassName="modal-90w"
          size="xl"
          fullscreen="true"
        >
          <Modal.Header closeButton>
            <Modal.Title>OCTEONTX Device Configuration <label className="form-label fw-bold badge fs-4 bg-info">
              <span>{props.goldstonemodalProps?.name}</span>
            </label></Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {/* <label className="form-label fw-bold badge fs-4 bg-info">
              <span>{props.goldstonemodalProps?.name}</span>
            </label>{" "} */}
            <Modal.Body>


      <Formik onSubmit={handleSubmit}>
                {({}) => (
                  <Form>
                    <Row className="d-flex justify-content-between" style={{width:'100%',padding:"10px",background:'#f1f1f1'}}>
                    <h5>Basic info</h5>
                       <Col  style={{fontSize:'12px'}}>
                        <div className="mb-3">
                          <label
                            htmlFor="adminStatus"
                            className="form-label"
                          >
                            Alias: <i style={{color:"#7e7e7e",fontSize:'10px'}}>Max 10 char</i>
                          </label>
                            <Field
                            
                            type="text"
                            className="form-control"
                            id="alias"
                            name="alias"
                            placeholder="alias"
                            value={interfaceRequestBody?.alias}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                alias: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>       
                      <Col  style={{fontSize:'12px'}}>
                        <div className="mb-3">
                          <label
                            htmlFor="adminStatus"
                            className="form-label"
                          >
                            Admin Status:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="adminStatus"
                              name="adminStatus"
                              checked={interfaceRequestBody?.adminStatus}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  adminStatus: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col> 
                      <Col  style={{fontSize:'12px'}}>
                        <div className="mb-3">
                          <label htmlFor="Ignore_L5_Node" className="form-label">
                          Ignore_L5_Node:
                          </label>
                          <Field
                            type="text"
                            className="form-control"
                            id="Ignore_L5_Node"
                            name="Ignore_L5_Node"
                            placeholder="Ignore L5 Node"
                            value={interfaceRequestBody?.Deduplication_Enable}
                            onChange={(e) => {
                              handleFieldChange("Ignore_L5_Node", e.target.value);
                            }}
                          />
                          
                        </div>
                      </Col>
                      <Col  style={{fontSize:'12px'}}>
                        <div className="mb-3">
                          {/* <label htmlFor="Interface_Type" className="form-label">
                          Interface Type:
                          </label>
                          <Field
                            type="text"
                            className="form-control"
                            id="Interface_Type"
                            name="Interface_Type"
                            placeholder="Interface Type"
                            value={interfaceRequestBody?.Deduplication_Enable}
                            onChange={(e) => {
                              handleFieldChange("Interface_Type", e.target.value);
                            }}
                          /> */}
                           <label htmlFor="Interface_Type" className="form-label">
                           Interface Type:
                          </label>
                          <Field
                            as="select"
                            className="form-select"
                            id="Interface_Type"
                            name="Interface_Type"
                            value={interfaceRequestBody?.Interface_Type}
                            onChange={(e) => {
                              const selectedSpeed = e.target.value;
                              handleFieldChange("Interface_Type", selectedSpeed);
                            }}
                          >
                            
                              <option value="">normal</option>
                              <option value="">loopback</option>
                              <option value="">force_tx</option>
                              <option value="">normal_and_check</option>
                              <option value="">tunnel</option>
                            
                          </Field>
                        </div>
                      </Col>
                      <Col  style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Vid_Traf_Identification_Enable" className="form-label">
                          Vid Traf Identification Enable:
                          </label>
                         
                          <div className="form-check form-switch">
                          <Field
                            type="checkbox"
                            className="form-check-input"
                            id="Vid_Traf_Identification_Enable"
                            name="Vid_Traf_Identification_Enable"
                            checked={interfaceRequestBody?.Vid_Traf_Identification_Enable } 
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Vid_Traf_Identification_Enable: e.target.checked,
                              });
                              
                            }}
                          />
                          </div>
                        </div>
                      </Col>
                      <Col  style={{fontSize:'12px'}}>
                        <div className="mb-3">
                          <label htmlFor="Ignore_L5_Node" className="form-label">
                          Port List:
                          </label>
                          <Field
                            type="text"
                            className="form-control"
                            id="Ignore_L5_Node"
                            name="Ignore_L5_Node"
                            placeholder="Ignore L5 Node"
                            value={interfaceRequestBody?.Deduplication_Enable}
                            onChange={(e) => {
                              handleFieldChange("Ignore_L5_Node", e.target.value);
                            }}
                          />
                          
                        </div>
                      </Col>
                     
                    </Row>
                    
                    <Row  style={{padding:"10px",background:'#ffffff',width:'100%'}}>
                      
                    <h5>Ingress Config</h5>
                    <Row>
                    <Col  style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Acl_Rule_Group" className="form-label">
                          Acl Rule Group:
                          </label>
                          <Field
                            disabled
                            type="text"
                            className="form-control"
                            id="Acl_Rule_Group"
                            name="Acl_Rule_Group"
                            placeholder="1"
                            value={interfaceRequestBody?.Acl_Rule_Group}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Acl_Rule_Group: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      
                      <Col  style={{fontSize:'12px'}}>
                        <div className="mb-3">
                          <label htmlFor="Decode_Vxlan_Port" className="form-label">
                          Decode Vxlan Port:
                          </label>
                          <Field
                            type="text"
                            className="form-control"
                            id="Decode_Vxlan_Port"
                            name="Decode_Vxlan_Port"
                            placeholder="Decode Vxlan Port"
                            value={interfaceRequestBody?.Decode_Vxlan_Port}
                            onChange={(e) => {
                              handleFieldChange("Decode_Vxlan_Port", e.target.value);
                            }}
                          />
                        </div>
                      </Col>
                      <Col  style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Default_Action_ID" className="form-label">
                          Default Action ID:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Default_Action_ID"
                            name="Default_Action_ID"
                            placeholder="0-255"
                            value={interfaceRequestBody?.Default_Action_ID}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Default_Action_ID: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col  style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Tuple_Mode" className="form-label">
                          Tuple Mode:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="Tuple_Mode"
                              name="Tuple_Mode"
                              checked={(interfaceRequestBody?.Tuple_Mode) == 0 ? true : false}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  Tuple_Mode: e.target.checked == true ? 1 : 0,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                    </Row>
                    <Row>
                    <Col  style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Vlan_Access_List" className="form-label">
                          Vlan Access List:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Vlan_Access_List"
                            name="Vlan_Access_List"
                            placeholder="1-4095"
                            value={interfaceRequestBody?.Vlan_Access_List}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Vlan_Access_List: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Rule_Group" className="form-label">
                          Rule Group:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Rule_Group"
                            name="Rule_Group"
                            placeholder="Rule Group"
                            value={interfaceRequestBody?.Rule_Group}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Rule_Group: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Rule_To_Action" className="form-label">
                          Rule To Action:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Rule_To_Action"
                            name="Rule_To_Action"
                            placeholder="Rule To Action"
                            value={interfaceRequestBody?.Rule_To_Action}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Rule_To_Action: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Accept_No_Vlan" className="form-label">
                          Accept No Vlan:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="Accept_No_Vlan"
                              name="Accept_No_Vlan"
                              checked={interfaceRequestBody?.Accept_No_Vlan}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  Accept_No_Vlan: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                    </Row>
               
                      </Row>
                      <Row  style={{width:'100%',padding:"10px",background:'#f1f1f1'}}>
                      <h5>Tcp Encap Config</h5>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Listen_Port" className="form-label">
                          Listen Port:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Listen_Port"
                            name="Listen_Port"
                            placeholder="0-65535"
                            value={interfaceRequestBody?.Listen_Port}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Listen_Port: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Passthrough_Intf" className="form-label">
                          Passthrough Intf:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Passthrough_Intf"
                            name="Passthrough_Intf"
                            placeholder=""
                            value={interfaceRequestBody?.Passthrough_Intf}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Passthrough_Intf: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Passthrough_Server_Id" className="form-label">
                          Passthrough Server Id:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Passthrough_Server_Id"
                            name="Passthrough_Server_Id"
                            placeholder="0-4"
                            value={interfaceRequestBody?.Passthrough_Server_Id}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Passthrough_Server_Id: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Server_On" className="form-label">
                          Server On:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="Server_On"
                              name="Server_On"
                              checked={interfaceRequestBody?.Server_On}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  Server_On: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      </Row>
                      <Row  style={{width:'100%',padding:"10px",background:'#ffffff'}}>
                      <h5>IP Reass Config</h5>
                                            
                    <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Ip_Reass_Cosourcing_Drop" className="form-label">
                          Ip Reass Cosourcing Drop:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Ip_Reass_Cosourcing_Drop"
                            name="Ip_Reass_Cosourcing_Drop"
                            placeholder="0-1"
                            value={interfaceRequestBody?.Ip_Reass_Cosourcing_Drop}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Ip_Reass_Cosourcing_Drop: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                    <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Ip_Reass_Output_Enable" className="form-label">
                          Ip Reass Output Enable:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Ip_Reass_Output_Enable"
                            name="Ip_Reass_Output_Enable"
                            placeholder="0-1"
                            value={interfaceRequestBody?.Ip_Reass_Output_Enable}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Ip_Reass_Output_Enable: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                    <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Ip_Reass_Layers" className="form-label">
                          Ip Reass Layers:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Ip_Reass_Layers"
                            name="Ip_Reass_Layers"
                            placeholder="0-2"
                            value={interfaceRequestBody?.Ip_Reass_Layers}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Ip_Reass_Layers: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col></Col>
                      </Row>
                      <Row style={{width:'100%',padding:"10px",background:'#f1f1f1'}}>
                      <h5>Tcp Reass Config</h5>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Inner_Enable" className="form-label">
                          Inner Enable:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="Inner_Enable"
                              name="Inner_Enable"
                              checked={interfaceRequestBody?.Inner_Enable == 0 ? false : true}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  Inner_Enable: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Outer_Enable" className="form-label">
                          Outer Enable:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="Outer_Enable"
                              name="Outer_Enable"
                              checked={interfaceRequestBody?.Outer_Enable == 0 ? false : true}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  Outer_Enable: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      <Col></Col>
                      <Col></Col>
                      </Row>

                    <Row  style={{width:'100%',padding:"10px",background:'#ffffff'}}>
                    <h5>Tcpip Stack Config</h5>                        
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Mac_Addrress" className="form-label">
                          Mac Addrress:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Mac_Addrress"
                            name="Mac_Addrress"
                            placeholder="00:00:00:00:00:00."
                            value={interfaceRequestBody?.Mac_Addrress}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Mac_Addrress: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Server_Ip_List" className="form-label">
                          Server Ip List:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Server_Ip_List"
                            name="Server_Ip_List"
                            placeholder="0-8"
                            value={interfaceRequestBody?.Server_Ip_List}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Server_Ip_List: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Tcpip_Stack_On" className="form-label">
                          Tcpip Stack On:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="Tcpip_Stack_On"
                              name="Tcpip_Stack_On"
                              checked={interfaceRequestBody?.Tcpip_Stack_On}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  Tcpip_Stack_On: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      <Col></Col>
                    </Row>
                    <Row  style={{width:'100%',padding:"10px",background:'#f1f1f1'}}>
                   <h5>Egress Config</h5>  
                     <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="Add_Vlan_Id" className="form-label">
                          Add Vlan Id:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="Add_Vlan_Id"
                            name="Add_Vlan_Id"
                            placeholder="0-4095"
                            value={interfaceRequestBody?.Add_Vlan_Id}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                Add_Vlan_Id: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col></Col>
                      <Col></Col>
                      <Col></Col>
                    </Row>

                    <Row  style={{width:'100%',padding:"10px",background:'#ffffff'}}>
                    <h5>Deduplication Config</h5>
                    <Col style={{fontSize:'12px'}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                          Enable:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="adminStatus"
                              name="adminStatus"
                              checked={interfaceRequestBody?.adminStatus}
                              onChange={(e) => {
                                setDeduplicationconfig(!deduplicationconfig)
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  adminStatus: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                          depth bytes:
                          </label>
                          <Field
                          
                          type="text"
                          className="form-control"
                          id="depth_bytes"
                          name="depth_bytes"
                          placeholder="0-128"
                          value={interfaceRequestBody?.depth_bytes}
                          onChange={(e) => {
                            setInterfaceRequestBody({
                            ...interfaceRequestBody,
                            depth_bytes: e.target.value,
                            });
                          }}
                          />
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                          depth offset:
                          </label>
                          <Field
                          
                          type="text"
                          className="form-control"
                          id="depth_offset"
                          name="depth_offset"
                          placeholder="0-9000"
                          value={interfaceRequestBody?.depth_offset}
                          onChange={(e) => {
                            setInterfaceRequestBody({
                            ...interfaceRequestBody,
                            depth_offset: e.target.value,
                            });
                          }}
                          />
                        </div>
                      </Col>
                      
                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           max timer out:
                          </label>
                          <Field
                          
                          type="text"
                          className="form-control"
                          id="deduplication_max_timer_out"
                          name="deduplication_max_timer_out"
                          placeholder="0-200"
                          value={interfaceRequestBody?.deduplication_max_timer_out}
                          onChange={(e) => {
                            setInterfaceRequestBody({
                            ...interfaceRequestBody,
                            deduplication_max_timer_out: e.target.value,
                            });
                          }}
                          />
                        </div>
                      </Col>
                      
                      </Row>
                      <Row>
                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care interface:
                          </label>
                          
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_interface"
                              name="deduplication_no_care_interface"
                              checked={interfaceRequestBody?.deduplication_no_care_interface}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_interface: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care l2:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_l2"
                              name="deduplication_no_care_l2"
                              checked={interfaceRequestBody?.deduplication_no_care_l2}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_l2: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>

                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care mac:
                          </label>
                          
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_mac"
                              name="deduplication_no_care_mac"
                              checked={interfaceRequestBody?.deduplication_no_care_mac}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_mac: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>


                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care tcp flag:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_tcp_flag"
                              name="deduplication_no_care_tcp_flag"
                              checked={interfaceRequestBody?.deduplication_no_care_tcp_flag}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_tcp_flag: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      </Row>
                      <Row>

                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care fcs:
                          </label>
                          
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_fcs"
                              name="deduplication_no_care_fcs"
                              checked={interfaceRequestBody?.deduplication_no_care_fcs}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_fcs: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>

                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care ttl:
                          </label>
                          
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_ttl"
                              name="deduplication_no_care_ttl"
                              checked={interfaceRequestBody?.deduplication_no_care_ttl}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_ttl: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>

                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care ipid:
                          </label>
                          
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_ipid"
                              name="deduplication_no_care_ipid"
                              checked={interfaceRequestBody?.deduplication_no_care_ipid}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_ipid: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>

                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care ip:
                          </label>
                          
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_ip"
                              name="deduplication_no_care_ip"
                              checked={interfaceRequestBody?.deduplication_no_care_ip}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_ip: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      </Row>
                      <Row>
                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care smac:
                          </label>
                          
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_smac"
                              name="deduplication_no_care_smac"
                              checked={interfaceRequestBody?.deduplication_no_care_smac}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_smac: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>

                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care dmac:
                          </label>
                          
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_dmac"
                              name="deduplication_no_care_dmac"
                              checked={interfaceRequestBody?.deduplication_no_care_dmac}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_dmac: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>

                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care sip:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_sip"
                              name="deduplication_no_care_sip"
                              checked={interfaceRequestBody?.deduplication_no_care_sip}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_sip: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>

                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care dip:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_dip"
                              name="deduplication_no_care_dip"
                              checked={interfaceRequestBody?.deduplication_no_care_dip}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_dip: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      </Row>
                      <Row>
                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care sport:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_sport"
                              name="deduplication_no_care_sport"
                              checked={interfaceRequestBody?.deduplication_no_care_sport}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_sport: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>

                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care dport:
                          </label>
                          
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_dport"
                              name="deduplication_no_care_dport"
                              checked={interfaceRequestBody?.deduplication_no_care_dport}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_dport: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care l4:
                          </label>
                          
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_l4"
                              name="deduplication_no_care_l4"
                              checked={interfaceRequestBody?.deduplication_no_care_l4}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_l4: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           no care dscp:
                          </label>
                           <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="deduplication_no_care_dscp"
                              name="deduplication_no_care_dscp"
                              checked={interfaceRequestBody?.deduplication_no_care_dscp}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  deduplication_no_care_dscp: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      </Row>
                      <Row>
                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           pool size:
                          </label>
                          <Field
                          
                          type="text"
                          className="form-control"
                          id="deduplication_pool_size"
                          name="deduplication_pool_size"
                          placeholder="1-4000000"
                          value={interfaceRequestBody?.deduplication_pool_size}
                          onChange={(e) => {
                            setInterfaceRequestBody({
                            ...interfaceRequestBody,
                            deduplication_pool_size: e.target.value,
                            });
                          }}
                          />
                        </div>
                      </Col>

                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           hash table size:
                          </label>
                          <Field
                          
                          type="text"
                          className="form-control"
                          id="deduplication_hash_table_size"
                          name="deduplication_hash_table_size"
                          placeholder="1-1024*1024*8"
                          value={interfaceRequestBody?.deduplication_hash_table_size}
                          onChange={(e) => {
                            setInterfaceRequestBody({
                            ...interfaceRequestBody,
                            deduplication_hash_table_size: e.target.value,
                            });
                          }}
                          />
                        </div>
                      </Col>

                      <Col style={{fontSize:'12px',display:`${(deduplicationconfig == true)? 'block' : 'none'}`}}>
                          <div className="">
                          <label htmlFor="Deduplication_Config" className="form-label">
                           max node num:
                          </label>
                          <Field
                          
                          type="text"
                          className="form-control"
                          id="deduplication_max_node_num"
                          name="deduplication_max_node_num"
                          placeholder="1-33554431"
                          value={interfaceRequestBody?.deduplication_max_node_num}
                          onChange={(e) => {
                            setInterfaceRequestBody({
                            ...interfaceRequestBody,
                            deduplication_max_node_num: e.target.value,
                            });
                          }}
                          />
                        </div>
                      </Col>
                      <Col></Col>
                      </Row>
                      <br></br>
                      <Row  style={{width:'100%',padding:"10px",background:'#f1f1f1'}}>
                    <Col  style={{fontSize:'12px'}}>
                        <div className="mb-3">
                          <label htmlFor="neighbor_discover_flag" className="form-label">
                          Neighbor Discover Flag:
                          </label>
                           <div className="form-check form-switch">
                          <Field
                            type="checkbox"
                            className="form-check-input"
                            id="neighbor_discover_flag"
                            name="neighbor_discover_flag"
                            placeholder="MTU"
                            checked={interfaceRequestBody?.neighbor_discover_flag}
                            onChange={(e) => {
                              handleFieldChange("neighbor_discover_flag", e.target.value);
                            }}
                          />
                          </div>
                        </div>
                      </Col>
                  
                      <Col  style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="mac" className="form-label">
                          MAC:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="mac"
                            name="mac"
                            placeholder="MAC"
                            value={interfaceRequestBody?.mac}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                mac: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
      
                      <Col  style={{fontSize:'12px'}}>
                        <div className="mb-3">
                          <label htmlFor="ipv4_addr" className="form-label">
                          IPV4 Address:
                          </label>
                          <Field
                            type="text"
                            className="form-control"
                            id="ipv4_addr"
                            name="ipv4_addr"
                            placeholder="IPV4 Address"
                            value={interfaceRequestBody?.ipv4_addr}
                            onChange={(e) => {
                              handleFieldChange("ipv4_addr", e.target.value);
                            }}
                          />
                        </div>
                      </Col>
                      <Col  style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="ipv6_addr" className="form-label">
                          IPV6 Address:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="ipv6_addr"
                            name="ipv6_addr"
                            placeholder="IPV6 Address"
                            value={interfaceRequestBody?.ipv6_addr}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                ipv6_addr: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      </Row>
                    
                    <Row  style={{width:'100%',padding:"10px",background:'#f1f1f1'}}>
                      <Col  style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="ipv4_gateway" className="form-label">
                          IPV4 Gateway:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="ipv4_gateway"
                            name="ipv4_gateway"
                            placeholder="IPV4 Gateway"
                            value={interfaceRequestBody?.ipv4_gateway}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                ipv4_gateway: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col  style={{fontSize:'12px'}}>
                        <div className="mb-3">
                          <label htmlFor="ipv6_gateway" className="form-label">
                          IPV6 Gateway:
                          </label>
                          <Field
                            type="text"
                            className="form-control"
                            id="ipv6_gateway"
                            name="ipv6_gateway"
                            placeholder="IPV6 Gateway"
                            value={interfaceRequestBody?.ipv6_gateway}
                            onChange={(e) => {
                              handleFieldChange("ipv6_gateway", e.target.value);
                            }}
                          />
                        </div>
                      </Col>
                      <Col  style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="ipaddr_mask" className="form-label">
                          IP Addr Mask:
                          </label>
                          <Field
                            
                            type="text"
                            className="form-control"
                            id="ipaddr_mask"
                            name="ipaddr_mask"
                            placeholder="IP Addr Mask"
                            value={interfaceRequestBody?.ipaddr_mask}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                ipaddr_mask: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col  style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="arp_send_flag" className="form-label">
                          ARP Send Flag:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="arp_send_flag"
                              name="arp_send_flag"
                              checked={interfaceRequestBody?.arp_send_flag}
                              onChange={(e) => {
                                setInterfaceRequestBody({
                                  ...interfaceRequestBody,
                                  arp_send_flag: e.target.checked,
                                });
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      <Col style={{fontSize:'12px'}}>
                        <div className="">
                          <label htmlFor="port_id" className="form-label">
                          PORT ID:
                          </label>
                          <Field
                            
                            type="number"
                            className="form-control"
                            id="port_id"
                            name="port_id"
                            placeholder=""
                            value={interfaceRequestBody?.port_id}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                port_id: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                    </Row>

                  </Form>                
                  
                )}
              </Formik>





            </Modal.Body>
          </Modal.Body>
          <Modal.Footer>
              <button type="button" className="btn btn-light" onClick={closeModal}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-success"
              onClick={handleSubmit}
            >
              Save
            </button>

          </Modal.Footer>
        </Modal>
      )}
    </>
  );
}

export default SonicInterfaceConfig;
