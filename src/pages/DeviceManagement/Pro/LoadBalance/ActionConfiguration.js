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
import { GET_ELAG_STATS, CLEAR_ELAG_STATS } from '../../../../helpers/url_helper';
import axios from 'axios';
import {
  Spinner,
  Input,
  FormGroup,
  Label,
  ModalFooter,
  Row,
  Col,
  ModalHeader,
  ModalBody,
  UncontrolledTooltip
} from "reactstrap";
import { useParams } from "react-router-dom";

import { IoMdClose } from "react-icons/io";
import { getActionData, deleteActionData, updateActionData, getSflowConfigData, createActionData } from "../../../../store/AdvancedPacketBroker/action";

import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { CardTitle, Modal, CardText, Button, Card, CardBody, CardHeader, CardLink } from "reactstrap";


const ActionConfiguration = () => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;

  const [selectedFromOptions, setSelectedFromOptions] = useState(null);

  const [editActionData, setEditActionData] = useState({});
  const [actionId, setActionId] = useState({});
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



  const options = transformInputToOutput(pro_getsflowconfig["Interface Id"])

  const [selected, setSelected] = useState([]);
  const [selectedElag, setSelectedElag] = useState([]);


  console.log(pro_getactiondata)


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
      const basic_action = {};["Type", "Interfaces", "Load Balance Mode", "Load Balance Weight"].forEach(param => { if (param in values && values[param]) { basic_action[param] = values[param]; } });
      const add_mac_tag = {};["Mac Tag Port Type", "Mac Tag Region", "Mac Tag Small Province", "Mac Tag Big Province"].forEach(param => { if (param in values && values[param]) { (param === "Add MAC Tag Switch") ? add_mac_tag["Switch"] = values[param] : add_mac_tag[param] = values[param] } });
      const sample_output = {};["Sample Output Interval Base", "Sample Output Interval Start", "Sample Output Interval End"].forEach(param => { if (param in values && values[param]) { (param === "Sample Output Switch") ? sample_output["Switch"] = values[param] : sample_output[param] = values[param] } });
      const refill_dmac_hash = {};["HashModulus", "IpLen", "FillZeroEnable"].forEach(param => { if (param in values && values[param]) { (param === 'Refill DMAC Hash Switch') ? refill_dmac_hash["Switch"] = values[param] : refill_dmac_hash[param] = values[param] } });
      const desensitization = {};["DesensitizationSelectMode", "DesensitizationFrom", "DesensitizationTo", "DesensitizationRegex", "DesensitizationSetHex"].forEach(param => { if (param in values && values[param]) { (param === "Desensitization Switch") ? desensitization["Switch"] = values[param] : desensitization[param] = values[param] } });
      const gre_encapsulation = {};["GreDmac", "GreDip"].forEach(param => { if (param in values && values[param]) { (param === "GRE Encapsulation Switch") ? gre_encapsulation["Switch"] = values[param] : gre_encapsulation[param] = values[param] } });
      const remove_tunnel_header_gre = {};["RemoveTunnelHeaderGreUpdateCrc"].forEach(param => { if (param in values && values[param]) { (param === "Remove Tunnel Header GRE Switch") ? remove_tunnel_header_gre["Switch"] = values[param] : remove_tunnel_header_gre[param] = values[param] } });
      const remove_tunnel_header_vlan = {};["VlanLayers"].forEach(param => { if (param in values && values[param]) { (param === "Remove Tunnel Header VLAN Switch") ? remove_tunnel_header_vlan["Switch"] = values[param] : remove_tunnel_header_vlan[param] = values[param] } });
      const remove_tunnel_header_vxlan = {};["vxlanLayers"].forEach(param => { if (param in values && values[param]) { (param === 'Remove Tunnel Header VXLAN Switch') ? remove_tunnel_header_vxlan["Switch"] = values[param] : remove_tunnel_header_vxlan[param] = values[param] } });
      const remove_tunnel_header_mpls = {};["mplsLayers"].forEach(param => { if (param in values && values[param]) { (param === "Remove Tunnel Header MPLS Switch") ? remove_tunnel_header_mpls["Switch"] = values[param] : remove_tunnel_header_mpls[param] = values[param] } });
      const vxlan_encapsulation = {};["vxlanDmac", "vxlanDip", "vxlanDport", "vxlanVni", "vxlanDscp"].forEach(param => { if (param in values && values[param]) { (param === "VXLAN Encapsulation Switch") ? vxlan_encapsulation["Switch"] = values[param] : vxlan_encapsulation[param] = values[param] } });
      const slice = {};["sliceBytes", "sliceType", "sliceFlagUpdate"].forEach(param => { if (param in values && values[param]) { (param === "Slice Switch") ? slice["Switch"] = values[param] : slice[param] = values[param] } });
      const time_stamping = {};[""].forEach(param => { if (param in values && values[param]) { (param === 'Time Stamping Switch') ? time_stamping["Switch"] = values[param] : time_stamping[param] = values[param] } });
      const designated_strip = {};["stripTypeOfOffset", "stripOffset", "stripLength"].forEach(param => { if (param in values && values[param]) { (param === "Designated Strip Switch") ? designated_strip["Switch"] = values[param] : designated_strip[param] = values[param] } });
      const add_vlan = {};["Vlan Load Balance Mode", "Add Vlan Load Balance Weight", "Vlans"].forEach(param => { if (param in values && values[param]) { (param === "Add VLAN Switch") ? add_vlan["Switch"] = values[param] : (param === "Add Vlan Load Balance Weight") ? add_vlan["Add Vlan Load Balance Weight"] = values[param] : add_vlan[param] = values[param] } });
      const add_tenant_tag = {};["TenantVni", "TenantId"].forEach(param => { if (param in values && values[param]) { (param === "Add Tenant Tag Switch") ? add_tenant_tag["Switch"] = values[param] : add_tenant_tag[param] = values[param] } });
      const erspan_encapsulation = {};["Erspan Encapsulation Switch", "Erspan Dmac", "Erspan Dip", "Erspan Type", "Erspan Dscp", "Erspan Session Id"].forEach(param => {
        if (param in values && values[param]) {
          (param === "Erspan Encapsulation Switch") ? erspan_encapsulation["Switch"] = values[param] : erspan_encapsulation[param] = values[param];

        }
      });



      
  const createbasicaction = (requestParams, actionid, basic_action) => {
    console.log(basic_action)
    if (Object.keys(basic_action).length > 0) {
      requestParams["Id"][actionid]["Basic Action"] = basic_action
    }
  }

  const createadvancedaction = (requestParams, actionid, condition1, condition2, advanced_action) => {
    if (Object.keys(advanced_action).length > 0) {
      requestParams["Id"][actionid][condition1][condition2] = advanced_action
    }
  }




      var interfaceLists = selected.map(item => item.value)
      if (interfaceLists.length > 0) {
        basic_action["Interfaces"] = interfaceLists
      }
      const requestParams = {
        "deviceId": deviceIpAddress,
        "isUpdate": false,
        "Id": {}
      }
      requestParams["Id"][values.actionid] = {}
      requestParams["Id"][values.actionid]["Basic Action"] = {}
      //requestParams["Id"][values.actionid]["Basic Action"] = basic_action
      createbasicaction(requestParams, values.actionid, basic_action);
      requestParams["Id"][values.actionid]["Additional Action"] = {}
      // requestParams["Id"][values.actionid]['Additional Action']["Erspan Encapsulation"] = erspan_encapsulation
      createadvancedaction(requestParams, values.actionid,"Additional Action","Erspan Encapsulation",erspan_encapsulation)
      // requestParams["Id"][values.actionid]['Additional Action']["Add MAC Tag"] = add_mac_tag
      createadvancedaction(requestParams, values.actionid,"Additional Action","Add MAC Tag",add_mac_tag)
      // requestParams["Id"][values.actionid]['Additional Action']["Sample Output"] = sample_output      
      createadvancedaction(requestParams, values.actionid,"Additional Action","Sample Output",sample_output)
      // requestParams["Id"][values.actionid]['Additional Action']["Refill DMAC Hash"] = refill_dmac_hash        
      createadvancedaction(requestParams, values.actionid,"Additional Action","Refill DMAC Hash",refill_dmac_hash)
      // requestParams["Id"][values.actionid]['Additional Action']["Desensitization"] = desensitization   
      createadvancedaction(requestParams, values.actionid,"Additional Action","Desensitization",desensitization)
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header GRE"] = remove_tunnel_header_gre
      createadvancedaction(requestParams, values.actionid,"Additional Action","Remove Tunnel Header GRE",remove_tunnel_header_gre)
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header VLAN"] = remove_tunnel_header_vlan
      createadvancedaction(requestParams, values.actionid,"Additional Action","Remove Tunnel Header VLAN",remove_tunnel_header_vlan)
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header VXLAN"] = remove_tunnel_header_vxlan      
      createadvancedaction(requestParams, values.actionid,"Additional Action","Remove Tunnel Header VXLAN",remove_tunnel_header_vxlan)
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header MPLS"] = remove_tunnel_header_mpls    
      createadvancedaction(requestParams, values.actionid,"Additional Action","Remove Tunnel Header MPLS",remove_tunnel_header_mpls)
      // requestParams["Id"][values.actionid]['Additional Action']["Slice"] = slice 
      createadvancedaction(requestParams, values.actionid,"Additional Action","slice",slice)
      // requestParams["Id"][values.actionid]['Additional Action']["Time Stamping"] = time_stamping
      createadvancedaction(requestParams, values.actionid,"Additional Action","Time Stamping",time_stamping)
      // requestParams["Id"][values.actionid]['Additional Action']["Designated Strip"] = designated_strip
      createadvancedaction(requestParams, values.actionid,"Additional Action","Designated Strip",designated_strip)
      // requestParams["Id"][values.actionid]['Additional Action']["Add VLAN"] = add_vlan
      createadvancedaction(requestParams, values.actionid,"Additional Action","add_vlan",add_vlan)
      // requestParams["Id"][values.actionid]['Additional Action']["Add Tenant Tag"] = add_tenant_tag
      createadvancedaction(requestParams, values.actionid,"Additional Action","add_vlan",add_vlan)
      // requestParams["Id"][values.actionid]['Additional Action']["GRE Encapsulation"] = gre_encapsulation
      createadvancedaction(requestParams, values.actionid,"Additional Action","add_vlan",add_vlan)
      // requestParams["Id"][values.actionid]['Additional Action']["VXLAN Encapsulation"] = vxlan_encapsulation
      createadvancedaction(requestParams, values.actionid,"Additional Action","VXLAN Encapsulation",vxlan_encapsulation)
      //return;
      if(!Object.keys(requestParams["Id"][values.actionid]['Additional Action']).length > 0){
        delete requestParams["Id"][values.actionid]['Additional Action'];
      }
      if(!Object.keys(requestParams["Id"][values.actionid]['Basic Action']).length > 0){
        delete requestParams["Id"][values.actionid]['Basic Action'];
      }
      dispatch(createActionData(requestParams))
    },
  });




  const checkbasicaction = (key, value) => {
    return editActionData[key] !== undefined && editActionData[key] !== null && editActionData[key][value] !== null ? editActionData[key][value] : ""
  }

  const checkaditionalaction = (key, value, result) => {
    return editActionData[key] !== undefined && editActionData[key] !== null && editActionData[key][value] !== null ? editActionData[key][value][result] : ""
  }



  const updateAction = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
    },
    onSubmit: async (values) => {

      const basic_action = {};["Type", "Interfaces", "Load Balance Mode", "Load Balance Weight"].forEach(param => { if (param in values && values[param]) { basic_action[param] = values[param]; } });
      const add_mac_tag = {};["Mac Tag Port Type", "Mac Tag Region", "Mac Tag Small Province", "Mac Tag Big Province"].forEach(param => { if (param in values && values[param]) { (param === "Add MAC Tag Switch") ? add_mac_tag["Switch"] = values[param] : add_mac_tag[param] = values[param] } });
      const sample_output = {};["Sample Output Interval Base", "Sample Output Interval Start", "Sample Output Interval End"].forEach(param => { if (param in values && values[param]) { (param === "Sample Output Switch") ? sample_output["Switch"] = values[param] : sample_output[param] = values[param] } });
      const refill_dmac_hash = {};["HashModulus", "IpLen", "FillZeroEnable"].forEach(param => { if (param in values && values[param]) { (param === 'Refill DMAC Hash Switch') ? refill_dmac_hash["Switch"] = values[param] : refill_dmac_hash[param] = values[param] } });
      const desensitization = {};["DesensitizationSelectMode", "DesensitizationFrom", "DesensitizationTo", "DesensitizationRegex", "DesensitizationSetHex"].forEach(param => { if (param in values && values[param]) { (param === "Desensitization Switch") ? desensitization["Switch"] = values[param] : desensitization[param] = values[param] } });
      const gre_encapsulation = {};["GreDmac", "GreDip"].forEach(param => { if (param in values && values[param]) { (param === "GRE Encapsulation Switch") ? gre_encapsulation["Switch"] = values[param] : gre_encapsulation[param] = values[param] } });
      const remove_tunnel_header_gre = {};["RemoveTunnelHeaderGreUpdateCrc"].forEach(param => { if (param in values && values[param]) { (param === "Remove Tunnel Header GRE Switch") ? remove_tunnel_header_gre["Switch"] = values[param] : remove_tunnel_header_gre[param] = values[param] } });
      const remove_tunnel_header_vlan = {};["VlanLayers"].forEach(param => { if (param in values && values[param]) { (param === "Remove Tunnel Header VLAN Switch") ? remove_tunnel_header_vlan["Switch"] = values[param] : remove_tunnel_header_vlan[param] = values[param] } });
      const remove_tunnel_header_vxlan = {};["vxlanLayers"].forEach(param => { if (param in values && values[param]) { (param === 'Remove Tunnel Header VXLAN Switch') ? remove_tunnel_header_vxlan["Switch"] = values[param] : remove_tunnel_header_vxlan[param] = values[param] } });
      const remove_tunnel_header_mpls = {};["mplsLayers"].forEach(param => { if (param in values && values[param]) { (param === "Remove Tunnel Header MPLS Switch") ? remove_tunnel_header_mpls["Switch"] = values[param] : remove_tunnel_header_mpls[param] = values[param] } });
      const vxlan_encapsulation = {};["vxlanDmac", "vxlanDip", "vxlanDport", "vxlanVni", "vxlanDscp"].forEach(param => { if (param in values && values[param]) { (param === "VXLAN Encapsulation Switch") ? vxlan_encapsulation["Switch"] = values[param] : vxlan_encapsulation[param] = values[param] } });
      const slice = {};["sliceBytes", "sliceType", "sliceFlagUpdate"].forEach(param => { if (param in values && values[param]) { (param === "Slice Switch") ? slice["Switch"] = values[param] : slice[param] = values[param] } });
      const time_stamping = {};[""].forEach(param => { if (param in values && values[param]) { (param === 'Time Stamping Switch') ? time_stamping["Switch"] = values[param] : time_stamping[param] = values[param] } });
      const designated_strip = {};["stripTypeOfOffset", "stripOffset", "stripLength"].forEach(param => { if (param in values && values[param]) { (param === "Designated Strip Switch") ? designated_strip["Switch"] = values[param] : designated_strip[param] = values[param] } });
      const add_vlan = {};["Vlan Load Balance Mode", "Load Balance Weight", "Vlans"].forEach(param => { if (param in values && values[param]) { (param === "Add VLAN Switch") ? add_vlan["Switch"] = values[param] : add_vlan[param] = values[param] } });
      const add_tenant_tag = {};["TenantVni", "TenantId"].forEach(param => { if (param in values && values[param]) { (param === "Add Tenant Tag Switch") ? add_tenant_tag["Switch"] = values[param] : add_tenant_tag[param] = values[param] } });
      const erspan_encapsulation = {};["Erspan Encapsulation Switch", "Erspan Dmac", "Erspan Dip", "Erspan Type", "Erspan Dscp", "Erspan Session Id"].forEach(param => {
        if (param in values && values[param]) {
          (param === "Erspan Encapsulation Switch") ? erspan_encapsulation["Switch"] = values[param] : erspan_encapsulation[param] = values[param];

        }
      });

      var interfaceLists = selected.map(item => item.value)
      if (interfaceLists.length > 0) {
        basic_action["Interfaces"] = interfaceLists
      }
      const requestParams = {
        "deviceId": deviceIpAddress,
        "isUpdate": true,
        "Id": {}
      }
      requestParams["Id"][actionId] = {}
      requestParams["Id"][actionId]["Basic Action"] = {}
      if (basic_action && Object.keys(basic_action).length > 0) { requestParams["Id"][actionId]["Basic Action"] = basic_action }
      requestParams["Id"][actionId]["Additional Action"] = {}
      if (erspan_encapsulation && Object.keys(erspan_encapsulation).length > 0) { requestParams["Id"][actionId]['Additional Action']["Erspan Encapsulation"] = erspan_encapsulation }
      if (add_mac_tag && Object.keys(add_mac_tag).length > 0) { requestParams["Id"][actionId]['Additional Action']["Add MAC Tag"] = add_mac_tag }

      if (sample_output && Object.keys(sample_output).length > 0) { requestParams["Id"][actionId]['Additional Action']["Sample Output"] = sample_output }
      if (refill_dmac_hash && Object.keys(refill_dmac_hash).length > 0) { requestParams["Id"][actionId]['Additional Action']["Refill DMAC Hash"] = refill_dmac_hash }
      if (desensitization && Object.keys(desensitization).length > 0) { requestParams["Id"][actionId]['Additional Action']["Desensitization"] = desensitization }
      if (remove_tunnel_header_gre && Object.keys(remove_tunnel_header_gre).length > 0) { requestParams["Id"][actionId]['Additional Action']["Remove Tunnel Header GRE"] = remove_tunnel_header_gre }
      if (remove_tunnel_header_vlan && Object.keys(remove_tunnel_header_vlan).length > 0) { requestParams["Id"][actionId]['Additional Action']["Remove Tunnel Header VLAN"] = remove_tunnel_header_vlan }
      if (remove_tunnel_header_vxlan && Object.keys(remove_tunnel_header_vxlan).length > 0) { requestParams["Id"][actionId]['Additional Action']["Remove Tunnel Header VXLAN"] = remove_tunnel_header_vxlan }
      if (remove_tunnel_header_mpls && Object.keys(remove_tunnel_header_mpls).length > 0) { requestParams["Id"][actionId]['Additional Action']["Remove Tunnel Header MPLS"] = remove_tunnel_header_mpls }
      if (slice && Object.keys(slice).length > 0) { requestParams["Id"][actionId]['Additional Action']["Slice"] = slice }
      if (time_stamping && Object.keys(time_stamping).length > 0) { requestParams["Id"][actionId]['Additional Action']["Time Stamping"] = time_stamping }
      if (designated_strip && Object.keys(designated_strip).length > 0) { requestParams["Id"][actionId]['Additional Action']["Designated Strip"] = designated_strip }
      if (add_vlan && Object.keys(add_vlan).length > 0) { requestParams["Id"][actionId]['Additional Action']["Add VLAN"] = add_vlan }
      if (add_tenant_tag && Object.keys(add_tenant_tag).length > 0) { requestParams["Id"][actionId]['Additional Action']["Add Tenant Tag"] = add_tenant_tag }
      if (gre_encapsulation && Object.keys(gre_encapsulation).length > 0) { requestParams["Id"][actionId]['Additional Action']["GRE Encapsulation"] = gre_encapsulation }
      if (vxlan_encapsulation && Object.keys(vxlan_encapsulation).length > 0) { requestParams["Id"][actionId]['Additional Action']["VXLAN Encapsulation"] = vxlan_encapsulation }

      if (Object.keys(requestParams["Id"][actionId]["Additional Action"]).length == 0) {
        delete requestParams["Id"][actionId]["Additional Action"];
      }
      if (Object.keys(requestParams["Id"][actionId]["Basic Action"]).length == 0) {
        delete requestParams["Id"][actionId]["Basic Action"];
      }
      dispatch(updateActionData(requestParams))

    },
  });



  const handleAction = (key) => {
    setEditActionData(pro_getactiondata["Id"][key] !== undefined ? pro_getactiondata["Id"][key] : { "Id": {} })
    setActionId(key)
    setmodal_list2(true)
  }






  return (
    <React.Fragment>
      <div style={{ padding: '10px' }}>
        <button onClick={() => setmodal_list(true)} className="btn btn-success btn-sm float-right" style={{ position: 'absolute', right: '20px' }}>Add Action</button>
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
                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                      Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Load Balance Weight"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 2:1"
                    />
                  </div>
                </Col>
                <h5>Additional Action</h5>
                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>

                  <h5>Erspan Encapsulation</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Erspan Encapsulation Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Erspan Encapsulation Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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


                <Col md="5 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Add Tenant Tag</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Add Tenant Tag Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                <Col md="7 p-3 mb-2" style={{ background: "beige" }}>

                  <h5>Add VLAN</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Add VLAN Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Add VLAN Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Load Balance Weight" className="form-label" style={{ marginBottom: '0px' }}>
                      Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Add Vlan Load Balance Weight"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: normal"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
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







                <Col md="8 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Designated Strip</h5>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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





                <Col md="4 p-3 mb-2" style={{ background: "beige" }}>

                  <h5>Time Stamping</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Time Stamping Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                </Col>





                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Slice</h5>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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

                  <div className="mb-1 with-200 ml-1">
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

                  <div className="mb-1 with-200 ml-1">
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





                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>VXLAN Encapsulation</h5>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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

                  <div className="mb-1 with-200 ml-1">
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

                  <div className="mb-1 with-200 ml-1">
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

                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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





                <Col md="4 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Remove Tunnel Header MPLS</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Remove Tunnel Header MPLS Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Remove Tunnel Header MPLS Switch"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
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





                <Col md="4 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Remove Tunnel Header VXLAN</h5>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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




                <Col md="4 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Remove Tunnel Header VLAN</h5>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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



                <Col md="6 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Remove Tunnel Header GRE</h5>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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




                <Col md="6 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>GRE Encapsulation</h5>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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




                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Desensitization</h5>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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




                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Refill DMAC Hash</h5>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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







                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Sample Output</h5>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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





                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Add MAC Tag</h5>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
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
            Update Action {actionId}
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
                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="actionid" className="form-label" style={{ marginBottom: '0px' }}>
                      Action ID
                    </label>
                    <input
                      type="number"
                      id="actionid"
                      className="form-control  form-control-sm"
                      defaultValue={actionId}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: number"
                      readOnly
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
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
                        <option key={index} value={type} selected={type === (editActionData['Basic Action'] !== undefined && editActionData['Basic Action'] !== null ? editActionData['Basic Action']["Type"] : "") ? true : false}>{type}</option>
                      ))}
                    </select>

                  </div>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Load Balance Mode" className="form-label" style={{ marginBottom: '0px' }}>
                      Load Balance Mode
                    </label>
                    <input
                      type="text"
                      id="Load Balance Mode"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Basic Action'] !== undefined && editActionData['Basic Action'] !== null ? editActionData['Basic Action']['Load Balance Mode'] : ""}
                      defaultValue={checkbasicaction("Basic Action", "Load Balance Mode")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: wrr"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                      Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Load Balance Weight"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Basic Action'] !== undefined && editActionData['Basic Action'] !== null ? editActionData['Basic Action']['Load Balance Weight'] : ""}
                      defaultValue={checkbasicaction("Basic Action", "Load Balance Weight")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 2:1"
                    />
                  </div>
                </Col>
                <h5>Additional Action</h5>
                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>

                  <h5>Erspan Encapsulation</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Erspan Encapsulation Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Erspan Encapsulation Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action'] !== undefined && editActionData['Additional Action'] !== null ? editActionData['Additional Action']["Erspan Encapsulation"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Erspan Encapsulation", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Erspan Dmac" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Dmac
                    </label>
                    <input
                      type="text"
                      id="Erspan Dmac"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Erspan Encapsulation"] !== null ? editActionData['Additional Action']["Erspan Encapsulation"]['Erspan Dmac'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Erspan Encapsulation", "Erspan Dmac")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66:55:55:55:55:55"
                    />

                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Erspan Dip" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Dip
                    </label>
                    <input
                      type="text"
                      id="Erspan Dip"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Erspan Encapsulation"] !== null ? editActionData['Additional Action']["Erspan Encapsulation"]['Erspan Dip'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Erspan Encapsulation", "Erspan Dip")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 192.168.1.100"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Erspan Dscp" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Dscp
                    </label>
                    <input
                      type="number"
                      id="Erspan Dscp"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Erspan Encapsulation"] !== null && editActionData['Additional Action']["Erspan Encapsulation"]['Erspan Dscp'] !== null ? editActionData['Additional Action']["Erspan Encapsulation"]['Erspan Dscp'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Erspan Encapsulation", "Erspan Dscp")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-63"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Erspan Session Id" className="form-label" style={{ marginBottom: '0px' }}>
                      Erspan Session Id
                    </label>
                    <input
                      type="number"
                      id="Erspan Session Id"
                      className="form-control form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Erspan Encapsulation"] !== null ? editActionData['Additional Action']["Erspan Encapsulation"]['Erspan Session Id'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Erspan Encapsulation", "Erspan Session Id")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1023"
                    />
                  </div>
                </Col>


                <Col md="5 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Add Tenant Tag</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Add Tenant Tag Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add Tenant Tag"] !== null ? editActionData['Additional Action']["Add Tenant Tag"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add Tenant Tag", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="TenantVni" className="form-label" style={{ marginBottom: '0px' }}>
                      TenantVni
                    </label>
                    <input
                      type="number"
                      id="TenantVni"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add Tenant Tag"] !== null ? editActionData['Additional Action']["Add Tenant Tag"]['TenantVni'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add Tenant Tag", "TenantVni")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-16777215"
                    />

                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="TenantId" className="form-label" style={{ marginBottom: '0px' }}>
                      TenantId
                    </label>
                    <input
                      type="text"
                      id="TenantId"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add Tenant Tag"] !== null ? editActionData['Additional Action']["Add Tenant Tag"]['TenantId'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add Tenant Tag", "TenantId")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                </Col>
                <Col md="7 p-3 mb-2" style={{ background: "beige" }}>

                  <h5>Add VLAN</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Add VLAN Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Add VLAN Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add VLAN"] !== null ? editActionData['Additional Action']["Add VLAN"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add VLAN", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Vlan Load Balance Mode" className="form-label" style={{ marginBottom: '0px' }}>
                      Vlan Load Balance Mode
                    </label>
                    <input
                      type="text"
                      id="Vlan Load Balance Mode"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add VLAN"] !== null ? editActionData['Additional Action']["Add VLAN"]['Vlan Load Balance Mode'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add VLAN", "Vlan Load Balance Mode")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: "
                    />

                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Load Balance Weight" className="form-label" style={{ marginBottom: '0px' }}>
                      Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Add Vlan Load Balance Weight"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add VLAN"] !== null ? editActionData['Additional Action']["Add VLAN"]['Load Balance Weight'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add VLAN", "Load Balance Weight")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: normal"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Vlans" className="form-label" style={{ marginBottom: '0px' }}>
                      Vlans
                    </label>
                    <input
                      type="text"
                      id="Vlans"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add VLAN"] !== null ? editActionData['Additional Action']["Add VLAN"]['Vlans'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add VLAN", "Vlans")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-4096 (multiple value by ,)"
                    />
                  </div>
                </Col>







                <Col md="8 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Designated Strip</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Designated Strip Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Designated Strip Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Designated Strip"] !== null ? editActionData['Additional Action']["Designated Strip"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Designated Strip", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="stripTypeOfOffset" className="form-label" style={{ marginBottom: '0px' }}>
                      stripTypeOfOffset
                    </label>
                    <input
                      type="text"
                      id="stripTypeOfOffset"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Designated Strip"] !== null ? editActionData['Additional Action']["Designated Strip"]['stripTypeOfOffset'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Designated Strip", "stripTypeOfOffset")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: "
                    />

                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="stripOffset" className="form-label" style={{ marginBottom: '0px' }}>
                      stripOffset
                    </label>
                    <input
                      type="number"
                      id="stripOffset"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Designated Strip"] !== null ? editActionData['Additional Action']["Designated Strip"]['stripOffset'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Designated Strip", "stripOffset")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 23"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="stripLength" className="form-label" style={{ marginBottom: '0px' }}>
                      stripLength
                    </label>
                    <input
                      type="number"
                      id="stripLength"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Designated Strip"] !== null ? editActionData['Additional Action']["Designated Strip"]['stripLength'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Designated Strip", "stripLength")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 34"
                    />
                  </div>
                </Col>





                <Col md="4 p-3 mb-2" style={{ background: "beige" }}>

                  <h5>Time Stamping</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Time Stamping Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Time Stamping"] !== null ? editActionData['Additional Action']["Time Stamping"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Time Stamping", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                </Col>





                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Slice</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Slice Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Slice Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Slice"] !== null ? editActionData['Additional Action']["Slice"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Slice", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="sliceBytes" className="form-label" style={{ marginBottom: '0px' }}>
                      sliceBytes
                    </label>
                    <input
                      type="number"
                      id="sliceBytes"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Slice"] !== null ? editActionData['Additional Action']["Slice"]['sliceBytes'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Slice", "sliceBytes")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 40-1550"
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="sliceType" className="form-label" style={{ marginBottom: '0px' }}>
                      sliceType
                    </label>
                    <input
                      type="text"
                      id="sliceType"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Slice"] !== null ? editActionData['Additional Action']["Slice"]['sliceType'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Slice", "sliceType")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="sliceFlagUpdate" className="form-label" style={{ marginBottom: '0px' }}>
                      sliceFlagUpdate
                    </label>
                    <input
                      type="number"
                      id="sliceFlagUpdate"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Slice"] !== null ? editActionData['Additional Action']["Slice"]['sliceFlagUpdate'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Slice", "sliceFlagUpdate")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0"
                    />
                  </div>
                </Col>





                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>VXLAN Encapsulation</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="VXLAN Encapsulation Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="VXLAN Encapsulation Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["VXLAN Encapsulation"] !== null ? editActionData['Additional Action']["VXLAN Encapsulation"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "VXLAN Encapsulation", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="vxlanDmac" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDmac
                    </label>
                    <input
                      type="text"
                      id="vxlanDmac"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["VXLAN Encapsulation"] !== null ? editActionData['Additional Action']["VXLAN Encapsulation"]['vxlanDmac'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "VXLAN Encapsulation", "vxlanDmac")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="vxlanDip" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDip
                    </label>
                    <input
                      type="text"
                      id="vxlanDip"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["VXLAN Encapsulation"] !== null ? editActionData['Additional Action']["VXLAN Encapsulation"]['vxlanDip'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "VXLAN Encapsulation", "vxlanDip")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="vxlanDport" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDport
                    </label>
                    <input
                      type="text"
                      id="vxlanDport"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["VXLAN Encapsulation"] !== null ? editActionData['Additional Action']["VXLAN Encapsulation"]['vxlanDport'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "VXLAN Encapsulation", "vxlanDport")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="vxlanVni" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanVni
                    </label>
                    <input
                      type="number"
                      id="vxlanVni"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["VXLAN Encapsulation"] !== null ? editActionData['Additional Action']["VXLAN Encapsulation"]['vxlanVni'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "VXLAN Encapsulation", "vxlanVni")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-16777215"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="vxlanDscp" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanDscp
                    </label>
                    <input
                      type="number"
                      id="vxlanDscp"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["VXLAN Encapsulation"] !== null ? editActionData['Additional Action']["VXLAN Encapsulation"]['vxlanDscp'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "VXLAN Encapsulation", "vxlanDscp")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-63"
                    />
                  </div>
                </Col>





                <Col md="4 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Remove Tunnel Header MPLS</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Remove Tunnel Header MPLS Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Remove Tunnel Header MPLS Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header MPLS"] !== null ? editActionData['Additional Action']["Remove Tunnel Header MPLS"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Remove Tunnel Header MPLS", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="mplsLayers" className="form-label" style={{ marginBottom: '0px' }}>
                      mplsLayers
                    </label>
                    <input
                      type="text"
                      id="mplsLayers"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header MPLS"] !== null ? editActionData['Additional Action']["Remove Tunnel Header MPLS"]['mplsLayers'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Remove Tunnel Header MPLS", "mplsLayers")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0,0,0,0"
                    />
                  </div>

                </Col>





                <Col md="4 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Remove Tunnel Header VXLAN</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Remove Tunnel Header VXLAN Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Remove Tunnel Header VXLAN Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header VXLAN"] !== null ? editActionData['Additional Action']["Remove Tunnel Header VXLAN"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Remove Tunnel Header VXLAN", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="vxlanLayers" className="form-label" style={{ marginBottom: '0px' }}>
                      vxlanLayers
                    </label>
                    <input
                      type="text"
                      id="vxlanLayers"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header VXLAN"] !== null ? editActionData['Additional Action']["Remove Tunnel Header VXLAN"]['vxlanLayers'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Remove Tunnel Header VXLAN", "vxlanLayers")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0,0"
                    />
                  </div>

                </Col>




                <Col md="4 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Remove Tunnel Header VLAN</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Remove Tunnel Header VLAN Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Remove Tunnel Header VLAN Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header VLAN"] !== null ? editActionData['Additional Action']["Remove Tunnel Header VLAN"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Remove Tunnel Header VLAN", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="VlanLayers" className="form-label" style={{ marginBottom: '0px' }}>
                      VlanLayers
                    </label>
                    <input
                      type="text"
                      id="VlanLayers"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header VLAN"] !== null ? editActionData['Additional Action']["Remove Tunnel Header VLAN"]['VlanLayers'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Remove Tunnel Header VLAN", "VlanLayers")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                </Col>



                <Col md="6 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Remove Tunnel Header GRE</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Remove Tunnel Header GRE Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Remove Tunnel Header GRE Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header GRE"] !== null ? editActionData['Additional Action']["Remove Tunnel Header GRE"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Remove Tunnel Header GRE", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="RemoveTunnelHeaderGreUpdateCrc" className="form-label" style={{ marginBottom: '0px' }}>
                      RemoveTunnelHeaderGreUpdateCrc
                    </label>
                    <input
                      type="number"
                      id="RemoveTunnelHeaderGreUpdateCrc"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header GRE"] !== null ? editActionData['Additional Action']["Remove Tunnel Header GRE"]['RemoveTunnelHeaderGreUpdateCrc'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Remove Tunnel Header GRE", "RemoveTunnelHeaderGreUpdateCrc")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                </Col>




                <Col md="6 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>GRE Encapsulation</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="GRE Encapsulation Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="GRE Encapsulation Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["GRE Encapsulation"] !== null ? editActionData['Additional Action']["GRE Encapsulation"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "GRE Encapsulation", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="GreDmac" className="form-label" style={{ marginBottom: '0px' }}>
                      GreDmac
                    </label>
                    <input
                      type="text"
                      id="GreDmac"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["GRE Encapsulation"] !== null ? editActionData['Additional Action']["GRE Encapsulation"]['GreDmac'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "GRE Encapsulation", "GreDmac")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="GreDip" className="form-label" style={{ marginBottom: '0px' }}>
                      GreDip
                    </label>
                    <input
                      type="text"
                      id="GreDip"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["GRE Encapsulation"] !== null ? editActionData['Additional Action']["GRE Encapsulation"]['GreDip'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "GRE Encapsulation", "GreDip")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                    />
                  </div>
                </Col>




                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Desensitization</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Desensitization Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="text"
                      id="Desensitization Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Desensitization"] !== null ? editActionData['Additional Action']["Desensitization"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Desensitization", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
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
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="GreDip" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationFrom
                    </label>
                    <input
                      type="number"
                      id="DesensitizationFrom"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Desensitization"] !== null ? editActionData['Additional Action']["Desensitization"]['DesensitizationFrom'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Desensitization", "DesensitizationFrom")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 32768 - 32767"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="DesensitizationTo" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationTo
                    </label>
                    <input
                      type="number"
                      id="DesensitizationTo"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Desensitization"] !== null ? editActionData['Additional Action']["Desensitization"]['DesensitizationTo'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Desensitization", "DesensitizationTo")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-65535"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="DesensitizationRegex" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationRegex
                    </label>
                    <input
                      type="text"
                      id="DesensitizationRegex"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Desensitization"] !== null ? editActionData['Additional Action']["Desensitization"]['DesensitizationRegex'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Desensitization", "DesensitizationRegex")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: aaa,bbb"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="DesensitizationSetHex" className="form-label" style={{ marginBottom: '0px' }}>
                      DesensitizationSetHex
                    </label>
                    <input
                      type="number"
                      id="DesensitizationSetHex"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Desensitization"] !== null ? editActionData['Additional Action']["Desensitization"]['DesensitizationSetHex'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Desensitization", "DesensitizationSetHex")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-255"
                    />
                  </div>
                </Col>




                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Refill DMAC Hash</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Refill DMAC Hash Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Refill DMAC Hash Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Refill DMAC Hash"] !== null ? editActionData['Additional Action']["Refill DMAC Hash"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Refill DMAC Hash", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="HashModulus" className="form-label" style={{ marginBottom: '0px' }}>
                      HashModulus
                    </label>
                    <input
                      type="number"
                      id="HashModulus"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Refill DMAC Hash"] !== null ? editActionData['Additional Action']["Refill DMAC Hash"]['HashModulus'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Refill DMAC Hash", "HashModulus")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 1-65535"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="IpLen" className="form-label" style={{ marginBottom: '0px' }}>
                      IpLen
                    </label>
                    <input
                      type="number"
                      id="IpLen"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Refill DMAC Hash"] !== null ? editActionData['Additional Action']["Refill DMAC Hash"]['IpLen'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Refill DMAC Hash", "IpLen")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 1-4"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="FillZeroEnable" className="form-label" style={{ marginBottom: '0px' }}>
                      FillZeroEnable
                    </label>
                    <input
                      type="number"
                      id="FillZeroEnable"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Refill DMAC Hash"] !== null ? editActionData['Additional Action']["Refill DMAC Hash"]['FillZeroEnable'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Refill DMAC Hash", "FillZeroEnable")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                </Col>







                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Sample Output</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Sample Output Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Sample Output Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Sample Output"] !== null ? editActionData['Additional Action']["Sample Output"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Sample Output", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Sample Output Interval Base" className="form-label" style={{ marginBottom: '0px' }}>
                      Sample Output Interval Base
                    </label>
                    <input
                      type="number"
                      id="Sample Output Interval Base"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Sample Output"] !== null ? editActionData['Additional Action']["Sample Output"]['Sample Output Interval Base'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Sample Output", "Sample Output Interval Base")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-65535"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Sample Output Interval Start" className="form-label" style={{ marginBottom: '0px' }}>
                      Sample Output Interval Start
                    </label>
                    <input
                      type="number"
                      id="Sample Output Interval Start"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Sample Output"] !== null ? editActionData['Additional Action']["Sample Output"]['Sample Output Interval Start'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Sample Output", "Sample Output Interval Start")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-655355"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Sample Output Interval End" className="form-label" style={{ marginBottom: '0px' }}>
                      Sample Output Interval End
                    </label>
                    <input
                      type="number"
                      id="Sample Output Interval End"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Sample Output"] !== null ? editActionData['Additional Action']["Sample Output"]['Sample Output Interval End'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Sample Output", "Sample Output Interval End")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-65535"
                    />
                  </div>
                </Col>





                <Col md="12 p-3 mb-2" style={{ background: "beige" }}>
                  <h5>Add MAC Tag</h5>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Add MAC Tag Switch" className="form-label" style={{ marginBottom: '0px' }}>
                      Switch
                    </label>
                    <input
                      type="number"
                      id="Add MAC Tag Switch"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add MAC Tag"] !== null ? editActionData['Additional Action']["Add MAC Tag"]['Switch'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add MAC Tag", "Switch")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Mac Tag Port Type" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Port Type
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Port Type"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add MAC Tag"] !== null ? editActionData['Additional Action']["Add MAC Tag"]['Mac Tag Port Type'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add MAC Tag", "Mac Tag Port Type")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Mac Tag Region" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Region
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Region"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add MAC Tag"] !== null ? editActionData['Additional Action']["Add MAC Tag"]['Mac Tag Region'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add MAC Tag", "Mac Tag Region")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Mac Tag Small Province" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Small Province
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Small Province"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add MAC Tag"] !== null ? editActionData['Additional Action']["Add MAC Tag"]['Mac Tag Small Province'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add MAC Tag", "Mac Tag Small Province")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 77"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label htmlFor="Mac Tag Big Province" className="form-label" style={{ marginBottom: '0px' }}>
                      Mac Tag Big Province
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Big Province"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add MAC Tag"] !== null ? editActionData['Additional Action']["Add MAC Tag"]['Mac Tag Big Province'] : ""}
                      defaultValue={checkaditionalaction("Additional Action", "Add MAC Tag", "Mac Tag Big Province")}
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
                <button type="submit" className="btn btn-success">Update</button>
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
