import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { MultiSelect } from "react-multi-select-component";
import { useFormik } from "formik";
import Loadersm from "../../../../Components/Common/Loadersm";
import { Global_Interface_Type, Global_Erspan_Type, Global_Basic_Action } from "../../../../common/globalfields"
import ACLMaplist from "./ACLMaplist";
import ActionGroupForm from "./ActionGroupForm";
import ActionCreate from "./ActionCreate"
import { FaEdit, FaEye, FaTrashAlt } from "react-icons/fa";
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Select from 'react-select';
import { GET_ELAG_STATS, CLEAR_ELAG_STATS } from '../../../../helpers/url_helper';
import axios from 'axios';
import {
  Spinner,
  Input,
  FormGroup,
  Label,
  ModalFooter,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Row,
  Col,
  ModalHeader,
  ModalBody,
  UncontrolledTooltip
} from "reactstrap";
import { useParams } from "react-router-dom";

import { IoMdClose } from "react-icons/io";
import { getActionData, deleteActionData, getSflowConfigData, createActionData } from "../../../../store/AdvancedPacketBroker/action";

import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { CardTitle, Modal, CardText, Button, Card, CardBody, CardHeader, CardLink } from "reactstrap";


const ActionConfiguration = () => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;

  const [selectedFromOptions, setSelectedFromOptions] = useState(null);

  const [createMapformData, setCreateMapFormData] = useState({
    deviceId: deviceIpAddress,
    mapId: '',
    description: '',
    isUpdate: false,
  });
  const [modal_list, setmodal_list] = useState(false);
  const tog_list = () => {
    setmodal_list(!modal_list);
  };

  const [modal_list2, setmodal_list2] = useState(false);
  const tog_list2 = () => {
    setmodal_list2(!modal_list2);
  };

  const { pro_actionLoading, pro_getactiondata, pro_getsflowconfig } = useSelector((state) => ({
    pro_actionLoading: state?.AdvancedPP_reducer?.pro_actionLoading,
    pro_getactiondata: state?.AdvancedPP_reducer?.pro_getactiondata,
    pro_getsflowconfig: state?.AdvancedPP_reducer?.pro_getsflowconfig
  }));

  useEffect(() => {
    dispatch(getActionData({ "deviceId": deviceIpAddress }));
    dispatch(getSflowConfigData(deviceIpAddress))
  }, [deviceIpAddress]);


  const transformInputToOutput = (inputData) => {
    return Object.keys(inputData !== undefined ? inputData : {}).map(key => ({
      value: key,
      label: key
    }));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(GET_ELAG_STATS, { deviceId: deviceIpAddress });

        //setSelectedElag(response.Id); // Update the state with the fetched data
        setSelectedFromOptions(response !== undefined && response !== null && !Array.isArray(response) ? response.Id : {})
      } catch (error) {
        console.log('Error fetching data');
      } finally {
        console.log('done');
      }
    };

    fetchData();
    setSelectedFromOptions(transformInputToOutput(pro_getsflowconfig["Interface Id"]))
  }, [dispatch]);

  useEffect(() => {
    if (!pro_actionLoading) {
      dispatch(getActionData({ "deviceId": deviceIpAddress }));
    }

  }, [!pro_actionLoading]);



  // Example data for the select options
  const optionsData = [
    { id: 'option1', label: 'Option 1' },
    { id: 'option2', label: 'Option 2' },
    { id: 'option3', label: 'Option 3' },
    { id: 'option4', label: 'Option 4' },
    { id: 'option5', label: 'Option 5' }
  ];

  // State to hold the selected options
  const [selectedOptions, setSelectedOptions] = useState([]);

  // Handler for when the selection changes
  // const handleSelectChange = (event) => {
  //   const options = event.target.selectedOptions;
  //   const selectedValues = Array.from(options).map(option => option.value);
  //   setSelectedOptions(selectedValues);
  // };



  const options = transformInputToOutput(pro_getsflowconfig["Interface Id"])

  const [selected, setSelected] = useState([]);
  const [selectedElag, setSelectedElag] = useState([]);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(GET_ELAG_STATS, { deviceId: deviceIpAddress });

        //setSelectedElag(response.Id); // Update the state with the fetched data
        //setSelectedFromOptions(response !== undefined && response !== null && !Array.isArray(response)? response.Id : {})
      } catch (error) {
        console.log('Error fetching data');
      } finally {
        console.log('done');
      }
    };

    fetchData();
  }, []);



  //  ACL Group


  // ACL Group end



  const handleDelete = (groupid) => {

    dispatch(deleteActionData({
      "deviceId": deviceIpAddress,
      "id": parseInt(groupid)
    }))
  }







  const createNewAction = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
    },
    onSubmit: async (values) => {
      console.log(values)

      const basic_action = {}; ["Type", "Interfaces", "Load Balance Mode", "Load Balance Weight"].forEach(param => { if (param in values) { basic_action[param] = values[param]; } });
      const add_mac_tag = {}; ["Mac Tag Port Type","Mac Tag Region","Mac Tag Small Province","Mac Tag Big Province"].forEach(param => { if (param in values) { add_mac_tag[param] = values[param]; } });
      const sample_output = {}; ["Sample Output Interval Base","Sample Output Interval Start","Sample Output Interval End"].forEach(param => { if (param in values) { sample_output[param] = values[param]; } });
      const refill_dmac_hash = {}; ["HashModulus","IpLen","FillZeroEnable"].forEach(param => { if (param in values) { refill_dmac_hash[param] = values[param]; } });
      const desensitization = {}; ["DesensitizationSelectMode","DesensitizationFrom","DesensitizationTo","DesensitizationRegex","DesensitizationSetHex"].forEach(param => { if (param in values) { desensitization[param] = values[param]; } });
      const gre_encapsulation = {}; ["GreDmac","GreDip"].forEach(param => { if (param in values) { gre_encapsulation[param] = values[param]; } });
      const remove_tunnel_header_gre = {}; ["RemoveTunnelHeaderGreUpdateCrc"].forEach(param => { if (param in values) { remove_tunnel_header_gre[param] = values[param]; } });
      const remove_tunnel_header_vlan = {}; ["VlanLayers"].forEach(param => { if (param in values) { remove_tunnel_header_vlan[param] = values[param]; } });
      const remove_tunnel_header_vxlan = {}; ["vxlanLayers"].forEach(param => { if (param in values) { remove_tunnel_header_vxlan[param] = values[param]; } });
      const remove_tunnel_header_mpls = {}; ["mplsLayers"].forEach(param => { if (param in values) { remove_tunnel_header_mpls[param] = values[param]; } });
      const vxlan_encapsulation = {}; ["vxlanDmac","vxlanDip","vxlanDport","vxlanVni","vxlanDscp"].forEach(param => { if (param in values) { vxlan_encapsulation[param] = values[param]; } });
      const slice = {}; ["sliceBytes","sliceType","sliceFlagUpdate"].forEach(param => { if (param in values) { slice[param] = values[param]; } });
      const time_stamping = {}; [""].forEach(param => { if (param in values) { time_stamping[param] = values[param]; } });
      const designated_strip = {}; ["stripTypeOfOffset","stripOffset","stripLength"].forEach(param => { if (param in values) { designated_strip[param] = values[param]; } });
      const add_vlan = {}; ["Vlan Load Balance Mode","Load Balance Weight","Vlans"].forEach(param => { if (param in values) { add_vlan[param] = values[param]; } });
      const add_tenant_tag = {}; ["TenantVni","TenantId"].forEach(param => { if (param in values) { add_tenant_tag[param] = values[param]; } });
      const erspan_encapsulation = {}; ["Erspan Dmac","Erspan Dip","Erspan Type","Erspan Dscp","Erspan Session Id"].forEach(param => { if (param in values) { erspan_encapsulation[param] = values[param]; } });
     
      var interfaceLists = selected.map(item => item.value)
      if(interfaceLists.length >0){
        basic_action["Interfaces"] = interfaceLists
      }
      const requestParams = {
        "deviceId": deviceIpAddress,
        "isUpdate": false,
        "Id": {}
      }


      requestParams["Id"][values.actionid] = {"Basic Action":basic_action}
      console.log(requestParams)

      dispatch(createActionData(requestParams))

    },
  });


  const handleAction = (key) => {
    console.log(key)
  }




  const updateAction = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
    },
    onSubmit: async (values) => {
      console.log(values)

      const basic_action = {}; ["Type", "Interfaces", "Load Balance Mode", "Load Balance Weight"].forEach(param => { if (param in values) { basic_action[param] = values[param]; } });
      const add_mac_tag = {}; ["Mac Tag Port Type","Mac Tag Region","Mac Tag Small Province","Mac Tag Big Province"].forEach(param => { if (param in values) { add_mac_tag[param] = values[param]; } });
      const sample_output = {}; ["Sample Output Interval Base","Sample Output Interval Start","Sample Output Interval End"].forEach(param => { if (param in values) { sample_output[param] = values[param]; } });
      const refill_dmac_hash = {}; ["HashModulus","IpLen","FillZeroEnable"].forEach(param => { if (param in values) { refill_dmac_hash[param] = values[param]; } });
      const desensitization = {}; ["DesensitizationSelectMode","DesensitizationFrom","DesensitizationTo","DesensitizationRegex","DesensitizationSetHex"].forEach(param => { if (param in values) { desensitization[param] = values[param]; } });
      const gre_encapsulation = {}; ["GreDmac","GreDip"].forEach(param => { if (param in values) { gre_encapsulation[param] = values[param]; } });
      const remove_tunnel_header_gre = {}; ["RemoveTunnelHeaderGreUpdateCrc"].forEach(param => { if (param in values) { remove_tunnel_header_gre[param] = values[param]; } });
      const remove_tunnel_header_vlan = {}; ["VlanLayers"].forEach(param => { if (param in values) { remove_tunnel_header_vlan[param] = values[param]; } });
      const remove_tunnel_header_vxlan = {}; ["vxlanLayers"].forEach(param => { if (param in values) { remove_tunnel_header_vxlan[param] = values[param]; } });
      const remove_tunnel_header_mpls = {}; ["mplsLayers"].forEach(param => { if (param in values) { remove_tunnel_header_mpls[param] = values[param]; } });
      const vxlan_encapsulation = {}; ["vxlanDmac","vxlanDip","vxlanDport","vxlanVni","vxlanDscp"].forEach(param => { if (param in values) { vxlan_encapsulation[param] = values[param]; } });
      const slice = {}; ["sliceBytes","sliceType","sliceFlagUpdate"].forEach(param => { if (param in values) { slice[param] = values[param]; } });
      const time_stamping = {}; [""].forEach(param => { if (param in values) { time_stamping[param] = values[param]; } });
      const designated_strip = {}; ["stripTypeOfOffset","stripOffset","stripLength"].forEach(param => { if (param in values) { designated_strip[param] = values[param]; } });
      const add_vlan = {}; ["Vlan Load Balance Mode","Load Balance Weight","Vlans"].forEach(param => { if (param in values) { add_vlan[param] = values[param]; } });
      const add_tenant_tag = {}; ["TenantVni","TenantId"].forEach(param => { if (param in values) { add_tenant_tag[param] = values[param]; } });
      const erspan_encapsulation = {}; ["Erspan Dmac","Erspan Dip","Erspan Type","Erspan Dscp","Erspan Session Id"].forEach(param => { if (param in values) { erspan_encapsulation[param] = values[param]; } });
     
      var interfaceLists = selected.map(item => item.value)
      if(interfaceLists.length >0){
        basic_action["Interfaces"] = interfaceLists
      }
      const requestParams = {
        "deviceId": deviceIpAddress,
        "isUpdate": false,
        "Id": {}
      }


      requestParams["Id"][values.actionid] = {"Basic Action":basic_action}
      console.log(requestParams)

      //dispatch(createActionData(requestParams))

    },
  });




  return (
    <React.Fragment>
      <div style={{ padding: '10px' }}>
        <div style={{ display: 'ruby' }}>


          {!Array.isArray(pro_getactiondata) ?
            Object.keys(pro_getactiondata['Id']).map((key, value, index) => (
              <Card
                style={{
                  width: '14rem',
                  borderRadius: '0px',
                  marginTop: '3px',
                  marginBottom: '3px',
                  marginRight: '6px'
                }}
                key={index}
              >
                <CardHeader
                  style={{
                    minHeight: '36px'
                  }}>
                  <CardTitle tag="h5" style={{ margin: '0px' }}>
                    Action : {key}
                    <div className="d-flex justify-content-end  fs-14" style={{ position: "absolute", right: "30px", top: "0px" }}>
                      <button
                        className="btn p-1 text-success"
                      onClick={() => handleAction(key)}
                      >
                        <FaEdit />
                      </button></div>
                    <div className="d-flex justify-content-end  fs-14" style={{ position: "absolute", right: "4px", top: "0px" }}>
                      <button
                        className="btn p-1 text-danger"
                        onClick={() => handleDelete(key)}
                      >
                        <FaTrashAlt />
                      </button></div>
                  </CardTitle>
                  <div className="d-flex justify-content-end  fs-14" style={{ position: "absolute", right: "20px" }}>

                  </div>
                </CardHeader>
                <CardBody>
                  <CardText>
                    <b>Interfaces:</b> {pro_getactiondata['Id'][key]['Basic Action'] != undefined ? Object.values(pro_getactiondata['Id'][key]['Basic Action']["Interfaces"]).map(function (value) {
                      return value + ",";
                    }) : ''}
                  </CardText>
                </CardBody>
              </Card>
            ))
            : ''
          }

       </div>
      </div>




      {/* create new action form */}

      <button onClick={() => setmodal_list(true)}>create</button>


      <>

        <Modal
          isOpen={modal_list}
          toggle={() => {
            tog_list();
          }}
          centered
          size="xl"
        >
          <ModalHeader
            className="bg-light p-3"
            toggle={() => {
              tog_list();
            }}
          >
            Create Action
          </ModalHeader>
          <form
            className="tablelist-form"
            onSubmit={(e) => {
              e.preventDefault();
              createNewAction.handleSubmit();
              return false;
            }}
            action="#"
          >
            <ModalBody>

              <Row>
                <h5>Basic Action</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="actionid" className="form-label" style={{ marginBottom: '0px' }}>
                      Action ID
                    </label>
                    <input
                      type="number"
                      id="actionid"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: number"
                      required
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Type" className="form-label" style={{ marginBottom: '0px' }}>
                      Type
                    </label>
                    <select
                      className="form-select form-select-sm"
                      data-trigger
                      name="Type"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      id="Type"
                    >
                      <option value="">Select Interface Type</option>
                      {Global_Interface_Type.map((type, index) => (
                        <option key={index} value={type}>{type}</option>
                      ))}
                    </select>

                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Admin Status" className="form-label" style={{ marginBottom: '0px' }}>
                      Interfaces
                    </label>

                    <MultiSelect
                      options={options}
                      value={selected}
                      onChange={setSelected}
                      labelledBy={"Select"}
                      isCreatable={true}
                    />





                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Load Balance Mode" className="form-label" style={{ marginBottom: '0px' }}>
                      Load Balance Mode
                    </label>
                    <input
                      type="text"
                      id="Load Balance Mode"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: wrr"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                      Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Load Balance Weight"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 2:!"
                    />
                  </div>
                </Col>
                <h5>Additional Action</h5>
                <h5>Erspan Encapsulation</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Encapsulation Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Erspan Encapsulation Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Dmac" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Dmac
                    </label>
                    <input
                      type="text"
                      id="Erspan Dmac"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 66:55:55:55:55:55"
                    />

                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Dip" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Dip
                    </label>
                    <input
                      type="text"
                      id="Erspan Dip"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 192.168.1.100"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Type" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Type
                    </label>
                    <select
                      className="form-select form-select-sm"
                      data-trigger
                      name="Erspan Type"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      id="Erspan Type"
                    >
                      <option value="">Select Erspan Type</option>
                      {Global_Erspan_Type.map((type, index) => (
                        <option key={index} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Dscp" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Dscp
                    </label>
                    <input
                      type="number"
                      id="Erspan Dscp"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-63"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Session Id" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Session Id
                    </label>
                    <input
                      type="number"
                      id="Erspan Session Id"
                      className="form-control form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1023"
                    />
                  </div>
                </Col>

                <h5>Add Tenant Tag</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    {/* <input
                      type="text"
                      id="Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    /> */}
                    <FormGroup>
                      <div className="form-check form-switch form-sm">
                        <Input
                          type="checkbox"
                          className="form-check-input"
                          id="Add Tenant Tag Switch"
                          defaultChecked={false}
                          onChange={createNewAction.handleChange}
                        />
                      </div>
                    </FormGroup>
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="TenantVni" className="form-label" style={{ marginBottom: '0px' }}>
                      TenantVni
                    </label>
                    <input
                      type="number"
                      id="TenantVni"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      defaultValue={0}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-16777215"
                    />

                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="TenantId" className="form-label" style={{ marginBottom: '0px' }}>
                      TenantId
                    </label>
                    <input
                      type="text"
                      id="TenantId"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                </Col>
                <h5>Add VLAN</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Add VLAN Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <FormGroup>
                      <div className="form-check form-switch form-sm">
                        <Input
                          type="checkbox"
                          className="form-check-input"
                          id="Add VLAN Switch"
                          defaultChecked={false}
                          onChange={createNewAction.handleChange}
                        />
                      </div>
                    </FormGroup>
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Vlan Load Balance Mode" className="form-label" style={{ marginBottom: '0px' }}>
                      Vlan Load Balance Mode
                    </label>
                    <input
                      type="text"
                      id="Vlan Load Balance Mode"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: "
                    />

                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Load Balance Weight" className="form-label" style={{ marginBottom: '0px' }}>
                      Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Load Balance Weight"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: normal"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Vlans" className="form-label" style={{ marginBottom: '0px' }}>
                      Vlans
                    </label>
                    <input
                      type="text"
                      id="Vlans"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-4096 (multiple value by ,)"
                    />
                  </div>
                </Col>






                <h5>Designated Strip</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Designated Strip Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Designated Strip Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="stripTypeOfOffset" className="form-label" style={{ marginBottom: '0px' }}>
                      stripTypeOfOffset
                    </label>
                    <input
                      type="text"
                      id="stripTypeOfOffset"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: "
                    />

                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="stripOffset" className="form-label" style={{ marginBottom: '0px' }}>
                      stripOffset
                    </label>
                    <input
                      type="number"
                      id="stripOffset"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 23"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="stripLength" className="form-label" style={{ marginBottom: '0px' }}>
                      stripLength
                    </label>
                    <input
                      type="number"
                      id="stripLength"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 34"
                    />
                  </div>
                </Col>





                <h5>Time Stamping</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    {/* <input
                      type="text"
                      id="Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    /> */}
                    <FormGroup>
                      <div className="form-check form-switch form-sm">
                        <Input
                          type="checkbox"
                          className="form-check-input"
                          id="Time Stamping Tuple Mode"
                          defaultChecked={false}
                          onChange={createNewAction.handleChange}
                        />
                      </div>
                    </FormGroup>
                  </div>
                </Col>




                <h5>Slice</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Slice Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Slice Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="sliceBytes" className="form-label" style={{ marginBottom: '0px' }}>
                      sliceBytes
                    </label>
                    <input
                      type="number"
                      id="sliceBytes"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 40-1550"
                    />
                  </div>

                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="sliceType" className="form-label" style={{ marginBottom: '0px' }}>
                      sliceType
                    </label>
                    <input
                      type="text"
                      id="sliceType"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="sliceFlagUpdate" className="form-label" style={{ marginBottom: '0px' }}>
                      sliceFlagUpdate
                    </label>
                    <input
                      type="number"
                      id="sliceFlagUpdate"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0"
                    />
                  </div>
                </Col>




                <h5>VXLAN Encapsulation</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="VXLAN Encapsulation Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="VXLAN Encapsulation Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanDmac" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDmac
                    </label>
                    <input
                      type="text"
                      id="vxlanDmac"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanDip" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDip
                    </label>
                    <input
                      type="text"
                      id="vxlanDip"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanDport" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDport
                    </label>
                    <input
                      type="text"
                      id="vxlanDport"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanVni" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanVni
                    </label>
                    <input
                      type="number"
                      id="vxlanVni"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-16777215"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanDscp" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDscp
                    </label>
                    <input
                      type="number"
                      id="vxlanDscp"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-63"
                    />
                  </div>
                </Col>




                <h5>Remove Tunnel Header MPLS</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="mplsLayers" className="form-label" style={{ marginBottom: '0px' }}>
                      mplsLayers
                    </label>
                    <input
                      type="text"
                      id="mplsLayers"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0,0,0,0"
                    />
                  </div>

                </Col>




                <h5>Remove Tunnel Header VXLAN</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Remove Tunnel Header VXLAN Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Remove Tunnel Header VXLAN Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanLayers" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanLayers
                    </label>
                    <input
                      type="text"
                      id="vxlanLayers"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0,0"
                    />
                  </div>

                </Col>



                <h5>Remove Tunnel Header VLAN</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Remove Tunnel Header VLAN Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Remove Tunnel Header VLAN Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="VlanLayers" className="form-label" style={{ marginBottom: '0px' }}>
                      VlanLayers
                    </label>
                    <input
                      type="text"
                      id="VlanLayers"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                </Col>


                <h5>Remove Tunnel Header GRE</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Remove Tunnel Header GRE Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Remove Tunnel Header GRE Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="RemoveTunnelHeaderGreUpdateCrc" className="form-label" style={{ marginBottom: '0px' }}>
                      RemoveTunnelHeaderGreUpdateCrc
                    </label>
                    <input
                      type="number"
                      id="RemoveTunnelHeaderGreUpdateCrc"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                </Col>



                <h5>GRE Encapsulation</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="GRE Encapsulation Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="GRE Encapsulation Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="GreDmac" className="form-label" style={{ marginBottom: '0px' }}>
                      GreDmac
                    </label>
                    <input
                      type="text"
                      id="GreDmac"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="GreDip" className="form-label" style={{ marginBottom: '0px' }}>
                      GreDip
                    </label>
                    <input
                      type="text"
                      id="GreDip"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                </Col>



                <h5>Desensitization</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Desensitization Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Desensitization Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="DesensitizationSelectMode" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationSelectMode
                    </label>

                    <select
                      className="form-select form-select-sm"
                      data-trigger
                      name="DesensitizationSelectMode"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      id="DesensitizationSelectMode"
                    >
                      <option value="">Select Interface Type</option>
                      <option value="keyword">keyword</option>
                      <option value="customize">customize</option>
                    </select>
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="GreDip" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationFrom
                    </label>
                    <input
                      type="number"
                      id="DesensitizationFrom"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 32768 - 32767"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="DesensitizationTo" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationTo
                    </label>
                    <input
                      type="number"
                      id="DesensitizationTo"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-65535"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="DesensitizationRegex" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationRegex
                    </label>
                    <input
                      type="text"
                      id="DesensitizationRegex"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: aaa,bbb"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="DesensitizationSetHex" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationSetHex
                    </label>
                    <input
                      type="number"
                      id="DesensitizationSetHex"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-255"
                    />
                  </div>
                </Col>



                <h5>Refill DMAC Hash</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Refill DMAC Hash Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Refill DMAC Hash Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="HashModulus" className="form-label" style={{ marginBottom: '0px' }}>
                      HashModulus
                    </label>
                    <input
                      type="number"
                      id="HashModulus"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 1-65535"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="IpLen" className="form-label" style={{ marginBottom: '0px' }}>
                      IpLen
                    </label>
                    <input
                      type="number"
                      id="IpLen"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 1-4"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="FillZeroEnable" className="form-label" style={{ marginBottom: '0px' }}>
                      FillZeroEnable
                    </label>
                    <input
                      type="number"
                      id="FillZeroEnable"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                </Col>






                <h5>Sample Output</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Sample Output Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Sample Output Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Sample Output Interval Base" className="form-label" style={{ marginBottom: '0px' }}>
                      Sample Output Interval Base
                    </label>
                    <input
                      type="number"
                      id="Sample Output Interval Base"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-65535"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Sample Output Interval Start" className="form-label" style={{ marginBottom: '0px' }}>
                      Sample Output Interval Start
                    </label>
                    <input
                      type="number"
                      id="Sample Output Interval Start"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-655355"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Sample Output Interval End" className="form-label" style={{ marginBottom: '0px' }}>
                      Sample Output Interval End
                    </label>
                    <input
                      type="number"
                      id="Sample Output Interval End"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-65535"
                    />
                  </div>
                </Col>




                <h5>Add MAC Tag</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Add MAC Tag Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Add MAC Tag Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Mac Tag Port Type" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Port Type
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Port Type"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 66"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Mac Tag Region" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Region
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Region"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 66"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Mac Tag Small Province" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Small Province
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Small Province"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 77"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Mac Tag Big Province" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Big Province
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Big Province"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 66"
                    />
                  </div>
                </Col>




              </Row>

            </ModalBody>
            <ModalFooter>
              <div className="hstack gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setmodal_list(false)}
                >
                  Close
                </button>
                <button type="submit" className="btn btn-success">submit</button>
                {/* <button type="submit" className="btn btn-success" id="add-btn" disabled={cliuserLoading}>
                {cliuserLoading ? (
                  <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                ) : null}
                {cliuserLoading ? 'Adding...' : 'Add New User'}
              </button> */}
              </div>
            </ModalFooter>
          </form>
        </Modal>
      </>
































      {/* update action form */}

      <button onClick={() => setmodal_list2(true)}>update</button>


      <>

        <Modal
          isOpen={modal_list2}
          toggle={() => {
            tog_list2();
          }}
          centered
          size="xl"
        >
          <ModalHeader
            className="bg-light p-3"
            toggle={() => {
              tog_list2();
            }}
          >
            Update Action
          </ModalHeader>
          <form
            className="tablelist-form"
            onSubmit={(e) => {
              e.preventDefault();
              updateAction.handleSubmit();
              return false;
            }}
            action="#"
          >
            <ModalBody>

              <Row>
                <h5>Basic Action</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="actionid" className="form-label" style={{ marginBottom: '0px' }}>
                      Action ID
                    </label>
                    <input
                      type="number"
                      id="actionid"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: number"
                      required
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Type" className="form-label" style={{ marginBottom: '0px' }}>
                      Type
                    </label>
                    <select
                      className="form-select form-select-sm"
                      data-trigger
                      name="Type"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      id="Type"
                    >
                      <option value="">Select Interface Type</option>
                      {Global_Interface_Type.map((type, index) => (
                        <option key={index} value={type}>{type}</option>
                      ))}
                    </select>

                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Admin Status" className="form-label" style={{ marginBottom: '0px' }}>
                      Interfaces
                    </label>

                    <MultiSelect
                      options={options}
                      value={selected}
                      onChange={setSelected}
                      labelledBy={"Select"}
                      isCreatable={true}
                    />





                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Load Balance Mode" className="form-label" style={{ marginBottom: '0px' }}>
                      Load Balance Mode
                    </label>
                    <input
                      type="text"
                      id="Load Balance Mode"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: wrr"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                      Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Load Balance Weight"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 2:!"
                    />
                  </div>
                </Col>
                <h5>Additional Action</h5>
                <h5>Erspan Encapsulation</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Encapsulation Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Erspan Encapsulation Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Dmac" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Dmac
                    </label>
                    <input
                      type="text"
                      id="Erspan Dmac"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66:55:55:55:55:55"
                    />

                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Dip" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Dip
                    </label>
                    <input
                      type="text"
                      id="Erspan Dip"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 192.168.1.100"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Type" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Type
                    </label>
                    <select
                      className="form-select form-select-sm"
                      data-trigger
                      name="Erspan Type"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      id="Erspan Type"
                    >
                      <option value="">Select Erspan Type</option>
                      {Global_Erspan_Type.map((type, index) => (
                        <option key={index} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Dscp" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Dscp
                    </label>
                    <input
                      type="number"
                      id="Erspan Dscp"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-63"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Erspan Session Id" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Session Id
                    </label>
                    <input
                      type="number"
                      id="Erspan Session Id"
                      className="form-control form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1023"
                    />
                  </div>
                </Col>

                <h5>Add Tenant Tag</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    {/* <input
                      type="text"
                      id="Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    /> */}
                    <FormGroup>
                      <div className="form-check form-switch form-sm">
                        <Input
                          type="checkbox"
                          className="form-check-input"
                          id="Add Tenant Tag Switch"
                          defaultChecked={false}
                          onChange={updateAction.handleChange}
                        />
                      </div>
                    </FormGroup>
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="TenantVni" className="form-label" style={{ marginBottom: '0px' }}>
                      TenantVni
                    </label>
                    <input
                      type="number"
                      id="TenantVni"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      defaultValue={0}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-16777215"
                    />

                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="TenantId" className="form-label" style={{ marginBottom: '0px' }}>
                      TenantId
                    </label>
                    <input
                      type="text"
                      id="TenantId"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                </Col>
                <h5>Add VLAN</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Add VLAN Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <FormGroup>
                      <div className="form-check form-switch form-sm">
                        <Input
                          type="checkbox"
                          className="form-check-input"
                          id="Add VLAN Switch"
                          defaultChecked={false}
                          onChange={updateAction.handleChange}
                        />
                      </div>
                    </FormGroup>
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Vlan Load Balance Mode" className="form-label" style={{ marginBottom: '0px' }}>
                      Vlan Load Balance Mode
                    </label>
                    <input
                      type="text"
                      id="Vlan Load Balance Mode"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: "
                    />

                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Load Balance Weight" className="form-label" style={{ marginBottom: '0px' }}>
                      Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Load Balance Weight"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: normal"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Vlans" className="form-label" style={{ marginBottom: '0px' }}>
                      Vlans
                    </label>
                    <input
                      type="text"
                      id="Vlans"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-4096 (multiple value by ,)"
                    />
                  </div>
                </Col>






                <h5>Designated Strip</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Designated Strip Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Designated Strip Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="stripTypeOfOffset" className="form-label" style={{ marginBottom: '0px' }}>
                      stripTypeOfOffset
                    </label>
                    <input
                      type="text"
                      id="stripTypeOfOffset"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: "
                    />

                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="stripOffset" className="form-label" style={{ marginBottom: '0px' }}>
                      stripOffset
                    </label>
                    <input
                      type="number"
                      id="stripOffset"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 23"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="stripLength" className="form-label" style={{ marginBottom: '0px' }}>
                      stripLength
                    </label>
                    <input
                      type="number"
                      id="stripLength"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 34"
                    />
                  </div>
                </Col>





                <h5>Time Stamping</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    {/* <input
                      type="text"
                      id="Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: name"
                    /> */}
                    <FormGroup>
                      <div className="form-check form-switch form-sm">
                        <Input
                          type="checkbox"
                          className="form-check-input"
                          id="Time Stamping Tuple Mode"
                          defaultChecked={false}
                          onChange={updateAction.handleChange}
                        />
                      </div>
                    </FormGroup>
                  </div>
                </Col>




                <h5>Slice</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Slice Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Slice Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="sliceBytes" className="form-label" style={{ marginBottom: '0px' }}>
                      sliceBytes
                    </label>
                    <input
                      type="number"
                      id="sliceBytes"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 40-1550"
                    />
                  </div>

                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="sliceType" className="form-label" style={{ marginBottom: '0px' }}>
                      sliceType
                    </label>
                    <input
                      type="text"
                      id="sliceType"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="sliceFlagUpdate" className="form-label" style={{ marginBottom: '0px' }}>
                      sliceFlagUpdate
                    </label>
                    <input
                      type="number"
                      id="sliceFlagUpdate"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0"
                    />
                  </div>
                </Col>




                <h5>VXLAN Encapsulation</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="VXLAN Encapsulation Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="VXLAN Encapsulation Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanDmac" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDmac
                    </label>
                    <input
                      type="text"
                      id="vxlanDmac"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanDip" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDip
                    </label>
                    <input
                      type="text"
                      id="vxlanDip"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanDport" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDport
                    </label>
                    <input
                      type="text"
                      id="vxlanDport"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanVni" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanVni
                    </label>
                    <input
                      type="number"
                      id="vxlanVni"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-16777215"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanDscp" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDscp
                    </label>
                    <input
                      type="number"
                      id="vxlanDscp"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-63"
                    />
                  </div>
                </Col>




                <h5>Remove Tunnel Header MPLS</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="mplsLayers" className="form-label" style={{ marginBottom: '0px' }}>
                      mplsLayers
                    </label>
                    <input
                      type="text"
                      id="mplsLayers"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0,0,0,0"
                    />
                  </div>

                </Col>




                <h5>Remove Tunnel Header VXLAN</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Remove Tunnel Header VXLAN Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Remove Tunnel Header VXLAN Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="vxlanLayers" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanLayers
                    </label>
                    <input
                      type="text"
                      id="vxlanLayers"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0,0"
                    />
                  </div>

                </Col>



                <h5>Remove Tunnel Header VLAN</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Remove Tunnel Header VLAN Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Remove Tunnel Header VLAN Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="VlanLayers" className="form-label" style={{ marginBottom: '0px' }}>
                      VlanLayers
                    </label>
                    <input
                      type="text"
                      id="VlanLayers"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                </Col>


                <h5>Remove Tunnel Header GRE</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Remove Tunnel Header GRE Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Remove Tunnel Header GRE Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="RemoveTunnelHeaderGreUpdateCrc" className="form-label" style={{ marginBottom: '0px' }}>
                      RemoveTunnelHeaderGreUpdateCrc
                    </label>
                    <input
                      type="number"
                      id="RemoveTunnelHeaderGreUpdateCrc"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                </Col>



                <h5>GRE Encapsulation</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="GRE Encapsulation Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="GRE Encapsulation Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="GreDmac" className="form-label" style={{ marginBottom: '0px' }}>
                      GreDmac
                    </label>
                    <input
                      type="text"
                      id="GreDmac"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="GreDip" className="form-label" style={{ marginBottom: '0px' }}>
                      GreDip
                    </label>
                    <input
                      type="text"
                      id="GreDip"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                </Col>



                <h5>Desensitization</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Desensitization Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Desensitization Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="DesensitizationSelectMode" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationSelectMode
                    </label>

                    <select
                      className="form-select form-select-sm"
                      data-trigger
                      name="DesensitizationSelectMode"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      id="DesensitizationSelectMode"
                    >
                      <option value="">Select Interface Type</option>
                      <option value="keyword">keyword</option>
                      <option value="customize">customize</option>
                    </select>
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="GreDip" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationFrom
                    </label>
                    <input
                      type="number"
                      id="DesensitizationFrom"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 32768 - 32767"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="DesensitizationTo" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationTo
                    </label>
                    <input
                      type="number"
                      id="DesensitizationTo"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-65535"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="DesensitizationRegex" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationRegex
                    </label>
                    <input
                      type="text"
                      id="DesensitizationRegex"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: aaa,bbb"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="DesensitizationSetHex" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationSetHex
                    </label>
                    <input
                      type="number"
                      id="DesensitizationSetHex"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-255"
                    />
                  </div>
                </Col>



                <h5>Refill DMAC Hash</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Refill DMAC Hash Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Refill DMAC Hash Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="HashModulus" className="form-label" style={{ marginBottom: '0px' }}>
                      HashModulus
                    </label>
                    <input
                      type="number"
                      id="HashModulus"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 1-65535"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="IpLen" className="form-label" style={{ marginBottom: '0px' }}>
                      IpLen
                    </label>
                    <input
                      type="number"
                      id="IpLen"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 1-4"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="FillZeroEnable" className="form-label" style={{ marginBottom: '0px' }}>
                      FillZeroEnable
                    </label>
                    <input
                      type="number"
                      id="FillZeroEnable"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                </Col>






                <h5>Sample Output</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Sample Output Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Sample Output Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Sample Output Interval Base" className="form-label" style={{ marginBottom: '0px' }}>
                      Sample Output Interval Base
                    </label>
                    <input
                      type="number"
                      id="Sample Output Interval Base"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-65535"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Sample Output Interval Start" className="form-label" style={{ marginBottom: '0px' }}>
                      Sample Output Interval Start
                    </label>
                    <input
                      type="number"
                      id="Sample Output Interval Start"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-655355"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Sample Output Interval End" className="form-label" style={{ marginBottom: '0px' }}>
                      Sample Output Interval End
                    </label>
                    <input
                      type="number"
                      id="Sample Output Interval End"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-65535"
                    />
                  </div>
                </Col>




                <h5>Add MAC Tag</h5>
                <Col md="12">
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Add MAC Tag Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Add MAC Tag Switch"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Mac Tag Port Type" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Port Type
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Port Type"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Mac Tag Region" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Region
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Region"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Mac Tag Small Province" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Small Province
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Small Province"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 77"
                    />
                  </div>
                  <div className="mb-1 with-30 ml-1">
                    <label htmlFor="Mac Tag Big Province" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Big Province
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Big Province"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66"
                    />
                  </div>
                </Col>




              </Row>

            </ModalBody>
            <ModalFooter>
              <div className="hstack gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setmodal_list2(false)}
                >
                  Close
                </button>
                <button type="submit" className="btn btn-success">submit</button>
                {/* <button type="submit" className="btn btn-success" id="add-btn" disabled={cliuserLoading}>
                {cliuserLoading ? (
                  <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                ) : null}
                {cliuserLoading ? 'Adding...' : 'Add New User'}
              </button> */}
              </div>
            </ModalFooter>
          </form>
        </Modal>
      </>






    </React.Fragment>
  );
};




export default ActionConfiguration;
