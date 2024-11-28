import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  Spinner,
  Input,
  FormGroup,
  Label,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Button,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Row,
  Col,
  UncontrolledTooltip
} from "reactstrap";
import Modal from "react-bootstrap/Modal";
import { Formik, Field } from "formik";
import { useFormik } from "formik";
import Loadersm from "../../../../Components/Common/Loadersm";
import { useDispatch, useSelector } from "react-redux";
import { setInterfacesConfigData, getInterfacesConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { Global_Interface_Type } from '../../../../common/globalfields'
import { toast } from "react-toastify";
import { isEmpty } from "lodash";
import { useParams } from "react-router-dom";
import '../Interface/interface.css'
function SonicInterfaceConfig(props) {
  const deviceIpAddress = useParams().id;
  const dispatch = useDispatch();

  const [interfaceRequestBody, setInterfaceRequestBody] = useState({
    deviceId: deviceIpAddress,
    name: props.goldstonemodalProps?.name,
    isUpdate: true,
  });

  const { pro_interfaceLoading, pro_getinterfaceconfig } = useSelector((state) => ({
    pro_interfaceLoading: state?.AdvancedPP_reducer?.pro_interfaceLoading,
    pro_getinterfaceconfig: state?.AdvancedPP_reducer?.pro_getinterfaceconfig,
  }));

  useEffect(() => {

    dispatch(getInterfacesConfigData(deviceIpAddress))

  }, [dispatch]);

  useEffect(() => {
    if (!pro_interfaceLoading) {
      dispatch(getInterfacesConfigData(deviceIpAddress))
    }
  }, [!pro_interfaceLoading]);



  const [updateRuleConfig, setUpdateRuleConfig] = useState(
    pro_getinterfaceconfig['Interface Id'][props.goldstonemodalProps?.name]
  );


  useEffect(() => {
    if (props.goldstonemodalProps?.name) {
      setUpdateRuleConfig(pro_getinterfaceconfig['Interface Id'][props.goldstonemodalProps?.name]);
    } else {
      setUpdateRuleConfig(null);
    }
  }, [props.goldstonemodalProps?.name]);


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
  const handleFieldChange = (fieldName, fieldValue) => {
    setInterfaceRequestBody((prevRequestBody) => ({
      ...prevRequestBody,
      [fieldName]: fieldValue,
    }));
  };

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    const originalInterfaceBody = props.goldstonemodalProps;

    // Create object to track modified fields
    const modifiedFields = {};

    // Compare each field in interfaceRequestBody with original values
    Object.keys(interfaceRequestBody).forEach(key => {
      if (interfaceRequestBody[key] !== originalInterfaceBody[key]) {
        modifiedFields[key] = interfaceRequestBody[key];
      }
    });

    // Construct update payload with only modified fields
    const updatePayload = {
      isUpdate: true,
      deviceId: deviceIpAddress,
      interfaceId: interfaceRequestBody.name,
      // Only include configs that have modified fields
      ...(modifiedFields.alias && { Alias: modifiedFields.alias }),
      ...(modifiedFields.Deduplication_Enable !== undefined && {
        "Deduplication Enable": modifiedFields.Deduplication_Enable ? 1 : 0
      }),
      ...(modifiedFields.Ignore_L5_Node !== undefined && {
        "Ignore L5 Node": modifiedFields.Ignore_L5_Node ? 1 : 0
      }),
      ...(modifiedFields.Interface_Type && {
        "Interface Type": modifiedFields.Interface_Type
      }),
      ...(modifiedFields.Vid_Traf_Identification_Enable !== undefined && {
        "Vid Traf Identification Enable": modifiedFields.Vid_Traf_Identification_Enable ? 1 : 0
      }),

      // Only include nested configs if their fields were modified
      ...(Object.keys(modifiedFields).some(key => key.startsWith('Acl_Rule_Group')) && {
        "Ingress Config": {
          "Acl Rule Group": modifiedFields.Acl_Rule_Group || [],
          "Decode Vxlan Port": [],
          "Default Action ID": modifiedFields.Default_Action_ID || 0,
          "Tuple Mode": modifiedFields.Tuple_Mode || 0
        }
      }),

      ...(Object.keys(modifiedFields).some(key => key.startsWith('Ip_Reass')) && {
        "IP Reass Config": {
          "Ip Reass Cosourcing Drop": modifiedFields.Ip_Reass_Cosourcing_Drop || 0,
          "Ip Reass Layers": modifiedFields.Ip_Reass_Layers || 1,
          "Ip Reass Output Enable": modifiedFields.Ip_Reass_Output_Enable || 1
        }
      }),

      ...(Object.keys(modifiedFields).some(key => key.startsWith('Inner_Enable') || key.startsWith('Outer_Enable')) && {
        "Tcp Reass Config": {
          "Inner Enable": modifiedFields.Inner_Enable === false ? 0 : 1,
          "Outer Enable": modifiedFields.Outer_Enable === false ? 0 : 1
        }
      }),

      ...(Object.keys(modifiedFields).some(key => key.startsWith('Mac_Addrress') || key.startsWith('Server_Ip_List')) && {
        "Tcpip Stack Config": {
          "Mac Addrress": modifiedFields.Mac_Addrress,
          "Server Ip List": modifiedFields.Server_Ip_List || ["10.0.0.14"],
          "Tcpip Stack On": true
        }
      })
    };

    try {
      // Show loading state
      setIsLoading(true);

      // Dispatch update action
      await dispatch(setInterfacesConfigData(updatePayload));

      // Wait for update to complete
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Refresh data
      await dispatch(getInterfacesConfigData(deviceIpAddress));

      // Show success toast
      toast.success("Interface configuration updated successfully", {
        id: "interface-update-success",
        pauseOnFocusLoss: false
      });

      closeModal();
    } catch (error) {
      // Show error toast
      toast.error(error.message || "Failed to update interface configuration", {
        id: "interface-update-error",
        pauseOnFocusLoss: false
      });
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => {
    setInterfaceRequestBody({});
    props.setShowModal(false);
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





  const updateInterfaceData = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: true,
    initialValues: {
    },
    onSubmit: async (values) => {
      console.log(values)
      return;
      var ruleid = String(values.rule_ids)
      delete values.rule_ids;
      const requestParams = {
        "deviceId": deviceIpAddress,
        "isUpdate": true,
        "Interface Id": {
          interface_id: values
        }
      }

      requestParams['Interface Id'][props.goldstonemodalProps?.name] = requestParams['Interface Id']['interface_id']
      delete requestParams['Interface Id']['interface_id'];

      dispatch(setInterfacesConfigData(requestParams))
    },
  });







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

          <form
            className="tablelist-form"
            onSubmit={(e) => {
              e.preventDefault();
              updateInterfaceData.handleSubmit();
              return false;
            }}
            action="#"
          >
            <Modal.Header closeButton>
              <Modal.Title><label className="form-label fw-bold badge fs-4 bg-info">
                <span>{props.goldstonemodalProps?.name}</span>
              </label></Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Modal.Body>


                <Row>
                  <Col md="12">
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Alias
                      </label>
                      <input
                        type="text"
                        id="Alias"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Alias'] !== null ? updateRuleConfig['Alias'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: name"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="Admin Status" className="form-label" style={{ marginBottom: '0px' }}>
                        Admin Status
                      </label>
                      <input
                        type="text"
                        id="Admin Status"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Admin Status'] !== null ? updateRuleConfig['Admin Status'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: "
                      />

                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Interface Type
                      </label>
                      <input
                        type="text"
                        id="Interface Type"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Interface Type'] !== null ? updateRuleConfig['Interface Type'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: normal"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Mac
                      </label>
                      <input
                        type="text"
                        id="Mac"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Mac'] !== null ? updateRuleConfig['Mac'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 00:00:00:00:00:00"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ipv4 Addr
                      </label>
                      <input
                        type="text"
                        id="Ipv4 Addr"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Ipv4 Addr'] !== null ? updateRuleConfig['Ipv4 Addr'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 1.1.1.1"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ipv6 Addr
                      </label>
                      <input
                        type="text"
                        id="Ipv6 Addr"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Ipv6 Addr'] !== null ? updateRuleConfig['Ipv6 Addr'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 2001:0db8:85a3:0000:0000:8a2e:0370:7334"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ipv4 Gateway
                      </label>
                      <input
                        type="text"
                        id="Ipv4 Gateway"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Ipv4 Gateway'] !== null ? updateRuleConfig['Ipv4 Gateway'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 20.4.5.6"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ipv6 Gateway
                      </label>
                      <input
                        type="text"
                        id="Ipv6 Gateway"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Ipv6 Gateway'] !== null ? updateRuleConfig['Ipv6 Gateway'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 2001:0db8:85a3:0000:0000:8a2e:0370:73"
                      />
                    </div>
                    
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Port List
                      </label>
                      <input
                        type="text"
                        id="Port List"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Port List'] !== null ? updateRuleConfig['Port List'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder='Ex: 23,54'
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Port Id
                      </label>
                      <input
                        type="number"
                        id="Port Id"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Port Id'] !== null ? updateRuleConfig['Port Id'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 23"
                      />
                    </div>
                    </Col>
                    <Col md="12">
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Arp Send Flag
                      </label>
                      {/* <input
                        type="number"
                        id="Arp Send Flag"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Arp Send Flag'] !== null ? updateRuleConfig['Arp Send Flag'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 1"
                      /> */}
                       <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Arp Send Flag"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Arp Send Flag'] !== null && updateRuleConfig['Arp Send Flag'] === 1 ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Neighbor Discover Flag
                      </label>
                      {/* <input
                        type="number"
                        id="Neighbor Discover Flag"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Neighbor Discover Flag'] !== null ? updateRuleConfig['Neighbor Discover Flag'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 1"
                      /> */}
                       <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Neighbor Discover Flag"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Neighbor Discover Flag'] !== null && updateRuleConfig['Neighbor Discover Flag'] === 1 ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication Enable
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication Enable"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Enable'] !== null ? updateRuleConfig['Deduplication Enable'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0 or 1"
                      /> */}
                       <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication Enable"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Enable'] !== null && updateRuleConfig['Deduplication Enable'] !== "0" ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ignore L5 Node
                      </label>
                      {/* <input
                        type="text"
                        id="Ignore L5 Node"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Ignore L5 Node'] !== null ? updateRuleConfig['Ignore L5 Node'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Ignore L5 Node"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Ignore L5 Node'] !== null && updateRuleConfig['Ignore L5 Node'] !== "0" ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Vid Traf Identification Enable
                      </label>
                      {/* <input
                        type="text"
                        id="Vid Traf Identification Enable"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Vid Traf Identification Enable'] !== null ? updateRuleConfig['Vid Traf Identification Enable'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Vid Traf Identification Enable"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Vid Traf Identification Enable'] !== null && updateRuleConfig['Vid Traf Identification Enable'] !== "0" ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                  </Col>
                  <h5>IP Reass Config</h5>
                  <Col md="12">
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ip Reass Cosourcing Drop
                      </label>
                      <input
                        type="text"
                        id="Ip Reass Cosourcing Drop"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['IP Reass Config'] !== null ? updateRuleConfig['IP Reass Config']['Ip Reass Cosourcing Drop'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 5"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ip Reass Output Enable
                      </label>
                      {/* <input
                        type="text"
                        id="Ip Reass Output Enable"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['IP Reass Config'] !== null ? updateRuleConfig['IP Reass Config']['Ip Reass Output Enable'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 1"
                      /> */}
                       <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Ip Reass Output Enable"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['IP Reass Config'] !== null && updateRuleConfig['IP Reass Config']['Ip Reass Output Enable'] !== "0" ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ip Reass Layers
                      </label>
                      <input
                        type="text"
                        id="Ip Reass Layers"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['IP Reass Config'] !== null ? updateRuleConfig['IP Reass Config']['Ip Reass Layers'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 7"
                      />
                    </div>
                  </Col>
                  <h5>Ingress Config</h5>
                  <Col md="12">
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Acl Rule Group
                      </label>
                      <input
                        type="text"
                        id="Acl Rule Group"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined ? updateRuleConfig["Ingress Config"]["Acl Rule Group"] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 48"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Decode Vxlan Port
                      </label>
                      <input
                        type="text"
                        id="Decode Vxlan Port"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined ? updateRuleConfig["Ingress Config"]["Decode Vxlan Port"] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 1,2"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Default Action ID
                      </label>
                      <input
                        type="number"
                        id="Default Action ID"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined ? updateRuleConfig["Ingress Config"]["Default Action ID"] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Tuple Mode
                      </label>
                      {/* <input
                        type="number"
                        id="Tuple Mode"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined ? updateRuleConfig["Ingress Config"]["Tuple Mode"] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Tuple Mode"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Ingress Config'] !== null && updateRuleConfig['Ingress Config']["Tuple Mode"] === 1 ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Vlan Access List
                      </label>
                      <input
                        type="text"
                        id="Vlan Access List"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined ? updateRuleConfig["Ingress Config"]["Vlan Access List"] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Rule Group
                      </label>
                      <input
                        type="text"
                        id="Rule Group"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined ? updateRuleConfig["Ingress Config"]["Rule Group"] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Rule To Action
                      </label>
                      <input
                        type="text"
                        id="Rule To Action"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined ? updateRuleConfig["Ingress Config"]["Rule To Action"] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0"
                      />
                    </div>

                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Accept No Vlan
                      </label>
                      {/* <input
                        type="text"
                        id="Accept No Vlan"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined ? updateRuleConfig["Ingress Config"]["Accept No Vlan"] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0"
                      /> */}
                       <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Accept No Vlan"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Ingress Config'] !== null && updateRuleConfig['Ingress Config']['Accept No Vlan'] === "true" ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                  </Col>
                  <Col md="12">
                    <h5>Tcp Encap Config</h5>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Listen Port
                      </label>
                      <input
                        type="number"
                        id="Listen Port"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Tcp Encap Config'] !== null ? updateRuleConfig['Tcp Encap Config']['Listen Port'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 8"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Passthrough Intf
                      </label>
                      <input
                        type="text"
                        id="Passthrough Intf"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Tcp Encap Config'] !== null ? updateRuleConfig['Tcp Encap Config']['Passthrough Intf'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: "
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Passthrough Server Id
                      </label>
                      <input
                        type="number"
                        id="Passthrough Server Id"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Tcp Encap Config'] !== null ? updateRuleConfig['Tcp Encap Config']['Passthrough Server Id'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Server On
                      </label>
                      {/* <input
                        type="text"
                        id="Server On"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Tcp Encap Config'] !== null ? updateRuleConfig['Tcp Encap Config']['Server On'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: True or False"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Server On"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Tcp Encap Config'] !== null && updateRuleConfig['Tcp Encap Config']['Server On'] === true ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                  </Col>
                  <Col md="12">
                    <h5>Tcp Reass Config</h5>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Inner Enable
                      </label>
                      {/* <input
                        type="text"
                        id="Inner Enable"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Tcp Reass Config'] !== null ? updateRuleConfig['Tcp Reass Config']['Inner Enable'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0"
                      /> */}
                       <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Outer Enable"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Tcp Reass Config'] !== null && updateRuleConfig['Tcp Reass Config']['Inner Enable'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Outer Enable
                      </label>
                      {/* <input
                        type="text"
                        id="Outer Enable"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Tcp Reass Config'] !== null ? updateRuleConfig['Tcp Reass Config']['Outer Enable'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Outer Enable"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Tcp Reass Config'] !== null && updateRuleConfig['Tcp Reass Config']['Outer Enable'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                  </Col>
                  <Col md="12">
                    <h5>Tcpip Stack Config</h5>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Mac Addrress
                      </label>
                      <input
                        type="text"
                        id="Mac Addrress"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Tcpip Stack Config'] !== null ? updateRuleConfig['Tcpip Stack Config']['Mac Addrress'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 00:00:00:00:00:00"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Server Ip List
                      </label>
                      <input
                        type="text"
                        id="Server Ip List"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Tcpip Stack Config'] !== null ? updateRuleConfig['Tcpip Stack Config']['Server Ip List'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: val1,val2"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Tcpip Stack On
                      </label>
                      {/* <input
                        type="text"
                        id="Tcpip Stack On"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Tcpip Stack Config'] !== null ? updateRuleConfig['Tcpip Stack Config']['Tcpip Stack On'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: true "
                      /> */}
                       <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Tcpip Stack On"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Tcpip Stack Config'] !== null && updateRuleConfig['Tcpip Stack Config']['Tcpip Stack On'] !== 'true' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                  </Col>
                  <Col md="12">
                    <h5>Deduplication Config</h5>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Depth Offset
                      </label>
                      {/* <input
                        type="text"
                        id="Depth Offset"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Depth Offset'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Depth Offset"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Depth Offset'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care DSCP
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care DSCP"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care DSCP'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care DSCP"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care DSCP'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care Interface
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care Interface"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care Interface'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care Interface"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care Interface'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care L2
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care L2"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care L2'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care L2"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care L2'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care MAC
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care MAC"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care MAC'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care MAC"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care MAC'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care TCP Flag
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care TCP Flag"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care TCP Flag'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care TCP Flag"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care TCP Flag'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care FCS
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care FCS"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care FCS'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care FCS"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care FCS'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care TTL
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care TTL"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care TTL'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care TTL"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care TTL'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care IPID
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care IPID"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care IPID'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care IPID"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care IPID'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care IP
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care IP"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care IP'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care IP"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care IP'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care SMAC
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care SMAC"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care SMAC'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care SMAC"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care SMAC'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care DMAC
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care DMAC"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care DMAC'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care DMAC"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care DMAC'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care SIP
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care SIP"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care SIP'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care SIP"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care SIP'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care DIP
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care DIP"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care DIP'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care DIP"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care DIP'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care Sport
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care Sport"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care Sport'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care Sport"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care Sport'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care Dport
                      </label>
                      {/* <input
                        type="text"
                        id="Deduplication No Care Dport"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication No Care Dport'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex:  0 or 1"
                      /> */}
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care Dport"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care SMAC'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication No Care L4
                      </label>
                      <FormGroup>
                        <div className="form-check form-switch form-sm">
                          <Input
                            type="checkbox"
                            className="form-check-input"
                            id="Deduplication No Care L4"
                            defaultChecked={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null && updateRuleConfig['Deduplication Config']['Deduplication No Care L4'] !== '0' ? true : false}
                            onChange={updateInterfaceData.handleChange}
                          />
                        </div>
                      </FormGroup>
                    </div>
                    </Col>
                    <Col md="12">
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication Max Timer Out
                      </label>
                      <input
                        type="text"
                        id="Deduplication Max Timer Out"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication Max Timer Out'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 100"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication Pool Size
                      </label>
                      <input
                        type="text"
                        id="Deduplication Pool Size"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication Pool Size'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 100"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication Hash Table Size
                      </label>
                      <input
                        type="text"
                        id="Deduplication Hash Table Size"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication Hash Table Size'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 100"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Deduplication Max Node Num
                      </label>
                      <input
                        type="text"
                        id="Deduplication Max Node Num"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig['Deduplication Config'] !== null ? updateRuleConfig['Deduplication Config']['Deduplication Max Node Num'] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 100"
                      />
                    </div>
                  </Col>
                  <h5>Egress Config</h5>
                  <Col md="12">
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Add Vlan Id
                      </label>
                      <input
                        type="text"
                        id="Add Vlan Id"
                        className="form-control  form-control-sm"
                        defaultValue={updateRuleConfig !== undefined && updateRuleConfig["Egress Config"] !== null ? updateRuleConfig["Egress Config"]["Add Vlan Id"] : ""}
                        onChange={updateInterfaceData.handleChange}
                        onBlur={updateInterfaceData.handleBlur}
                        placeholder="Ex: 48"
                      />
                    </div>
                  </Col>
                </Row>




              </Modal.Body>
            </Modal.Body>
            <Modal.Footer>
              <button type="button" className="btn btn-sm btn-light" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" className="btn btn-sm btn-success" id="add-btn">
                Update Interface
              </button>
              {/* <button
              type="button"
              className="btn btn-success"
              onClick={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <span>
                  <i className="ri-loader-4-line animate-spin mr-2" /> Saving...
                </span>
              ) : (
                <span>
                  <i className="ri-save-line mr-2" /> Save
                </span>
              )}
            </button> */}

            </Modal.Footer>
          </form>
        </Modal>
      )}
    </>
  );
}

export default SonicInterfaceConfig;
