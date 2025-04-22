import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { MultiSelect } from "react-multi-select-component";
import { useFormik } from "formik";
import {
  Global_Interface_Type,
  Global_Erspan_Type,
  Global_Designated_Strip,
  Global_slice_type,
  Global_desensitization_offset_type,
  Global_sample_output_mode,
  Gloabl_sample_output_layer_type,
  Global_load_balance_mode,
} from "../../../../common/globalfields";
import { GET_ELAG_STATS } from "../../../../helpers/url_helper";
import axios from "axios";
import ToggleSwitch from "./ToggleSwitch";
import {
  ModalFooter,
  Row,
  Col,
  ModalHeader,
  ModalBody,
  Card,
} from "reactstrap";
import { useParams } from "react-router-dom";
import {
  getActionData,
  deleteActionData,
  updateActionData,
  getSflowConfigData,
  createActionData,
} from "../../../../store/AdvancedPacketBroker/action";
import { CardTitle, Modal, CardText, CardBody, CardHeader } from "reactstrap";
import { DeleteButton, EditButton, AddButton } from "../CommonStyle";

const ActionConfiguration = () => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [deletedActionId, setDeletedActionId] = useState(null);
  const [selectedFromOptions, setSelectedFromOptions] = useState(null);
  const [selectedCpuVlanInterfaces, setSelectedCpuVlanInterfaces] = useState(
    []
  );
  const [selectedEditCpuVlanInterfaces, setSelectedEditCpuVlanInterfaces] =
    useState([]);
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
  const [erspanSwitchValue, setErspanSwitchValue] = useState(0);
  const [cpuVlanSwitchValue, setCpuVlanSwitchValue] = useState(0);
  const [editMacSwitchValue, setEditMacSwitchValue] = useState(0);
  const [tenantTagSwitchValue, setTenantTagSwitchValue] = useState(0);
  const [vlanSwitchValue, setVlanSwitchValue] = useState(0);
  const [designatedStripSwitchValue, setDesignatedStripSwitchValue] =
    useState(0);
  const [timeStampingSwitchValue, setTimeStampingSwitchValue] = useState(0);
  const [sliceSwitchValue, setSliceSwitchValue] = useState(0);
  const [vxlanEncapSwitchValue, setVxlanEncapSwitchValue] = useState(0);
  const [removeMplsSwitchValue, setRemoveMplsSwitchValue] = useState(0);
  const [removeVxlanSwitchValue, setRemoveVxlanSwitchValue] = useState(0);
  const [removeVlanSwitchValue, setRemoveVlanSwitchValue] = useState(0);
  const [removeGreSwitchValue, setRemoveGreSwitchValue] = useState(0);
  const [greEncapSwitchValue, setGreEncapSwitchValue] = useState(0);
  const [desensitizationSwitchValue, setDesensitizationSwitchValue] =
    useState(0);
  const [refillDmacSwitchValue, setRefillDmacSwitchValue] = useState(0);
  const [sampleOutputSwitchValue, setSampleOutputSwitchValue] = useState(0);
  const [macTagSwitchValue, setMacTagSwitchValue] = useState(0);

  const { pro_actionLoading, pro_getactiondata, pro_getsflowconfig } =
    useSelector((state) => ({
      pro_actionLoading: state?.AdvancedPP_reducer?.pro_actionLoading,
      pro_getactiondata: state?.AdvancedPP_reducer?.pro_getactiondata,
      pro_getsflowconfig: state?.AdvancedPP_reducer?.pro_getsflowconfig,
    }));

  useEffect(() => {
    dispatch(getActionData({ deviceId: deviceIpAddress }));
    dispatch(getSflowConfigData(deviceIpAddress));
  }, [deviceIpAddress]);

  const transformInputToOutput = (inputData) => {
    return Object.keys(inputData !== undefined ? inputData : {}).map((key) => ({
      value: key,
      label: key,
    }));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(GET_ELAG_STATS, {
          deviceId: deviceIpAddress,
        });
        setSelectedFromOptions(
          response !== undefined &&
            response !== null &&
            !Array.isArray(response)
            ? response.Id
            : {}
        );
      } catch (error) {
        console.log("Error fetching data");
      } finally {
        console.log("done");
      }
    };

    fetchData();
    setSelectedFromOptions(
      transformInputToOutput(pro_getsflowconfig["Interface Id"])
    );
  }, [dispatch]);

  useEffect(() => {
    if (!pro_actionLoading) {
      dispatch(getActionData({ deviceId: deviceIpAddress }));
    }
  }, [!pro_actionLoading]);
  const options = transformInputToOutput(pro_getsflowconfig["Interface Id"]);
  const [selected, setSelected] = useState([]);
  useEffect(() => {
    if (deletedActionId && pro_actionLoading === false) {
      dispatch(getActionData({ deviceId: deviceIpAddress }));
      setDeletedActionId(null); // Reset only after loading is complete
    }
  }, [deletedActionId, pro_actionLoading, deviceIpAddress]);

  // 3. Update the delete handler
  const handleDelete = (groupid) => {
    setDeletedActionId(groupid);
    dispatch(
      deleteActionData({
        deviceId: deviceIpAddress,
        id: parseInt(groupid),
      })
    );
  };

  // Effect for handling deletion and refresh
  useEffect(() => {
    if (deletedActionId && !pro_actionLoading) {
      dispatch(getActionData({ deviceId: deviceIpAddress }));
      setDeletedActionId(null);
    }
  }, [pro_actionLoading, deletedActionId]);

  const handleRefresh = () => {
    deviceIpAddress &&
    dispatch(getActionData({ deviceId: deviceIpAddress }));
  };


  const createNewAction = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: true,
    initialValues: {},
    onSubmit: async (values) => {
      const basic_action = {};
      [
        "Type",
        "Interfaces",
        "Load Balance Mode",
        "Load Balance Weight",
        "Elags",
      ].forEach((param) => {
        if (param in values && values[param]) {
          basic_action[param] = values[param];
        }
      });
      if (values.Elags) {
        basic_action["Elags"] = values.Elags.split(",").map((num) =>
          parseInt(num.trim())
        );
      }
      const add_cpu_vlan = {};
      [
        "Cpu Vlan Interfaces",
        "Cpu Vlan Load Balance Mode",
        "Cpu Vlan Load Balance Weight",
      ].forEach((param) => {
        if (param in values && values[param]) {
          add_cpu_vlan[param] = values[param];
        }
      });
      if (selectedCpuVlanInterfaces.length > 0) {
        add_cpu_vlan["Cpu Vlan Interfaces"] = selectedCpuVlanInterfaces.map(
          (item) => item.value
        );
      }
      const edit_mac = {};
      ["Edit Mac Source", "Edit Mac Destination", "Edit Mac Type"].forEach(
        (param) => {
          if (param === "Edit MAC Switch") {
            edit_mac["Switch"] = values[param];
          } else if (param in values && values[param]) {
            edit_mac[param] = values[param];
          }
        }
      );
      const add_mac_tag = {};
      [
        "Mac Tag Port Type",
        "Mac Tag Region",
        "Mac Tag Small Province",
        "Mac Tag Big Province",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Add MAC Tag Switch"
            ? (add_mac_tag["Switch"] = values[param])
            : (add_mac_tag[param] = values[param]);
        }
      });
      const sample_output = {};
      [
        "Sample Output Interval Base",
        "Sample Output Interval Start",
        "Sample Output Interval End",
        "Sample Output Mode",
        "Sample Output Layer Type",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Sample Output Switch"
            ? (sample_output["Switch"] = values[param])
            : (sample_output[param] = values[param]);
        }
      });
      const refill_dmac_hash = {};
      ["Hash Modulus", "Ip Length", "Fill Zero Enable"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Refill DMAC Hash Switch"
            ? (refill_dmac_hash["Switch"] = values[param])
            : (refill_dmac_hash[param] = values[param]);
        }
      });
      const desensitization = {};
      [
        "Desensitization Select Mode",
        "Desensitization From",
        "Desensitization To",
        "Desensitization Times",
        "Desensitization Regex",
        "Desensitization Mode",
        "Desensitization Set Hex",
        "Desensitization Keyword Offset",
        "Desensitization Keyword Length",
        "Desensitization Offset Type",
        "Desensitization Offset",
        "Desensitization Length",
        "Desensitization Rc4 Key",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Desensitization Switch"
            ? (desensitization["Switch"] = values[param])
            : (desensitization[param] = values[param]);
        }
      });
      if (values["Desensitization Regex"]) {
        desensitization["Desensitization Regex"] = values[
          "Desensitization Regex"
        ]
          .split(",")
          .map((str) => str.trim());
      }
      if (values["Desensitization Keyword Offset"]) {
        desensitization["Desensitization Keyword Offset"] = values[
          "Desensitization Keyword Offset"
        ]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }

      // Convert Keyword Length string to array of integers
      if (values["Desensitization Keyword Length"]) {
        desensitization["Desensitization Keyword Length"] = values[
          "Desensitization Keyword Length"
        ]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }
      const gre_encapsulation = {};
      ["Gre Destination Mac", "Gre Destination Ip", "Gre Dscp"].forEach(
        (param) => {
          if (param in values && values[param]) {
            param === "GRE Encapsulation Switch"
              ? (gre_encapsulation["Switch"] = values[param])
              : (gre_encapsulation[param] = values[param]);
          }
        }
      );
      const remove_tunnel_header_gre = {};
      ["Remove Tunnel Header Gre Update Crc"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header GRE Switch"
            ? (remove_tunnel_header_gre["Switch"] = values[param])
            : (remove_tunnel_header_gre[param] = values[param]);
        }
      });
      const remove_tunnel_header_vlan = {};
      ["Vlan Layers"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header VLAN Switch"
            ? (remove_tunnel_header_vlan["Switch"] = values[param])
            : (remove_tunnel_header_vlan[param] = values[param]);
        }
      });
      if (values["Vlan Layers"]) {
        remove_tunnel_header_vlan["Vlan Layers"] = values["Vlan Layers"]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }
      const remove_tunnel_header_vxlan = {};
      ["Vxlan Layers"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header VXLAN Switch"
            ? (remove_tunnel_header_vxlan["Switch"] = values[param])
            : (remove_tunnel_header_vxlan[param] = values[param]);
        }
      });
      if (values["Vxlan Layers"]) {
        remove_tunnel_header_vxlan["Vxlan Layers"] = values["Vxlan Layers"]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }
      const remove_tunnel_header_mpls = {};
      ["Mpls Layers"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header MPLS Switch"
            ? (remove_tunnel_header_mpls["Switch"] = values[param])
            : (remove_tunnel_header_mpls[param] = values[param]);
        }
      });
      if (values["Mpls Layers"]) {
        remove_tunnel_header_mpls["Mpls Layers"] = values["Mpls Layers"]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }
      const vxlan_encapsulation = {};
      [
        "Vxlan Destination Mac",
        "Vxlan Destination Ip",
        "Vxlan Destination Port",
        "Vxlan Vni",
        "Vxlan Dscp",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "VXLAN Encapsulation Switch"
            ? (vxlan_encapsulation["Switch"] = values[param])
            : (vxlan_encapsulation[param] = values[param]);
        }
      });
      const slice = {};
      ["Slice Bytes", "Slice Type", "Slice Flag Update"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Slice Switch"
            ? (slice["Switch"] = values[param])
            : (slice[param] = values[param]);
        }
      });
      const time_stamping = {};
      [""].forEach((param) => {
        if (param in values && values[param]) {
          param === "Time Stamping Switch"
            ? (time_stamping["Switch"] = values[param])
            : (time_stamping[param] = values[param]);
        }
      });
      const designated_strip = {};
      ["Strip Type Of Offset", "Strip Offset", "Strip Length"].forEach(
        (param) => {
          if (param in values && values[param]) {
            param === "Designated Strip Switch"
              ? (designated_strip["Switch"] = values[param])
              : (designated_strip[param] = values[param]);
          }
        }
      );
      const add_vlan = {};
      ["Vlan Load Balance Mode", "Load Balance Weight"].forEach((param) => {
        if (param in values && values[param]) {
          add_vlan[param] = values[param];
        }
      });

      // Convert Vlans string to array of integers
      if (values.Vlans) {
        add_vlan["Vlans"] = values.Vlans.split(",").map((num) =>
          parseInt(num.trim())
        );
      }

      // Handle switch separately
      if (values["Add VLAN Switch"]) {
        add_vlan["Switch"] = values["Add VLAN Switch"];
      }
      const add_tenant_tag = {};
      ["Tenant Vni", "Tenant Id"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Add Tenant Tag Switch"
            ? (add_tenant_tag["Switch"] = values[param])
            : (add_tenant_tag[param] = values[param]);
        }
      });
      const erspan_encapsulation = {};
      [
        "Erspan Encapsulation Switch",
        "Erspan Destination Mac",
        "Erspan Destination Ip",
        "Erspan Type",
        "Erspan Dscp",
        "Erspan Session Id",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Erspan Encapsulation Switch"
            ? (erspan_encapsulation["Switch"] = values[param])
            : (erspan_encapsulation[param] = values[param]);
        }
      });

      if (erspanSwitchValue !== undefined) {
        erspan_encapsulation["Switch"] = erspanSwitchValue;
      }
      if (cpuVlanSwitchValue !== undefined) {
        add_cpu_vlan["Switch"] = cpuVlanSwitchValue;
      }
      if (editMacSwitchValue !== undefined) {
        edit_mac["Switch"] = editMacSwitchValue;
      }
      if (tenantTagSwitchValue !== undefined) {
        add_tenant_tag["Switch"] = tenantTagSwitchValue;
      }
      if (vlanSwitchValue !== undefined) {
        add_vlan["Switch"] = vlanSwitchValue;
      }
      if (designatedStripSwitchValue !== undefined) {
        designated_strip["Switch"] = designatedStripSwitchValue;
      }
      if (timeStampingSwitchValue !== undefined) {
        time_stamping["Switch"] = timeStampingSwitchValue;
      }
      if (sliceSwitchValue !== undefined) {
        slice["Switch"] = sliceSwitchValue;
      }
      if (vxlanEncapSwitchValue !== undefined) {
        vxlan_encapsulation["Switch"] = vxlanEncapSwitchValue;
      }
      if (removeMplsSwitchValue !== undefined) {
        remove_tunnel_header_mpls["Switch"] = removeMplsSwitchValue;
      }
      if (removeVxlanSwitchValue !== undefined) {
        remove_tunnel_header_vxlan["Switch"] = removeVxlanSwitchValue;
      }
      if (removeVlanSwitchValue !== undefined) {
        remove_tunnel_header_vlan["Switch"] = removeVlanSwitchValue;
      }
      if (removeGreSwitchValue !== undefined) {
        remove_tunnel_header_gre["Switch"] = removeGreSwitchValue;
      }
      if (greEncapSwitchValue !== undefined) {
        gre_encapsulation["Switch"] = greEncapSwitchValue;
      }
      if (desensitizationSwitchValue !== undefined) {
        desensitization["Switch"] = desensitizationSwitchValue;
      }
      if (refillDmacSwitchValue !== undefined) {
        refill_dmac_hash["Switch"] = refillDmacSwitchValue;
      }
      if (sampleOutputSwitchValue !== undefined) {
        sample_output["Switch"] = sampleOutputSwitchValue;
      }
      if (macTagSwitchValue !== undefined) {
        add_mac_tag["Switch"] = macTagSwitchValue;
      }

      const createbasicaction = (requestParams, actionid, basic_action) => {
        if (Object.keys(basic_action).length > 0) {
          requestParams["Id"][actionid]["Basis Action"] = basic_action;
        }
      };

      const createadvancedaction = (
        requestParams,
        actionid,
        condition1,
        condition2,
        advanced_action
      ) => {
        if (Object.keys(advanced_action).length > 0) {
          requestParams["Id"][actionid][condition1][condition2] =
            advanced_action;
        }
      };

      var interfaceLists = selected.map((item) => item.value);
      if (interfaceLists.length > 0) {
        basic_action["Interfaces"] = interfaceLists;
      }

      const requestParams = {
        deviceId: deviceIpAddress,
        isUpdate: false,
        Id: {},
      };

      requestParams["Id"][values.actionid] = {};
      requestParams["Id"][values.actionid]["Basis Action"] = {};
      //requestParams["Id"][values.actionid]["Basis Action"] = basic_action
      createbasicaction(requestParams, values.actionid, basic_action);
      requestParams["Id"][values.actionid]["Additional Action"] = {};
      // requestParams["Id"][values.actionid]['Additional Action']["Erspan Encapsulation"] = erspan_encapsulation
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Erspan Encapsulation",
        erspan_encapsulation
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Add CPU VLAN",
        add_cpu_vlan
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Add MAC Tag"] = add_mac_tag
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Add MAC Tag",
        add_mac_tag
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Sample Output"] = sample_output
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Sample Output",
        sample_output
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Refill DMAC Hash"] = refill_dmac_hash
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Refill DMAC Hash",
        refill_dmac_hash
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Desensitization"] = desensitization
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Desensitization",
        desensitization
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header GRE"] = remove_tunnel_header_gre
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header GRE",
        remove_tunnel_header_gre
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header VLAN"] = remove_tunnel_header_vlan
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header VLAN",
        remove_tunnel_header_vlan
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header VXLAN"] = remove_tunnel_header_vxlan
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header VXLAN",
        remove_tunnel_header_vxlan
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header MPLS"] = remove_tunnel_header_mpls
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header MPLS",
        remove_tunnel_header_mpls
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Slice"] = slice
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Slice",
        slice
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Time Stamping"] = time_stamping
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Time Stamping",
        time_stamping
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Designated Strip"] = designated_strip
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Designated Strip",
        designated_strip
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Add VLAN"] = add_vlan
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Add VLAN",
        add_vlan
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Add Tenant Tag"] = add_tenant_tag
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Add Tenant Tag",
        add_tenant_tag
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Edit MAC",
        edit_mac
      );
      // requestParams["Id"][values.actionid]['Additional Action']["GRE Encapsulation"] = gre_encapsulation
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "GRE Encapsulation",
        gre_encapsulation
      );
      // requestParams["Id"][values.actionid]['Additional Action']["VXLAN Encapsulation"] = vxlan_encapsulation
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "VXLAN Encapsulation",
        vxlan_encapsulation
      );
      //return;
      if (
        !Object.keys(requestParams["Id"][values.actionid]["Additional Action"])
          .length > 0
      ) {
        delete requestParams["Id"][values.actionid]["Additional Action"];
      }
      if (
        !Object.keys(requestParams["Id"][values.actionid]["Basis Action"])
          .length > 0
      ) {
        delete requestParams["Id"][values.actionid]["Basis Action"];
      }
      dispatch(createActionData(requestParams))
        .then(() => {
          resetForm(); // Make sure resetForm is called after successful creation
          dispatch(getActionData({ deviceId: deviceIpAddress }));
          setmodal_list(false); // Close the modal after submission
        })
        .catch((error) => {
          console.error("Error creating action:", error);
        });
    },
  });

  // Improve the resetForm function to ensure all state is cleared
  const resetForm = () => {
    // Reset all toggle switches
    setErspanSwitchValue(0);
    setCpuVlanSwitchValue(0);
    setEditMacSwitchValue(0);
    setTenantTagSwitchValue(0);
    setVlanSwitchValue(0);
    setDesignatedStripSwitchValue(0);
    setTimeStampingSwitchValue(0);
    setSliceSwitchValue(0);
    setVxlanEncapSwitchValue(0);
    setRemoveMplsSwitchValue(0);
    setRemoveVxlanSwitchValue(0);
    setRemoveVlanSwitchValue(0);
    setRemoveGreSwitchValue(0);
    setGreEncapSwitchValue(0);
    setDesensitizationSwitchValue(0);
    setRefillDmacSwitchValue(0);
    setSampleOutputSwitchValue(0);
    setMacTagSwitchValue(0);

    // Reset selected interfaces
    setSelected([]);
    setSelectedCpuVlanInterfaces([]);
    setSelectedEditCpuVlanInterfaces([]);

    // Clear the editActionData and actionId
    setEditActionData({});
    setActionId(null);

    // Reset the forms completely
    createNewAction.resetForm();
    updateAction.resetForm();

    // Close the modals
    setmodal_list(false);
    setmodal_list2(false);
  };
  // Add this after successful form submission in createNewAction.onSubmit

  const checkbasicaction = (key, value) => {
    return editActionData[key] !== undefined &&
      editActionData[key] !== null &&
      editActionData[key][value] !== null
      ? editActionData[key][value]
      : "";
  };

  const checkaditionalaction = (key, value, result) => {
    return editActionData[key] !== undefined &&
      editActionData[key] !== null &&
      editActionData[key][value] !== null
      ? editActionData[key][value][result]
      : "";
  };

  useEffect(() => {
    if (
      editActionData?.["Additional Action"]?.["Add CPU VLAN"]?.[
        "Cpu Vlan Interfaces"
      ]
    ) {
      const initialCpuVlanInterfaces = editActionData["Additional Action"][
        "Add CPU VLAN"
      ]["Cpu Vlan Interfaces"].map((interfaceItem) => ({
        label: interfaceItem,
        value: interfaceItem,
      }));
      setSelectedEditCpuVlanInterfaces(initialCpuVlanInterfaces);
    } else {
      setSelectedEditCpuVlanInterfaces([]);
    }
  }, [editActionData]);

  // Update the useEffect to handle initial value
  useEffect(() => {
    setErspanSwitchValue(
      Number(
        checkaditionalaction(
          "Additional Action",
          "Erspan Encapsulation",
          "Switch"
        )
      ) || 0
    );
    setCpuVlanSwitchValue(
      Number(
        checkaditionalaction("Additional Action", "Add CPU VLAN", "Switch")
      ) || 0
    );
    setEditMacSwitchValue(
      Number(checkaditionalaction("Additional Action", "Edit MAC", "Switch")) ||
        0
    );
    setTenantTagSwitchValue(
      Number(
        checkaditionalaction("Additional Action", "Add Tenant Tag", "Switch")
      ) || 0
    );
    setVlanSwitchValue(
      Number(checkaditionalaction("Additional Action", "Add VLAN", "Switch")) ||
        0
    );
    setDesignatedStripSwitchValue(
      Number(
        checkaditionalaction("Additional Action", "Designated Strip", "Switch")
      ) || 0
    );
    setTimeStampingSwitchValue(
      Number(
        checkaditionalaction("Additional Action", "Time Stamping", "Switch")
      ) || 0
    );
    setSliceSwitchValue(
      Number(checkaditionalaction("Additional Action", "Slice", "Switch")) || 0
    );
    setVxlanEncapSwitchValue(
      Number(
        checkaditionalaction(
          "Additional Action",
          "VXLAN Encapsulation",
          "Switch"
        )
      ) || 0
    );
    setRemoveMplsSwitchValue(
      Number(
        checkaditionalaction(
          "Additional Action",
          "Remove Tunnel Header MPLS",
          "Switch"
        )
      ) || 0
    );
    setRemoveVxlanSwitchValue(
      Number(
        checkaditionalaction(
          "Additional Action",
          "Remove Tunnel Header VXLAN",
          "Switch"
        )
      ) || 0
    );
    setRemoveVlanSwitchValue(
      Number(
        checkaditionalaction(
          "Additional Action",
          "Remove Tunnel Header VLAN",
          "Switch"
        )
      ) || 0
    );
    setRemoveGreSwitchValue(
      Number(
        checkaditionalaction(
          "Additional Action",
          "Remove Tunnel Header GRE",
          "Switch"
        )
      ) || 0
    );
    setGreEncapSwitchValue(
      Number(
        checkaditionalaction("Additional Action", "GRE Encapsulation", "Switch")
      ) || 0
    );
    setDesensitizationSwitchValue(
      Number(
        checkaditionalaction("Additional Action", "Desensitization", "Switch")
      ) || 0
    );
    setRefillDmacSwitchValue(
      Number(
        checkaditionalaction("Additional Action", "Refill DMAC Hash", "Switch")
      ) || 0
    );
    setSampleOutputSwitchValue(
      Number(
        checkaditionalaction("Additional Action", "Sample Output", "Switch")
      ) || 0
    );
    setMacTagSwitchValue(
      Number(
        checkaditionalaction("Additional Action", "Add MAC Tag", "Switch")
      ) || 0
    );
  }, [editActionData]);

  const updateAction = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: true,
    initialValues: {},
    onSubmit: async (values) => {
      if (!values.actionId) {
        values.actionId = actionId; // Use the state variable that was set when opening the edit modal
      }
      const basic_action = {};
      [
        "Type",
        "Interfaces",
        "Load Balance Mode",
        "Load Balance Weight",
        "Elags",
      ].forEach((param) => {
        if (param in values && values[param]) {
          basic_action[param] = values[param];
        }
      });

      if (selected.length > 0) {
        basic_action["Interfaces"] = selected.map((item) => item.value);
      }

      if (selected.length > 0) {
        basic_action["Load Balance Mode"] = selected.map((item) => item.value);
      }

      if (values.Elags) {
        basic_action["Elags"] = values.Elags.split(",").map((num) =>
          parseInt(num.trim())
        );
      }

      const add_cpu_vlan = {};
      [
        "Cpu Vlan Interfaces",
        "Cpu Vlan Load Balance Mode",
        "Cpu Vlan Load Balance Weight",
      ].forEach((param) => {
        if (param in values && values[param]) {
          add_cpu_vlan[param] = values[param];
        }
      });
      if (selectedEditCpuVlanInterfaces.length > 0) {
        add_cpu_vlan["Cpu Vlan Interfaces"] = selectedEditCpuVlanInterfaces.map(
          (item) => item.value
        );
      }
      const edit_mac = {};
      ["Edit Mac Source", "Edit Mac Destination", "Edit Mac Type"].forEach(
        (param) => {
          if (param === "Edit MAC Switch") {
            edit_mac["Switch"] = values[param];
          } else if (param in values && values[param]) {
            edit_mac[param] = values[param];
          }
        }
      );
      const add_mac_tag = {};
      [
        "Mac Tag Port Type",
        "Mac Tag Region",
        "Mac Tag Small Province",
        "Mac Tag Big Province",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Add MAC Tag Switch"
            ? (add_mac_tag["Switch"] = values[param])
            : (add_mac_tag[param] = values[param]);
        }
      });
      const sample_output = {};
      [
        "Sample Output Interval Base",
        "Sample Output Interval Start",
        "Sample Output Interval End",
        "Sample Output Mode",
        "Sample Output Layer Type",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Sample Output Switch"
            ? (sample_output["Switch"] = values[param])
            : (sample_output[param] = values[param]);
        }
      });
      const refill_dmac_hash = {};
      ["Hash Modulus", "Ip Length", "Fill Zero Enable"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Refill DMAC Hash Switch"
            ? (refill_dmac_hash["Switch"] = values[param])
            : (refill_dmac_hash[param] = values[param]);
        }
      });
      const desensitization = {};
      [
        "Desensitization Select Mode",
        "Desensitization From",
        "Desensitization To",
        "Desensitization Regex",
        "Desensitization Mode",
        "Desensitization Set Hex",
        "Desensitization Keyword Offset",
        "Desensitization Keyword Length",
        "Desensitization Offset Type",
        "Desensitization Offset",
        "Desensitization Length",
        "Desensitization Rc4 Key",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Desensitization Switch"
            ? (desensitization["Switch"] = values[param])
            : (desensitization[param] = values[param]);
        }
      });
      if (values["Desensitization Regex"]) {
        desensitization["Desensitization Regex"] = values[
          "Desensitization Regex"
        ]
          .split(",")
          .map((str) => str.trim());
      }
      // Convert Keyword Offset string to array of integers
      if (values["Desensitization Keyword Offset"]) {
        desensitization["Desensitization Keyword Offset"] = values[
          "Desensitization Keyword Offset"
        ]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }

      // Convert Keyword Length string to array of integers
      if (values["Desensitization Keyword Length"]) {
        desensitization["Desensitization Keyword Length"] = values[
          "Desensitization Keyword Length"
        ]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }
      const gre_encapsulation = {};
      ["Gre Destination Mac", "Gre Destination Ip", "Gre Dscp"].forEach(
        (param) => {
          if (param in values && values[param]) {
            param === "GRE Encapsulation Switch"
              ? (gre_encapsulation["Switch"] = values[param])
              : (gre_encapsulation[param] = values[param]);
          }
        }
      );
      const remove_tunnel_header_gre = {};
      ["Remove Tunnel Header Gre Update Crc"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header GRE Switch"
            ? (remove_tunnel_header_gre["Switch"] = values[param])
            : (remove_tunnel_header_gre[param] = values[param]);
        }
      });
      const remove_tunnel_header_vlan = {};
      ["Vlan Layers"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header VLAN Switch"
            ? (remove_tunnel_header_vlan["Switch"] = values[param])
            : (remove_tunnel_header_vlan[param] = values[param]);
        }
      });
      if (values["Vlan Layers"]) {
        remove_tunnel_header_vlan["Vlan Layers"] = values["Vlan Layers"]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }
      const remove_tunnel_header_vxlan = {};
      ["Vxlan Layers"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header VXLAN Switch"
            ? (remove_tunnel_header_vxlan["Switch"] = values[param])
            : (remove_tunnel_header_vxlan[param] = values[param]);
        }
      });
      if (values["Vxlan Layers"]) {
        remove_tunnel_header_vxlan["Vxlan Layers"] = values["Vxlan Layers"]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }
      const remove_tunnel_header_mpls = {};
      ["Mpls Layers"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header MPLS Switch"
            ? (remove_tunnel_header_mpls["Switch"] = values[param])
            : (remove_tunnel_header_mpls[param] = values[param]);
        }
      });
      if (values["Mpls Layers"]) {
        remove_tunnel_header_mpls["Mpls Layers"] = values["Mpls Layers"]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }
      const vxlan_encapsulation = {};
      [
        "Vxlan Destination Mac",
        "Vxlan Destination Ip",
        "Vxlan Destination Port",
        "Vxlan Vni",
        "Vxlan Dscp",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "VXLAN Encapsulation Switch"
            ? (vxlan_encapsulation["Switch"] = values[param])
            : (vxlan_encapsulation[param] = values[param]);
        }
      });
      const slice = {};
      ["Slice Bytes", "Slice Type", "Slice Flag Update"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Slice Switch"
            ? (slice["Switch"] = values[param])
            : (slice[param] = values[param]);
        }
      });
      const time_stamping = {};
      [""].forEach((param) => {
        if (param in values && values[param]) {
          param === "Time Stamping Switch"
            ? (time_stamping["Switch"] = values[param])
            : (time_stamping[param] = values[param]);
        }
      });
      const designated_strip = {};
      ["Strip Type Of Offset", "Strip Offset", "Strip Length"].forEach(
        (param) => {
          if (param in values && values[param]) {
            param === "Designated Strip Switch"
              ? (designated_strip["Switch"] = values[param])
              : (designated_strip[param] = values[param]);
          }
        }
      );
      const add_vlan = {};
      ["Vlan Load Balance Mode", "Load Balance Weight"].forEach((param) => {
        if (param in values && values[param]) {
          add_vlan[param] = values[param];
        }
      });

      // Convert Vlans string to array of integers
      if (values.Vlans) {
        add_vlan["Vlans"] = values.Vlans.split(",").map((num) =>
          parseInt(num.trim())
        );
      }

      // Handle switch separately
      if (values["Add VLAN Switch"]) {
        add_vlan["Switch"] = values["Add VLAN Switch"];
      }
      const add_tenant_tag = {};
      ["Tenant Vni", "Tenant Id"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Add Tenant Tag Switch"
            ? (add_tenant_tag["Switch"] = values[param])
            : (add_tenant_tag[param] = values[param]);
        }
      });
      const erspan_encapsulation = {};
      [
        "Erspan Encapsulation Switch",
        "Erspan Destination Mac",
        "Erspan Destination Ip",
        "Erspan Type",
        "Erspan Dscp",
        "Erspan Session Id",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Erspan Encapsulation Switch"
            ? (erspan_encapsulation["Switch"] = values[param])
            : (erspan_encapsulation[param] = values[param]);
        }
      });

      // var interfaceLists = selected.map(item => item.value)
      // if (interfaceLists.length > 0) {
      //   basic_action["Interfaces"] = interfaceLists
      // }

      if (values["Load Balance Mode"]) {
        basic_action["Load Balance Mode"] = values["Load Balance Mode"];
      }

      // var loadBalanceList = selected.map(item => item.value);
      // if (loadBalanceList.length > 0) {
      //   basic_action["Load Balance Mode"] = loadBalanceList
      // }

      if (erspanSwitchValue !== undefined) {
        erspan_encapsulation["Switch"] = erspanSwitchValue;
      }
      if (cpuVlanSwitchValue !== undefined) {
        add_cpu_vlan["Switch"] = cpuVlanSwitchValue;
      }
      if (editMacSwitchValue !== undefined) {
        edit_mac["Switch"] = editMacSwitchValue;
      }
      if (tenantTagSwitchValue !== undefined) {
        add_tenant_tag["Switch"] = tenantTagSwitchValue;
      }
      if (vlanSwitchValue !== undefined) {
        add_vlan["Switch"] = vlanSwitchValue;
      }
      if (designatedStripSwitchValue !== undefined) {
        designated_strip["Switch"] = designatedStripSwitchValue;
      }
      if (timeStampingSwitchValue !== undefined) {
        time_stamping["Switch"] = timeStampingSwitchValue;
      }
      if (sliceSwitchValue !== undefined) {
        slice["Switch"] = sliceSwitchValue;
      }
      if (vxlanEncapSwitchValue !== undefined) {
        vxlan_encapsulation["Switch"] = vxlanEncapSwitchValue;
      }
      if (removeMplsSwitchValue !== undefined) {
        remove_tunnel_header_mpls["Switch"] = removeMplsSwitchValue;
      }
      if (removeVxlanSwitchValue !== undefined) {
        remove_tunnel_header_vxlan["Switch"] = removeVxlanSwitchValue;
      }
      if (removeVlanSwitchValue !== undefined) {
        remove_tunnel_header_vlan["Switch"] = removeVlanSwitchValue;
      }
      if (removeGreSwitchValue !== undefined) {
        remove_tunnel_header_gre["Switch"] = removeGreSwitchValue;
      }
      if (greEncapSwitchValue !== undefined) {
        gre_encapsulation["Switch"] = greEncapSwitchValue;
      }
      if (desensitizationSwitchValue !== undefined) {
        desensitization["Switch"] = desensitizationSwitchValue;
      }
      if (refillDmacSwitchValue !== undefined) {
        refill_dmac_hash["Switch"] = refillDmacSwitchValue;
      }
      if (sampleOutputSwitchValue !== undefined) {
        sample_output["Switch"] = sampleOutputSwitchValue;
      }
      if (macTagSwitchValue !== undefined) {
        add_mac_tag["Switch"] = macTagSwitchValue;
      }

      const requestParams = {
        deviceId: deviceIpAddress,
        isUpdate: true,
        Id: {},
      };
      requestParams["Id"][actionId] = {};
      requestParams["Id"][actionId]["Basis Action"] = {};
      if (basic_action && Object.keys(basic_action).length > 0) {
        requestParams["Id"][actionId]["Basis Action"] = basic_action;
      }
      requestParams["Id"][actionId]["Additional Action"] = {};
      if (
        erspan_encapsulation &&
        Object.keys(erspan_encapsulation).length > 0
      ) {
        requestParams["Id"][actionId]["Additional Action"][
          "Erspan Encapsulation"
        ] = erspan_encapsulation;
      }
      if (add_mac_tag && Object.keys(add_mac_tag).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Add MAC Tag"] =
          add_mac_tag;
      }
      if (add_cpu_vlan && Object.keys(add_cpu_vlan).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Add CPU VLAN"] =
          add_cpu_vlan;
      }
      if (edit_mac && Object.keys(edit_mac).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Edit MAC"] =
          edit_mac;
      }
      if (sample_output && Object.keys(sample_output).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Sample Output"] =
          sample_output;
      }
      if (refill_dmac_hash && Object.keys(refill_dmac_hash).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Refill DMAC Hash"] =
          refill_dmac_hash;
      }
      if (desensitization && Object.keys(desensitization).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Desensitization"] =
          desensitization;
      }
      if (
        remove_tunnel_header_gre &&
        Object.keys(remove_tunnel_header_gre).length > 0
      ) {
        requestParams["Id"][actionId]["Additional Action"][
          "Remove Tunnel Header GRE"
        ] = remove_tunnel_header_gre;
      }
      if (
        remove_tunnel_header_vlan &&
        Object.keys(remove_tunnel_header_vlan).length > 0
      ) {
        requestParams["Id"][actionId]["Additional Action"][
          "Remove Tunnel Header VLAN"
        ] = remove_tunnel_header_vlan;
      }
      if (
        remove_tunnel_header_vxlan &&
        Object.keys(remove_tunnel_header_vxlan).length > 0
      ) {
        requestParams["Id"][actionId]["Additional Action"][
          "Remove Tunnel Header VXLAN"
        ] = remove_tunnel_header_vxlan;
      }
      if (
        remove_tunnel_header_mpls &&
        Object.keys(remove_tunnel_header_mpls).length > 0
      ) {
        requestParams["Id"][actionId]["Additional Action"][
          "Remove Tunnel Header MPLS"
        ] = remove_tunnel_header_mpls;
      }
      if (slice && Object.keys(slice).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Slice"] = slice;
      }
      if (time_stamping && Object.keys(time_stamping).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Time Stamping"] =
          time_stamping;
      }
      if (designated_strip && Object.keys(designated_strip).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Designated Strip"] =
          designated_strip;
      }
      if (add_vlan && Object.keys(add_vlan).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Add VLAN"] =
          add_vlan;
      }
      if (add_tenant_tag && Object.keys(add_tenant_tag).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Add Tenant Tag"] =
          add_tenant_tag;
      }
      if (gre_encapsulation && Object.keys(gre_encapsulation).length > 0) {
        requestParams["Id"][actionId]["Additional Action"][
          "GRE Encapsulation"
        ] = gre_encapsulation;
      }
      if (vxlan_encapsulation && Object.keys(vxlan_encapsulation).length > 0) {
        requestParams["Id"][actionId]["Additional Action"][
          "VXLAN Encapsulation"
        ] = vxlan_encapsulation;
      }

      if (
        Object.keys(requestParams["Id"][actionId]["Additional Action"])
          .length == 0
      ) {
        delete requestParams["Id"][actionId]["Additional Action"];
      }
      if (
        Object.keys(requestParams["Id"][actionId]["Basis Action"]).length == 0
      ) {
        delete requestParams["Id"][actionId]["Basis Action"];
      }
      //dispatch(updateActionData(requestParams))
      dispatch(updateActionData(requestParams));
      console.log("Request payload:", JSON.stringify(requestParams, null, 2));
    },
  });

  const handleSwitchChange = (value, setter, section) => {
    const numValue = Number(value);
    if (numValue === 0 || numValue === 1) {
      setter(numValue);

      updateAction.setFieldValue(`${section} Switch`, numValue);

      // Clear related fields when switch is turned off
      if (numValue === 0) {
        switch (section) {
          case "Erspan Encapsulation": {
            const erspanFields = [
              "Erspan Destination Mac",
              "Erspan Destination Ip",
              "Erspan Type",
              "Erspan Dscp",
              "Erspan Session Id",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(erspanFields.map((field) => [field, ""])),
            });
            erspanFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Add CPU VLAN": {
            const cpuVlanFields = [
              "Cpu Vlan Load Balance Mode",
              "Cpu Vlan Load Balance Weight",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(cpuVlanFields.map((field) => [field, ""])),
            });
            setSelectedEditCpuVlanInterfaces([]);
            cpuVlanFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Edit MAC": {
            const editMacFields = [
              "Edit Mac Source",
              "Edit Mac Destination",
              "Edit Mac Type",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(editMacFields.map((field) => [field, ""])),
            });
            editMacFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Add Tenant Tag": {
            const tenantFields = ["Tenant Vni", "Tenant Id"];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(tenantFields.map((field) => [field, ""])),
            });
            tenantFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Add VLAN": {
            const vlanFields = [
              "Vlans",
              "Vlan Load Balance Mode",
              "Load Balance Weight",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(vlanFields.map((field) => [field, ""])),
            });
            vlanFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Designated Strip": {
            const stripFields = [
              "Strip Type Of Offset",
              "Strip Offset",
              "Strip Length",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(stripFields.map((field) => [field, ""])),
            });
            stripFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Slice": {
            const sliceFields = [
              "Slice Bytes",
              "Slice Type",
              "Slice Flag Update",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(sliceFields.map((field) => [field, ""])),
            });
            sliceFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "VXLAN Encapsulation": {
            const vxlanFields = [
              "Vxlan Destination Mac",
              "Vxlan Destination Ip",
              "Vxlan Destination Port",
              "Vxlan Vni",
              "Vxlan Dscp",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(vxlanFields.map((field) => [field, ""])),
            });
            vxlanFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Remove Tunnel Header MPLS": {
            updateAction.setValues({
              ...updateAction.values,
              "Mpls Layers": "",
            });
            const element = document.getElementById("Mpls Layers");
            if (element) element.value = "";
            break;
          }

          case "Remove Tunnel Header VXLAN": {
            updateAction.setValues({
              ...updateAction.values,
              "Vxlan Layers": "",
            });
            const element = document.getElementById("Vxlan Layers");
            if (element) element.value = "";
            break;
          }

          case "Remove Tunnel Header VLAN": {
            updateAction.setValues({
              ...updateAction.values,
              "Vlan Layers": "",
            });
            const element = document.getElementById("Vlan Layers");
            if (element) element.value = "";
            break;
          }

          case "Remove Tunnel Header GRE": {
            updateAction.setValues({
              ...updateAction.values,
              "Remove Tunnel Header Gre Update Crc": "",
            });
            const element = document.getElementById(
              "Remove Tunnel Header Gre Update Crc"
            );
            if (element) element.value = "";
            break;
          }

          case "GRE Encapsulation": {
            const greEncapFields = [
              "Gre Destination Mac",
              "Gre Destination Ip",
              "Gre Dscp",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(greEncapFields.map((field) => [field, ""])),
            });
            greEncapFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Desensitization": {
            const desensitizationFields = [
              "Desensitization Select Mode",
              "Desensitization From",
              "Desensitization To",
              "Desensitization Times",
              "Desensitization Regex",
              "Desensitization Mode",
              "Desensitization Set Hex",
              "Desensitization Keyword Offset",
              "Desensitization Keyword Length",
              "Desensitization Offset Type",
              "Desensitization Offset",
              "Desensitization Length",
              "Desensitization Rc4 Key",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(
                desensitizationFields.map((field) => [field, ""])
              ),
            });
            desensitizationFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Refill DMAC Hash": {
            const hashFields = [
              "Hash Modulus",
              "Ip Length",
              "Fill Zero Enable",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(hashFields.map((field) => [field, ""])),
            });
            hashFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Sample Output": {
            const sampleFields = [
              "Sample Output Interval Base",
              "Sample Output Interval Start",
              "Sample Output Interval End",
              "Sample Output Mode",
              "Sample Output Layer Type",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(sampleFields.map((field) => [field, ""])),
            });
            sampleFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Add MAC Tag": {
            const macTagFields = [
              "Mac Tag Port Type",
              "Mac Tag Region",
              "Mac Tag Small Province",
              "Mac Tag Big Province",
            ];
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(macTagFields.map((field) => [field, ""])),
            });
            macTagFields.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }
        }
      }

      updateAction.handleChange({
        target: {
          id: `${section} Switch`,
          value: numValue,
        },
      });
    }
  };

  const handleAction = (key) => {
    setEditActionData(
      pro_getactiondata["Id"][key] !== undefined
        ? pro_getactiondata["Id"][key]
        : { Id: {} }
    );
    setActionId(key);

    updateAction.setFieldValue("actionId", key);
    if (pro_getactiondata["Id"][key]?.["Basis Action"]) {
      // Initialize the selected interfaces
      if (pro_getactiondata["Id"][key]?.["Basis Action"]?.["Interfaces"]) {
        const initialInterfaces = pro_getactiondata["Id"][key]["Basis Action"][
          "Interfaces"
        ].map((interfaceitem) => ({
          label: interfaceitem,
          value: interfaceitem,
        }));
        setSelected(initialInterfaces);
      } else {
        setSelected([]);
      }

      // Initialize CPU VLAN interfaces
      if (
        pro_getactiondata["Id"][key]?.["Additional Action"]?.["Add CPU VLAN"]?.[
          "Cpu Vlan Interfaces"
        ]
      ) {
        const initialCpuVlanInterfaces = pro_getactiondata["Id"][key][
          "Additional Action"
        ]["Add CPU VLAN"]["Cpu Vlan Interfaces"].map((interfaceitem) => ({
          label: interfaceitem,
          value: interfaceitem,
        }));
        setSelectedEditCpuVlanInterfaces(initialCpuVlanInterfaces);
      } else {
        setSelectedEditCpuVlanInterfaces([]);
      }
    }
    setmodal_list2(true);
  };

  return (
    <React.Fragment>
      <div style={{ padding: "10px" }}>
        <button
          id="refreshButton"
          onClick={handleRefresh}
          className="btn btn-success btn-sm float-right"
          style={{
            width: "28px",
            height: "28px",
            position: "absolute",
            right: "50px",
            padding: 6,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "4px",
            background: "#e6f3ff",
            border: "1px solid #0d6efd",
            color: "#0d6efd",
          }}
        >
         <i className="ri-refresh-line" style={{ fontSize: "14px" }}></i>
        </button>
        <button
          onClick={() => setmodal_list(true)}
          className="btn btn-success btn-sm float-right"
          style={{ position: "absolute", right: "20px", ...AddButton }}
        >
          <i className="ri-add-line" style={{ fontSize: "14px" }}></i>
        </button>
        <div style={{ display: "ruby" }}>
          {!Array.isArray(pro_getactiondata)
            ? Object.keys(pro_getactiondata?.ActionList).map(
                (key, actionId) => (
                  <Card
                    style={{
                      width: "14rem",
                      borderRadius: "4px",
                      marginTop: "3px",
                      marginBottom: "3px",
                      marginRight: "6px",
                    }}
                    key={actionId}
                  >
                    <CardHeader className="d-flex justify-content-between">
                      <CardTitle tag="h5">
                        <span>Action : {key}</span>
                      </CardTitle>
                      <div className="d-flex justify-content-end gap-1">
                        <button
                          onClick={() => handleAction(key)}
                          style={{ ...EditButton }}
                        >
                          <i className="ri-edit-line" />
                        </button>
                        <button
                          onClick={() => handleDelete(key)}
                          style={{ ...DeleteButton }}
                        >
                          <i className="ri-delete-bin-line" />
                        </button>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <CardText>
                        <b>Interfaces:</b>{" "}
                        {pro_getactiondata["Id"][key]?.["Basis Action"] !=
                        undefined
                          ? Object.values(
                              pro_getactiondata["Id"][key]?.["Basis Action"][
                                "Interfaces"
                              ]
                            ).map(function (value) {
                              return value + ",";
                            })
                          : ""}
                      </CardText>
                    </CardBody>
                  </Card>
                )
              )
            : ""}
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
                <h5>Basis Action</h5>
                <Col md="12 p-3 mb-2">
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="actionid"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Action ID
                    </label>
                    <input
                      type="number"
                      id="actionid"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 1 - 128"
                      required
                      onKeyPress={(e) => {
                        // Get the current value and the key being pressed
                        const currentValue = e.target.value;
                        const newChar = e.key;

                        // Only allow digits
                        if (!/^\d$/.test(newChar)) {
                          e.preventDefault();
                          return;
                        }

                        // Calculate what the new value would be
                        const newValue = currentValue + newChar;

                        // Prevent if the result would be outside 1-128
                        if (
                          parseInt(newValue) < 1 ||
                          parseInt(newValue) > 128
                        ) {
                          e.preventDefault();
                        }

                        // Prevent if length would exceed 3 digits
                        if (currentValue.length >= 3) {
                          e.preventDefault();
                        }
                      }}
                      onPaste={(e) => {
                        // Prevent paste
                        e.preventDefault();
                      }}
                      onDrop={(e) => {
                        // Prevent drag and drop
                        e.preventDefault();
                      }}
                      onWheel={(e) => {
                        // Prevent mouse wheel from changing value
                        e.target.blur();
                      }}
                      onKeyDown={(e) => {
                        // Prevent up/down arrow keys
                        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                          e.preventDefault();
                        }

                        // Allow backspace and delete
                        if (e.key === "Backspace" || e.key === "Delete") {
                          return;
                        }

                        // Prevent any other non-numeric input
                        if (!/^\d$/.test(e.key) && !e.ctrlKey && !e.metaKey) {
                          e.preventDefault();
                        }
                      }}
                      // Prevent negative numbers
                      onInput={(e) => {
                        if (e.target.value < 1) {
                          e.target.value = "";
                        }
                        if (e.target.value > 128) {
                          e.target.value = e.target.value.slice(0, -1);
                        }
                      }}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Type"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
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
                        <option key={index} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Interfaces"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Interfaces
                    </label>

                    <MultiSelect
                      options={options.sort((a, b) => {
                        // Natural string comparison for any type of interface names
                        return a.value.localeCompare(b.value, undefined, {
                          numeric: true,
                        });
                      })}
                      value={selected}
                      onChange={setSelected}
                      labelledBy="Select"
                      isCreatable={true}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Load Balance Mode"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Load Balance Mode
                    </label>
                    <select
                      className="form-select form-select-sm"
                      data-trigger
                      name="Load Balance Mode"
                      id="Load Balance Mode"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                    >
                      <option value="">Select Load Balance Mode</option>
                      {Global_load_balance_mode.map((mode, index) => (
                        <option
                          key={index}
                          value={mode}
                          selected={
                            mode ===
                            checkbasicaction(
                              "Basis Action",
                              "Load Balance Mode"
                            )
                          }
                        >
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="username"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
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
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Elags"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Elags
                    </label>
                    <input
                      type="text"
                      id="Elags"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 2,1"
                    />
                  </div>
                </Col>
                <h5>Additional Action</h5>

                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Erspan Encapsulation</h5>
                    <ToggleSwitch
                      id="Erspan Encapsulation Switch" // Use the exact same ID as the original input for form compatibility
                      name="Erspan Encapsulation Switch" // Optional - can be used if name differs from id
                      isEnabled={erspanSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setErspanSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setErspanSwitchValue,
                          "Erspan Encapsulation"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Erspan Destination Mac"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Erspan Destination Mac
                    </label>
                    <input
                      type="text"
                      id="Erspan Destination Mac"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 66:55:55:55:55:55"
                      disabled={erspanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Erspan Destination Ip"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Erspan Destination Ip
                    </label>
                    <input
                      type="text"
                      id="Erspan Destination Ip"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 192.168.1.100"
                      disabled={erspanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Erspan Type"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Erspan Type
                    </label>
                    <select
                      className="form-select form-select-sm"
                      data-trigger
                      name="Erspan Type"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      id="Erspan Type"
                      disabled={erspanSwitchValue !== 1}
                    >
                      <option value="">Select Erspan Type</option>
                      {Global_Erspan_Type.map((type, index) => (
                        <option key={index} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Erspan Dscp"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Erspan Dscp
                    </label>
                    <input
                      type="number"
                      id="Erspan Dscp"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-63"
                      disabled={erspanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Erspan Session Id"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Erspan Session Id
                    </label>
                    <input
                      type="number"
                      id="Erspan Session Id"
                      className="form-control form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1023"
                      disabled={erspanSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Add CPU VLAN</h5>
                    <ToggleSwitch
                      id="Add CPU VLAN Switch" // Use the exact same ID as the original input for form compatibility
                      name="Add CPU VLAN Switch" // Optional - can be used if name differs from id
                      isEnabled={cpuVlanSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setCpuVlanSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setCpuVlanSwitchValue,
                          "Add CPU VLAN Switch"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createActionData.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                      disabled={cpuVlanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Cpu Vlan Interfaces"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Cpu Vlan Interfaces
                    </label>
                    <MultiSelect
                      options={options.sort((a, b) => {
                        return a.value.localeCompare(b.value, undefined, {
                          numeric: true,
                        });
                      })}
                      value={selectedCpuVlanInterfaces}
                      onChange={setSelectedCpuVlanInterfaces}
                      labelledBy="Select CPU VLAN Interfaces"
                      isCreatable={true}
                      disabled={cpuVlanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Cpu Vlan Load Balance Mode"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Cpu Vlan Load Balance Mode
                    </label>
                    <select
                      //type="text"
                      id="Cpu Vlan Load Balance Mode"
                      className="form-select form-select-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      // placeholder="Enter load balance mode"
                      disabled={cpuVlanSwitchValue !== 1}
                    >
                      <option value="">Select Load Balance Mode</option>
                      {Global_load_balance_mode.map((mode, index) => (
                        <option
                          key={index}
                          value={mode}
                          selected={
                            mode ===
                            checkaditionalaction(
                              "Additional Action",
                              "Add CPU VLAN",
                              "Cpu Vlan Load Balance Mode"
                            )
                          }
                        >
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Cpu Vlan Load Balance Weight"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Cpu Vlan Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Cpu Vlan Load Balance Weight"
                      className="form-control form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Enter load balance weight"
                      disabled={cpuVlanSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Edit MAC</h5>
                    <ToggleSwitch
                      id="Edid Mac Switch" // Use the exact same ID as the original input for form compatibility
                      name="Edit Mac Switch" // Optional - can be used if name differs from id
                      isEnabled={editMacSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setEditMacSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setEditMacSwitchValue,
                          "Erspan Encapsulation"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Edit Mac Source"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Edit Mac Source
                    </label>
                    <input
                      type="text"
                      id="Edit Mac Source"
                      className="form-control form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Enter MAC source"
                      disabled={editMacSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Edit Mac Destination"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Edit Mac Destination
                    </label>
                    <input
                      type="text"
                      id="Edit Mac Destination"
                      className="form-control form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Enter MAC destination"
                      disabled={editMacSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Edit Mac Type"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Edit Mac Type
                    </label>
                    <input
                      type="text"
                      id="Edit Mac Type"
                      className="form-control form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Enter MAC type"
                      disabled={editMacSwitchValue !== 1}
                    />
                  </div>
                </Col>

                <Col md="5 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Add Tenant Tag</h5>
                    <ToggleSwitch
                      id="Add Tenant Tag Switch" // Use the exact same ID as the original input for form compatibility
                      name="Add Tenant Tag Switch" // Optional - can be used if name differs from id
                      isEnabled={tenantTagSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setTenantTagSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setTenantTagSwitchValue,
                          "Erspan Encapsulation"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Tenant Vni"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Tenant Vni
                    </label>
                    <input
                      type="number"
                      id="Tenant Vni"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      defaultValue={0}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-16777215"
                      disabled={tenantTagSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Tenant Id"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Tenant Id
                    </label>
                    <input
                      type="text"
                      id="Tenant Id"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 1"
                      disabled={tenantTagSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="7 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Add VLAN</h5>
                    <ToggleSwitch
                      id="Add VLAN Switch" // Use the exact same ID as the original input for form compatibility
                      name="Add VLAN Switch" // Optional - can be used if name differs from id
                      isEnabled={vlanSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setVlanSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setVlanSwitchValue,
                          "Add VLAN"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vlan Load Balance Mode"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vlan Load Balance Mode
                    </label>
                    <select
                      //type="text"
                      id="Vlan Load Balance Mode"
                      className="form-select  form-select-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      //placeholder="Ex: "
                      disabled={vlanSwitchValue !== 1}
                    >
                      <option value="">Select Load Balance Mode</option>
                      {Global_load_balance_mode.map((mode, index) => (
                        <option
                          key={index}
                          value={mode}
                          selected={
                            mode ===
                            checkaditionalaction(
                              "Additional Action",
                              "Add VLAN",
                              "Vlan Load Balance Mode"
                            )
                          }
                        >
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Load Balance Weight"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Load Balance Weight"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: normal"
                      disabled={vlanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vlans"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vlans
                    </label>
                    <input
                      type="text"
                      id="Vlans"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-4096 (multiple value by ,)"
                      disabled={vlanSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="8 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Designated Strip</h5>
                    <ToggleSwitch
                      id="Designated Strip Switch" // Use the exact same ID as the original input for form compatibility
                      name="Designated Strip Switch" // Optional - can be used if name differs from id
                      isEnabled={designatedStripSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setDesignatedStripSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setDesignatedStripSwitchValue,
                          "Designated Strip"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Strip Type Of Offset"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Strip Type Of Offset
                    </label>
                    <select
                      id="Strip Type Of Offset"
                      className="form-select form-select-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      name="Strip Type Of Offset"
                      disabled={designatedStripSwitchValue !== 1}
                    >
                      <option value="">Select Offset Type</option>
                      {Global_Designated_Strip.map((offsetType, index) => (
                        <option key={index} value={offsetType}>
                          {offsetType}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Strip Offset"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Strip Offset
                    </label>
                    <input
                      type="number"
                      id="Strip Offset"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 23"
                      disabled={designatedStripSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Strip Length"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Strip Length
                    </label>
                    <input
                      type="number"
                      id="Strip Length"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 34"
                      disabled={designatedStripSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="4 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Time Stamping</h5>
                    <ToggleSwitch
                      id="Time Stamping Switch" // Use the exact same ID as the original input for form compatibility
                      name="Time Stamping Switch" // Optional - can be used if name differs from id
                      isEnabled={timeStampingSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setTimeStampingSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setTimeStampingSwitchValue,
                          "Time Stamping"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                </Col>
                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Slice</h5>
                    <ToggleSwitch
                      id="Slice Switch" // Use the exact same ID as the original input for form compatibility
                      name="Slice Switch" // Optional - can be used if name differs from id
                      isEnabled={sliceSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setSliceSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(value, setSliceSwitchValue, "Slice");
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Slice Bytes"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Slice Bytes
                    </label>
                    <input
                      type="number"
                      id="Slice Bytes"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 40-1550"
                      disabled={sliceSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Slice Type"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Slice Type
                    </label>
                    <select
                      id="Slice Type"
                      className="form-select form-select-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      name="Slice Type"
                      disabled={sliceSwitchValue !== 1}
                    >
                      <option value="">Select Slice Type</option>
                      {Global_slice_type.map((sliceType, index) => (
                        <option key={index} value={sliceType}>
                          {sliceType}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Slice Flag Update"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Slice Flag Update
                    </label>
                    <input
                      type="number"
                      id="Slice Flag Update"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0"
                      disabled={sliceSwitchValue !== 1}
                    />
                  </div>
                </Col>

                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">VXLAN Encapsulation</h5>
                    <ToggleSwitch
                      id="VXLAN Encapsulation Switch" // Use the exact same ID as the original input for form compatibility
                      name="VXLAN Encapsulation Switch" // Optional - can be used if name differs from id
                      isEnabled={vxlanEncapSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setVxlanEncapSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setVxlanEncapSwitchValue,
                          "VXLAN Encapsulation"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Destination Mac"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Destination Mac
                    </label>
                    <input
                      type="text"
                      id="Vxlan Destination Mac"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder=" Ex: 66:55:55:55:55:55"
                      disabled={vxlanEncapSwitchValue !== 1}
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Destination Ip"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Destination Ip
                    </label>
                    <input
                      type="text"
                      id="Vxlan Destination Ip"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 192.168.1.100"
                      disabled={vxlanEncapSwitchValue !== 1}
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Destination Port"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Destination Port
                    </label>
                    <input
                      type="number"
                      id="Vxlan Destination Port"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 1"
                      disabled={vxlanEncapSwitchValue !== 1}
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Vni"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Vni
                    </label>
                    <input
                      type="number"
                      id="Vxlan Vni"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-16777215"
                      disabled={vxlanEncapSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Dscp"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Dscp
                    </label>
                    <input
                      type="number"
                      id="Vxlan Dscp"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-63"
                      disabled={vxlanEncapSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="4 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Remove Tunnel Header MPLS</h5>
                    <ToggleSwitch
                      id="Remove Tunnel Header MPLS Switch" // Use the exact same ID as the original input for form compatibility
                      name="Remove Tunnel Header MPLS Switch" // Optional - can be used if name differs from id
                      isEnabled={removeMplsSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setRemoveMplsSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setRemoveMplsSwitchValue,
                          "Remove Tunnel Header MPLS"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Mpls Layers"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Mpls Layers
                    </label>
                    <input
                      type="text"
                      id="Mpls Layers"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0 - 16"
                      disabled={removeMplsSwitchValue !== 1}
                    />
                  </div>
                </Col>

                <Col md="4 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Remove Tunnel Header VXLAN</h5>
                    <ToggleSwitch
                      id="Remove Tunnel Header VXLAN Switch" // Use the exact same ID as the original input for form compatibility
                      name="Remove Tunnel Header VXLAN Switch" // Optional - can be used if name differs from id
                      isEnabled={removeVxlanSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setRemoveVxlanSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setRemoveVxlanSwitchValue,
                          "Remove Tunnel Header VXLAN"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Layers"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Layers
                    </label>
                    <input
                      type="text"
                      id="Vxlan Layers"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0 - 3"
                      disabled={removeVxlanSwitchValue !== 1}
                    />
                  </div>
                </Col>

                <Col md="4 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Remove Tunnel Header VLAN</h5>
                    <ToggleSwitch
                      id="Remove Tunnel Header VLAN Switch" // Use the exact same ID as the original input for form compatibility
                      name="Remove Tunnel Header VLAN Switch" // Optional - can be used if name differs from id
                      isEnabled={removeVlanSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setRemoveVlanSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setRemoveVlanSwitchValue,
                          "Remove Tunnel Header VLAN"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vlan Layers"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vlan Layers
                    </label>
                    <input
                      type="text"
                      id="Vlan Layers"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0 - 15"
                      disabled={removeVlanSwitchValue !== 1}
                    />
                  </div>
                </Col>

                <Col md="6 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Remove Tunnel Header GRE</h5>
                    <ToggleSwitch
                      id="Remove Tunnel Header GRE Switch" // Use the exact same ID as the original input for form compatibility
                      name="Remove Tunnel Header GRE Switch" // Optional - can be used if name differs from id
                      isEnabled={removeGreSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setRemoveGreSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setRemoveGreSwitchValue,
                          "Remove Tunnel Header GRE"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Remove Tunnel Header Gre Update Crc"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Remove Tunnel Header Gre Update Crc
                    </label>
                    <input
                      type="number"
                      id="Remove Tunnel Header Gre Update Crc"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                      pattern="[0-1]"
                      disabled={removeGreSwitchValue !== 1}
                      onKeyPress={(e) => {
                        // Prevent any key press that isn't 0 or 1
                        if (e.key !== "0" && e.key !== "1") {
                          e.preventDefault();
                        }
                        // Also prevent if there's already a digit
                        if (e.target.value.length > 0) {
                          e.preventDefault();
                        }
                      }}
                      onPaste={(e) => {
                        // Prevent paste
                        e.preventDefault();
                      }}
                      onWheel={(e) => e.target.blur()} // Prevent mouse wheel from changing value
                      onKeyDown={(e) => {
                        // Prevent up/down arrow keys
                        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                          e.preventDefault();
                        }
                      }}
                    />
                  </div>
                </Col>

                <Col md="6 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">GRE Encapsulation</h5>
                    <ToggleSwitch
                      id="GRE Encapsulation Switch" // Use the exact same ID as the original input for form compatibility
                      name="GRE Encapsulation Switch" // Optional - can be used if name differs from id
                      isEnabled={greEncapSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setGreEncapSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setGreEncapSwitchValue,
                          "GRE Encapsulation"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Gre Destination Mac"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Gre Destination Mac
                    </label>
                    <input
                      type="text"
                      id="Gre Destination Mac"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 66:55:55:55:55:55"
                      disabled={greEncapSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Gre Destination Ip"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Gre Destination Ip
                    </label>
                    <input
                      type="text"
                      id="Gre Destination Ip"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 192.168.1.100"
                      disabled={greEncapSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Gre Dscp"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Gre Dscp
                    </label>
                    <input
                      type="number"
                      id="Gre Dscp"
                      className="form-control form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-63"
                      disabled={greEncapSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="12 p-3 mb-1">
                  <div className="row">
                    <div className="d-flex align-items-center me-3 mb-2">
                      <h5 className="mb-0 me-4">Desensitization</h5>
                      <ToggleSwitch
                        id="Desensitization Switch" // Use the exact same ID as the original input for form compatibility
                        name="Desensitization Switch" // Optional - can be used if name differs from id
                        isEnabled={desensitizationSwitchValue}
                        onToggle={(value) => {
                          // Update local state
                          setDesensitizationSwitchValue(value);
                          // Use your existing handler
                          handleSwitchChange(
                            value,
                            setDesensitizationSwitchValue,
                            "Desensitization"
                          );
                        }}
                        onChange={createNewAction.handleChange} // Formik's handleChange
                        onBlur={createNewAction.handleBlur} // Formik's handleBlur
                        isDisabled={false}
                      />
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Select Mode"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Select Mode
                      </label>

                      <select
                        className="form-select form-select-sm"
                        data-trigger
                        name="Desensitization Select Mode"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        id="Desensitization Select Mode"
                        disabled={desensitizationSwitchValue !== 1}
                      >
                        <option value="">Select Interface Type</option>
                        <option value="keyword">keyword</option>
                        <option value="customize">customize</option>
                      </select>
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Gre Destination Ip"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization From
                      </label>
                      <input
                        type="number"
                        id="Desensitization From"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: -32768 - 32767"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization To"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization To
                      </label>
                      <input
                        type="number"
                        id="Desensitization To"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 0-65535"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Times"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Times
                      </label>
                      <input
                        type="number"
                        id="Desensitization Times"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 0-255"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Regex"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Regex
                      </label>
                      <input
                        type="text"
                        id="Desensitization Regex"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder='Ex: "aaa","bbb" '
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Mode"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Mode
                      </label>
                      <input
                        type="text"
                        id="Desensitization Mode"
                        className="form-control form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Enter mode"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Set Hex"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Set Hex
                      </label>
                      <input
                        type="number"
                        id="Desensitization Set Hex"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 0-255"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Keyword Offset"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Keyword Offset
                      </label>
                      <input
                        type="text"
                        id="Desensitization Keyword Offset"
                        className="form-control form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="0-65535"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Keyword Length"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Keyword Length
                      </label>
                      <input
                        type="text"
                        id="Desensitization Keyword Length"
                        className="form-control form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="0-65535"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Offset Type"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Offset Type
                      </label>
                      <select
                        id="Desensitization Offset Type"
                        className="form-select form-select-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        name="Desensitization Offset Type"
                        disabled={desensitizationSwitchValue !== 1}
                      >
                        <option value="">Select Offset Type</option>
                        {Global_desensitization_offset_type.map(
                          (offsetType, index) => (
                            <option key={index} value={offsetType}>
                              {offsetType}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Offset"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Offset
                      </label>
                      <input
                        type="text"
                        id="Desensitization Offset"
                        className="form-control form-control-sm"
                        onChange={(e) => {
                          const arrayValue = e.target.value
                            .split(",")
                            .map((val) => Number(val.trim()));
                          createNewAction.handleChange({
                            target: {
                              id: "Desensitization Offset",
                              value: arrayValue,
                            },
                          });
                        }}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Enter offset"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Length"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Length
                      </label>
                      <input
                        type="text"
                        id="Desensitization Length"
                        className="form-control form-control-sm"
                        onChange={(e) => {
                          const arrayValue = e.target.value
                            .split(",")
                            .map((val) => Number(val.trim()));
                          createNewAction.handleChange({
                            target: {
                              id: "Desensitization Length",
                              value: arrayValue,
                            },
                          });
                        }}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Enter length"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Rc4 Key"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Rc4 Key
                      </label>
                      <input
                        type="text"
                        id="Desensitization Rc4 Key"
                        className="form-control form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Enter RC4 key"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                  </div>
                </Col>

                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Refill DMAC Hash</h5>
                    <ToggleSwitch
                      id="Refill DMAC Hash Switch" // Use the exact same ID as the original input for form compatibility
                      name="Refill DMAC Hash Switch" // Optional - can be used if name differs from id
                      isEnabled={refillDmacSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setRefillDmacSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setRefillDmacSwitchValue,
                          "Refill DMAC Hash"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Hash Modulus"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Hash Modulus
                    </label>
                    <input
                      type="number"
                      id="Hash Modulus"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 1-65535"
                      disabled={refillDmacSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Ip Length"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Ip Length
                    </label>
                    <input
                      type="number"
                      id="Ip Length"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 1-4"
                      disabled={refillDmacSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Fill Zero Enable"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Fill Zero Enable
                    </label>
                    <input
                      type="number"
                      id="Fill Zero Enable"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0-1"
                      disabled={refillDmacSwitchValue !== 1}
                      pattern="[0-1]"
                      onKeyPress={(e) => {
                        // Prevent any key press that isn't 0 or 1
                        if (e.key !== "0" && e.key !== "1") {
                          e.preventDefault();
                        }
                        // Also prevent if there's already a digit
                        if (e.target.value.length > 0) {
                          e.preventDefault();
                        }
                      }}
                      onPaste={(e) => {
                        // Prevent paste
                        e.preventDefault();
                      }}
                      onWheel={(e) => e.target.blur()} // Prevent mouse wheel from changing value
                      onKeyDown={(e) => {
                        // Prevent up/down arrow keys
                        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                          e.preventDefault();
                        }
                      }}
                    />
                  </div>
                </Col>

                <Col md="12 p-3 mb-2">
                  <div className="row">
                    <div className="d-flex align-items-center me-3 mb-2">
                      <h5 className="mb-0 me-4">Sample Output</h5>
                      <ToggleSwitch
                        id="Sample Output Switch" // Use the exact same ID as the original input for form compatibility
                        name="Sample Output Switch" // Optional - can be used if name differs from id
                        isEnabled={sampleOutputSwitchValue}
                        onToggle={(value) => {
                          // Update local state
                          setSampleOutputSwitchValue(value);

                          // Use your existing handler
                          handleSwitchChange(
                            value,
                            setSampleOutputSwitchValue,
                            "Sample Output"
                          );
                        }}
                        onChange={createNewAction.handleChange} // Formik's handleChange
                        onBlur={createNewAction.handleBlur} // Formik's handleBlur
                        isDisabled={false}
                      />
                    </div>
                    <div className="col-md-2 mb-2">
                      <label
                        htmlFor="Sample Output Interval Base"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Sample Output Interval Base
                      </label>
                      <input
                        type="number"
                        id="Sample Output Interval Base"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 0-65535"
                        disabled={sampleOutputSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-2">
                      <label
                        htmlFor="Sample Output Interval Start"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Sample Output Interval Start
                      </label>
                      <input
                        type="number"
                        id="Sample Output Interval Start"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 0-65535"
                        disabled={sampleOutputSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-2">
                      <label
                        htmlFor="Sample Output Interval End"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Sample Output Interval End
                      </label>
                      <input
                        type="number"
                        id="Sample Output Interval End"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 0-65535"
                        disabled={sampleOutputSwitchValue !== 1}
                      />
                    </div>
                    <div className="col-md-2 mb-2">
                      <label
                        htmlFor="Sample Output Mode"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Sample Output Mode
                      </label>
                      <select
                        id="Sample Output Mode"
                        className="form-select form-select-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        name="Sample Output Mode"
                        disabled={sampleOutputSwitchValue !== 1}
                      >
                        <option value="">Select Mode</option>
                        {Global_sample_output_mode.map((layerType, index) => (
                          <option key={index} value={layerType}>
                            {layerType}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-2 mb-2">
                      <label
                        htmlFor="Sample Output Layer Type"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Sample Output Layer Type
                      </label>
                      <select
                        id="Sample Output Layer Type"
                        className="form-select form-select-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        name="Sample Output Layer Type"
                        disabled={sampleOutputSwitchValue !== 1}
                      >
                        <option value="">Select Layer Type</option>
                        {Gloabl_sample_output_layer_type.map((mode, index) => (
                          <option key={index} value={mode}>
                            {mode}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </Col>
                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Add MAC Tag</h5>
                    <ToggleSwitch
                      id="Add MAC Tag Switch" // Use the exact same ID as the original input for form compatibility
                      name="Add MAC Tag Switch" // Optional - can be used if name differs from id
                      isEnabled={macTagSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setMacTagSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setMacTagSwitchValue,
                          "Add MAC Tag"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Mac Tag Port Type"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Mac Tag Port Type
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Port Type"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0 - 255"
                      disabled={macTagSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Mac Tag Region"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Mac Tag Region
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Region"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0 - 15"
                      disabled={macTagSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Mac Tag Small Province"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Mac Tag Small Province
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Small Province"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0 - 1023"
                      disabled={macTagSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Mac Tag Big Province"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Mac Tag Big Province
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Big Province"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 0 - 1023"
                      disabled={macTagSwitchValue !== 1}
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
                <button type="submit" className="btn btn-success">
                  submit
                </button>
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
                <h5>Basis Action</h5>
                <Col md="12 p-3 mb-2">
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="actionid"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Action ID
                    </label>
                    <input
                      type="number"
                      id="actionid"
                      className="form-control  form-control-sm"
                      defaultValue={actionId}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 1 - 128"
                      readOnly
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Type"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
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
                        <option
                          key={index}
                          value={type}
                          selected={
                            type ===
                            (editActionData?.["Basis Action"] !== undefined &&
                            editActionData?.["Basis Action"] !== null
                              ? editActionData?.["Basis Action"]["Type"]
                              : "")
                              ? true
                              : false
                          }
                        >
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Interfaces"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Interfaces
                    </label>

                    <MultiSelect
                      options={options.sort((a, b) => {
                        // Extract first character and remaining part
                        const aFirst = a.value.charAt(0);
                        const bFirst = b.value.charAt(0);

                        // First sort by the first character
                        if (aFirst !== bFirst) {
                          return a.value.localeCompare(b.value);
                        }

                        // If first characters are same, do natural sort for rest of string
                        return a.value.localeCompare(b.value, undefined, {
                          numeric: true,
                        });
                      })}
                      value={selected}
                      onChange={(newSelected) => {
                        setSelected(newSelected);
                        updateAction.setFieldValue(
                          "Interfaces",
                          newSelected.map((item) => item.value)
                        );
                      }}
                      labelledBy="Select Interfaces"
                      isCreatable={true}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Load Balance Mode"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Load Balance Mode
                    </label>
                    <select
                      className="form-select form-select-sm"
                      data-trigger
                      name="Load Balance Mode"
                      id="Load Balance Mode"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                    >
                      <option value="">Select Load Balance Mode</option>
                      {Global_load_balance_mode.map((mode, index) => (
                        <option
                          key={index}
                          value={mode}
                          selected={
                            mode ===
                            checkbasicaction(
                              "Basis Action",
                              "Load Balance Mode"
                            )
                          }
                        >
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="username"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Load Balance Weight"
                      className="form-control  form-control-sm"
                      defaultValue={
                        editActionData?.["Basis Action"] !== undefined &&
                        editActionData?.["Basis Action"] !== null
                          ? editActionData?.["Basis Action"][
                              "Load Balance Weight"
                            ]
                          : ""
                      }
                      //defaultValue={checkbasicaction("Basis Action", "Load Balance Weight")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 2:1"
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Elags"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Elags
                    </label>
                    <input
                      type="text"
                      id="Elags"
                      className="form-control  form-control-sm"
                      defaultValue={checkbasicaction("Basis Action", "Elags")}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 2,1"
                    />
                  </div>
                </Col>

                <h5>Additional Action</h5>
                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Erspan Encapsulation</h5>
                    <ToggleSwitch
                      id="Erspan Encapsulation Switch" // Use the exact same ID as the original input for form compatibility
                      name="Erspan Encapsulation Switch" // Optional - can be used if name differs from id
                      isEnabled={erspanSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setErspanSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setErspanSwitchValue,
                          "Erspan Encapsulation"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Erspan Destination Mac"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Erspan Destination Mac
                    </label>
                    <input
                      type="text"
                      id="Erspan Destination Mac"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Erspan Encapsulation"] !== null ? editActionData['Additional Action']["Erspan Encapsulation"]['Erspan Dmac'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Erspan Encapsulation",
                        "Erspan Destination Mac"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66:55:55:55:55:55"
                      disabled={erspanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Erspan Destination Ip"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Erspan Destination Ip
                    </label>
                    <input
                      type="text"
                      id="Erspan Destination Ip"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Erspan Encapsulation"] !== null ? editActionData['Additional Action']["Erspan Encapsulation"]['Erspan Dip'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Erspan Encapsulation",
                        "Erspan Destination Ip"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 192.168.1.100"
                      disabled={erspanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Erspan Type"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Erspan Type
                    </label>
                    <select
                      className="form-select form-select-sm"
                      data-trigger
                      name="Erspan Type"
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Erspan Encapsulation",
                        "Erspan Type"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      id="Erspan Type"
                      disabled={erspanSwitchValue !== 1}
                    >
                      <option value="">Select Erspan Type</option>
                      {Global_Erspan_Type.map((type, index) => (
                        <option key={index} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Erspan Dscp"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Erspan Dscp
                    </label>
                    <input
                      type="number"
                      id="Erspan Dscp"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Erspan Encapsulation"] !== null && editActionData['Additional Action']["Erspan Encapsulation"]['Erspan Dscp'] !== null ? editActionData['Additional Action']["Erspan Encapsulation"]['Erspan Dscp'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Erspan Encapsulation",
                        "Erspan Dscp"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-63"
                      disabled={erspanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Erspan Session Id"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Erspan Session Id
                    </label>
                    <input
                      type="number"
                      id="Erspan Session Id"
                      className="form-control form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Erspan Encapsulation"] !== null ? editActionData['Additional Action']["Erspan Encapsulation"]['Erspan Session Id'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Erspan Encapsulation",
                        "Erspan Session Id"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1023"
                      disabled={erspanSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Add CPU VLAN</h5>
                    <ToggleSwitch
                      id="Add CPU VLAN Switch" // Use the exact same ID as the original input for form compatibility
                      name="Add CPU VLAN Switch" // Optional - can be used if name differs from id
                      isEnabled={cpuVlanSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setCpuVlanSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setCpuVlanSwitchValue,
                          "Add CPU VLAN Switch"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                      disabled={cpuVlanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Cpu Vlan Interfaces"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Cpu Vlan Interfaces
                    </label>
                    <MultiSelect
                      options={options.sort((a, b) => {
                        return a.value.localeCompare(b.value, undefined, {
                          numeric: true,
                        });
                      })}
                      value={selectedEditCpuVlanInterfaces}
                      onChange={setSelectedEditCpuVlanInterfaces}
                      labelledBy="Select CPU VLAN Interfaces"
                      isCreatable={true}
                      disabled={cpuVlanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Cpu Vlan Load Balance Mode"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Cpu Vlan Load Balance Mode
                    </label>
                    <select
                      //type="text"
                      id="Cpu Vlan Load Balance Mode"
                      className="form-select form-select-sm"
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Add CPU VLAN",
                        "Cpu Vlan Load Balance Mode"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      //placeholder="Enter load balance mode"
                      disabled={cpuVlanSwitchValue !== 1}
                    >
                      <option value="">Select Load Balance Mode</option>
                      {Global_load_balance_mode.map((mode, index) => (
                        <option
                          key={index}
                          value={mode}
                          selected={
                            mode ===
                            checkaditionalaction(
                              "Additional Action",
                              "Add CPU VLAN",
                              "Cpu Vlan Load Balance Mode"
                            )
                          }
                        >
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Cpu Vlan Load Balance Weight"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Cpu Vlan Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Cpu Vlan Load Balance Weight"
                      className="form-control form-control-sm"
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Add CPU VLAN",
                        "Cpu Vlan Load Balance Weight"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Enter load balance weight"
                      disabled={cpuVlanSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Edit MAC</h5>
                    <ToggleSwitch
                      id="Edid Mac Switch" // Use the exact same ID as the original input for form compatibility
                      name="Edit Mac Switch" // Optional - can be used if name differs from id
                      isEnabled={editMacSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setEditMacSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setEditMacSwitchValue,
                          "Erspan Encapsulation"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Edit Mac Source"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Edit Mac Source
                    </label>
                    <input
                      type="text"
                      id="Edit Mac Source"
                      className="form-control form-control-sm"
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Edit MAC",
                        "Edit Mac Source"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 5e:4d:3c:2b:1a:0"
                      disabled={editMacSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Edit Mac Destination"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Edit Mac Destination
                    </label>
                    <input
                      type="text"
                      id="Edit Mac Destination"
                      className="form-control form-control-sm"
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Edit MAC",
                        "Edit Mac Destination"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 5e:4d:3c:2b:1a:0"
                      disabled={editMacSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Edit Mac Type"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Edit Mac Type
                    </label>
                    <select
                      id="Edit Mac Type"
                      className="form-select form-select-sm"
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Edit MAC",
                        "Edit Mac Type"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      disabled={editMacSwitchValue !== 1}
                    >
                      <option value="">Select Type</option>
                      <option value="both">both</option>
                    </select>
                  </div>
                </Col>
                <Col md="5 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Add Tenant Tag</h5>
                    <ToggleSwitch
                      id="Add Tenant Tag Switch" // Use the exact same ID as the original input for form compatibility
                      name="Add Tenant Tag Switch" // Optional - can be used if name differs from id
                      isEnabled={tenantTagSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setTenantTagSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setTenantTagSwitchValue,
                          "Add Tenant Tag"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Tenant Vni"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Tenant Vni
                    </label>
                    <input
                      type="number"
                      id="Tenant Vni"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add Tenant Tag"] !== null ? editActionData['Additional Action']["Add Tenant Tag"]['Tenant Vni'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Add Tenant Tag",
                        "Tenant Vni"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-16777215"
                      disabled={tenantTagSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Tenant Id"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Tenant Id
                    </label>
                    <input
                      type="text"
                      id="Tenant Id"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add Tenant Tag"] !== null ? editActionData['Additional Action']["Add Tenant Tag"]['Tenant Id'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Add Tenant Tag",
                        "Tenant Id"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 1"
                      disabled={tenantTagSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="7 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Add VLAN</h5>
                    <ToggleSwitch
                      id="Add VLAN Switch" // Use the exact same ID as the original input for form compatibility
                      name="Add VLAN Switch" // Optional - can be used if name differs from id
                      isEnabled={vlanSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setVlanSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setVlanSwitchValue,
                          "Add VLAN"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vlan Load Balance Mode"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vlan Load Balance Mode
                    </label>
                    <select
                      //type="text"
                      id="Vlan Load Balance Mode"
                      className="form-select  form-select-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add VLAN"] !== null ? editActionData['Additional Action']["Add VLAN"]['Vlan Load Balance Mode'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Add VLAN",
                        "Vlan Load Balance Mode"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      //placeholder="Ex: "
                      disabled={vlanSwitchValue !== 1}
                    >
                      <option value="">Select Load Balance Mode</option>
                      {Global_load_balance_mode.map((mode, index) => (
                        <option
                          key={index}
                          value={mode}
                          selected={
                            mode ===
                            checkaditionalaction(
                              "Additional Action",
                              "Add VLAN",
                              "Load Balance Weight"
                            )
                          }
                        >
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Load Balance Weight"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Load Balance Weight
                    </label>
                    <input
                      type="text"
                      id="Load Balance Weight"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add VLAN"] !== null ? editActionData['Additional Action']["Add VLAN"]['Load Balance Weight'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Add VLAN",
                        "Load Balance Weight"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: normal"
                      disabled={vlanSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vlans"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vlans
                    </label>
                    <input
                      type="text"
                      id="Vlans"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add VLAN"] !== null ? editActionData['Additional Action']["Add VLAN"]['Vlans'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Add VLAN",
                        "Vlans"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-4096 (multiple value by ,)"
                      disabled={vlanSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="8 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Designated Strip</h5>
                    <ToggleSwitch
                      id="Designated Strip Switch" // Use the exact same ID as the original input for form compatibility
                      name="Designated Strip Switch" // Optional - can be used if name differs from id
                      isEnabled={designatedStripSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setDesignatedStripSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setDesignatedStripSwitchValue,
                          "Designated Strip"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Strip Type Of Offset"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Strip Type Of Offset
                    </label>
                    <select
                      id="Strip Type Of Offset"
                      className="form-select form-select-sm"
                      value={checkaditionalaction(
                        "Additional Action",
                        "Designated Strip",
                        "Strip Type Of Offset"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      name="Strip Type Of Offset"
                      disabled={designatedStripSwitchValue !== 1}
                    >
                      <option value="">Select Offset Type</option>
                      {Global_Designated_Strip.map((offsetType, index) => (
                        <option key={index} value={offsetType}>
                          {offsetType}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Strip Offset"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Strip Offset
                    </label>
                    <input
                      type="number"
                      id="Strip Offset"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Designated Strip"] !== null ? editActionData['Additional Action']["Designated Strip"]['Strip Offset'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Designated Strip",
                        "Strip Offset"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 23"
                      disabled={designatedStripSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Strip Length"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Strip Length
                    </label>
                    <input
                      type="number"
                      id="Strip Length"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Designated Strip"] !== null ? editActionData['Additional Action']["Designated Strip"]['Strip Length'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Designated Strip",
                        "Strip Length"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 34"
                      disabled={designatedStripSwitchValue !== 1}
                    />
                  </div>
                </Col>

                <Col md="4 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Time Stamping</h5>
                    <ToggleSwitch
                      id="Time Stamping Switch" // Use the exact same ID as the original input for form compatibility
                      name="Time Stamping Switch" // Optional - can be used if name differs from id
                      isEnabled={timeStampingSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setTimeStampingSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setTimeStampingSwitchValue,
                          "Time Stamping"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                </Col>
                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Slice</h5>
                    <ToggleSwitch
                      id="Slice Switch" // Use the exact same ID as the original input for form compatibility
                      name="Slice Switch" // Optional - can be used if name differs from id
                      isEnabled={sliceSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setSliceSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(value, setSliceSwitchValue, "Slice");
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Slice Bytes"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Slice Bytes
                    </label>
                    <input
                      type="number"
                      id="Slice Bytes"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Slice"] !== null ? editActionData['Additional Action']["Slice"]['Slice Bytes'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Slice",
                        "Slice Bytes"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 40-1550"
                      disabled={sliceSwitchValue !== 1}
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Slice Type"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Slice Type
                    </label>
                    <select
                      id="Slice Type"
                      className="form-select form-select-sm"
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Slice",
                        "Slice Type"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      name="Slice Type"
                      disabled={sliceSwitchValue !== 1}
                    >
                      <option value="">Select Slice Type</option>
                      {Global_slice_type.map((sliceType, index) => (
                        <option key={index} value={sliceType}>
                          {sliceType}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Slice Flag Update"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Slice Flag Update
                    </label>
                    <input
                      type="number"
                      id="Slice Flag Update"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Slice"] !== null ? editActionData['Additional Action']["Slice"]['Slice Flag Update'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Slice",
                        "Slice Flag Update"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0"
                      disabled={sliceSwitchValue !== 1}
                    />
                  </div>
                </Col>

                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">VXLAN Encapsulation</h5>
                    <ToggleSwitch
                      id="VXLAN Encapsulation Switch" // Use the exact same ID as the original input for form compatibility
                      name="VXLAN Encapsulation Switch" // Optional - can be used if name differs from id
                      isEnabled={vxlanEncapSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setVxlanEncapSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setVxlanEncapSwitchValue,
                          "VXLAN Encapsulation"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Destination Mac"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Destination Mac
                    </label>
                    <input
                      type="text"
                      id="Vxlan Destination Mac"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["VXLAN Encapsulation"] !== null ? editActionData['Additional Action']["VXLAN Encapsulation"]['Vxlan Dmac'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "VXLAN Encapsulation",
                        "Vxlan Destination Mac"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66:55:55:55:55:55"
                      disabled={vxlanEncapSwitchValue !== 1}
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Destination Ip"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Destination Ip
                    </label>
                    <input
                      type="text"
                      id="Vxlan Destination Ip"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["VXLAN Encapsulation"] !== null ? editActionData['Additional Action']["VXLAN Encapsulation"]['Vxlan Dip'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "VXLAN Encapsulation",
                        "Vxlan Destination Ip"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 192.168.1.100"
                      disabled={vxlanEncapSwitchValue !== 1}
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Destination Port"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Destination Port
                    </label>
                    <input
                      type="number"
                      id="Vxlan Destination Port"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["VXLAN Encapsulation"] !== null ? editActionData['Additional Action']["VXLAN Encapsulation"]['Vxlan Dport'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "VXLAN Encapsulation",
                        "Vxlan Destination Port"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 1"
                      disabled={vxlanEncapSwitchValue !== 1}
                    />
                  </div>

                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Vni"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Vni
                    </label>
                    <input
                      type="number"
                      id="Vxlan Vni"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["VXLAN Encapsulation"] !== null ? editActionData['Additional Action']["VXLAN Encapsulation"]['Vxlan Vni'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "VXLAN Encapsulation",
                        "Vxlan Vni"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-16777215"
                      disabled={vxlanEncapSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Dscp"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Dscp
                    </label>
                    <input
                      type="number"
                      id="Vxlan Dscp"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["VXLAN Encapsulation"] !== null ? editActionData['Additional Action']["VXLAN Encapsulation"]['Vxlan Dscp'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "VXLAN Encapsulation",
                        "Vxlan Dscp"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-63"
                      disabled={vxlanEncapSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="4 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Remove Tunnel Header MPLS</h5>
                    <ToggleSwitch
                      id="Remove Tunnel Header MPLS Switch" // Use the exact same ID as the original input for form compatibility
                      name="Remove Tunnel Header MPLS Switch" // Optional - can be used if name differs from id
                      isEnabled={removeMplsSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setRemoveMplsSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setRemoveMplsSwitchValue,
                          "Remove Tunnel Header MPLS"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Mpls Layers"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Mpls Layers
                    </label>
                    <input
                      type="text"
                      id="Mpls Layers"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header MPLS"] !== null ? editActionData['Additional Action']["Remove Tunnel Header MPLS"]['Mpls Layers'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Remove Tunnel Header MPLS",
                        "Mpls Layers"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0 - 16"
                      disabled={removeMplsSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="4 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Remove Tunnel Header VXLAN</h5>
                    <ToggleSwitch
                      id="Remove Tunnel Header VXLAN Switch" // Use the exact same ID as the original input for form compatibility
                      name="Remove Tunnel Header VXLAN Switch" // Optional - can be used if name differs from id
                      isEnabled={removeVxlanSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setRemoveVxlanSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setRemoveVxlanSwitchValue,
                          "Remove Tunnel Header VXLAN"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vxlan Layers"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vxlan Layers
                    </label>
                    <input
                      type="text"
                      id="Vxlan Layers"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header VXLAN"] !== null ? editActionData['Additional Action']["Remove Tunnel Header VXLAN"]['Vxlan Layers'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Remove Tunnel Header VXLAN",
                        "Vxlan Layers"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0 - 3"
                      disabled={removeVxlanSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="4 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Remove Tunnel Header VLAN</h5>
                    <ToggleSwitch
                      id="Remove Tunnel Header VLAN Switch" // Use the exact same ID as the original input for form compatibility
                      name="Remove Tunnel Header VLAN Switch" // Optional - can be used if name differs from id
                      isEnabled={removeVlanSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setRemoveVlanSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setRemoveVlanSwitchValue,
                          "Remove Tunnel Header VLAN"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Vlan Layers"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Vlan Layers
                    </label>
                    <input
                      type="text"
                      id="Vlan Layers"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header VLAN"] !== null ? editActionData['Additional Action']["Remove Tunnel Header VLAN"]['Vlan Layers'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Remove Tunnel Header VLAN",
                        "Vlan Layers"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0 - 16"
                      disabled={removeVlanSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="6 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Remove Tunnel Header GRE</h5>
                    <ToggleSwitch
                      id="Remove Tunnel Header GRE Switch" // Use the exact same ID as the original input for form compatibility
                      name="Remove Tunnel Header GRE Switch" // Optional - can be used if name differs from id
                      isEnabled={removeGreSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setRemoveGreSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setRemoveGreSwitchValue,
                          "Remove Tunnel Header GRE"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Remove Tunnel Header Gre Update Crc"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Remove Tunnel Header Gre Update Crc
                    </label>
                    <input
                      type="number"
                      id="Remove Tunnel Header Gre Update Crc"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Remove Tunnel Header GRE"] !== null ? editActionData['Additional Action']["Remove Tunnel Header GRE"]['Remove Tunnel Header Gre Update Crc'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Remove Tunnel Header GRE",
                        "Remove Tunnel Header Gre Update Crc"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                      pattern="[0-1]"
                      onKeyPress={(e) => {
                        // Prevent any key press that isn't 0 or 1
                        if (e.key !== "0" && e.key !== "1") {
                          e.preventDefault();
                        }
                        // Also prevent if there's already a digit
                        if (e.target.value.length > 0) {
                          e.preventDefault();
                        }
                      }}
                      onPaste={(e) => {
                        // Prevent paste
                        e.preventDefault();
                      }}
                      onWheel={(e) => e.target.blur()} // Prevent mouse wheel from changing value
                      onKeyDown={(e) => {
                        // Prevent up/down arrow keys
                        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                          e.preventDefault();
                        }
                      }}
                      disabled={removeGreSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="6 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">GRE Encapsulation</h5>
                    <ToggleSwitch
                      id="GRE Encapsulation Switch" // Use the exact same ID as the original input for form compatibility
                      name="GRE Encapsulation Switch" // Optional - can be used if name differs from id
                      isEnabled={greEncapSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setGreEncapSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setGreEncapSwitchValue,
                          "GRE Encapsulation"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Gre Destination Mac"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Gre Destination Mac
                    </label>
                    <input
                      type="text"
                      id="Gre Destination Mac"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["GRE Encapsulation"] !== null ? editActionData['Additional Action']["GRE Encapsulation"]['Gre Dmac'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "GRE Encapsulation",
                        "Gre Destination Mac"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66:55:55:55:55:55"
                      disabled={greEncapSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Gre Destination Ip"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Gre Destination Ip
                    </label>
                    <input
                      type="text"
                      id="Gre Destination Ip"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["GRE Encapsulation"] !== null ? editActionData['Additional Action']["GRE Encapsulation"]['Gre Dip'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "GRE Encapsulation",
                        "Gre Destination Ip"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: name"
                      disabled={greEncapSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Gre Dscp"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Gre Dscp
                    </label>
                    <input
                      type="number"
                      id="Gre Dscp"
                      className="form-control form-control-sm"
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "GRE Encapsulation",
                        "Gre Dscp"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-63"
                      disabled={greEncapSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="12 p-3 mb-1">
                  <div className="row">
                    {/* First field */}
                    <div className="d-flex align-items-center me-3 mb-2">
                      <h5 className="mb-0 me-4">Desensitization</h5>
                      <ToggleSwitch
                        id="Desensitization Switch" // Use the exact same ID as the original input for form compatibility
                        name="Desensitization Switch" // Optional - can be used if name differs from id
                        isEnabled={desensitizationSwitchValue}
                        onToggle={(value) => {
                          // Update local state
                          setDesensitizationSwitchValue(value);
                          // Use your existing handler
                          handleSwitchChange(
                            value,
                            setDesensitizationSwitchValue,
                            "Desensitization"
                          );
                        }}
                        onChange={updateAction.handleChange} // Formik's handleChange
                        onBlur={updateAction.handleBlur} // Formik's handleBlur
                        isDisabled={false}
                      />
                    </div>
                    {/* Second field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Select Mode"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px",
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Select Mode
                      </label>
                      <select
                        className="form-select form-select-sm"
                        data-trigger
                        name="Desensitization Select Mode"
                        id="Desensitization Select Mode"
                        defaultValue={
                          checkaditionalaction(
                            "Additional Action",
                            "Desensitization",
                            "Desensitization Select Mode"
                          ) || ""
                        }
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        disabled={desensitizationSwitchValue !== 1}
                      >
                        <option value="">Select Interface Type</option>
                        <option value="keyword">keyword</option>
                        <option value="customize">customize</option>
                      </select>
                    </div>

                    {/* Third field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization From"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization From
                      </label>
                      <input
                        type="number"
                        id="Desensitization From"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization From"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        placeholder="Ex: 32768 - 32767"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    {/* Fourth field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization To"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization To
                      </label>
                      <input
                        type="number"
                        id="Desensitization To"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization To"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        placeholder="Ex: 0-65535"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    {/* Fifth field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Times"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Times
                      </label>
                      <input
                        type="number"
                        id="Desensitization Times"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization Times"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        placeholder="Ex: 0-65535"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>

                    {/* Sixth field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Regex"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Regex
                      </label>
                      <input
                        type="text"
                        id="Desensitization Regex"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization Regex"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        placeholder='Ex: "aaa","bbb"'
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>

                    {/* Seventh field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Mode"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Mode
                      </label>
                      <select
                        id="Desensitization Mode"
                        className="form-select form-select-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization Mode"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        disabled={desensitizationSwitchValue !== 1}
                      >
                        <option value="">Select Mode</option>
                        <option value="set_num">set_num</option>
                      </select>
                    </div>
                    {/* Eighth field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Set Hex"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Set Hex
                      </label>
                      <input
                        type="number"
                        id="Desensitization Set Hex"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization Set Hex"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        placeholder="Ex: 0-255"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    {/* Ninth field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Keyword Offset"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Keyword Offset
                      </label>
                      <input
                        type="text"
                        id="Desensitization Keyword Offset"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization Keyword Offset"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        placeholder="0-65535"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    {/* Tenth field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Keyword Length"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Keyword Length
                      </label>
                      <input
                        type="text"
                        id="Desensitization Keyword Length"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization Keyword Length"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        placeholder="0-65535, 0-65535"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    {/* Eleventh field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Offset Type"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Offset Type
                      </label>
                      <select
                        id="Desensitization Offset Type"
                        className="form-select form-select-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization Offset Type"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        name="Desensitization Offset Type"
                        disabled={desensitizationSwitchValue !== 1}
                      >
                        <option value="">Select Offset Type</option>
                        {Global_desensitization_offset_type.map(
                          (offsetType, index) => (
                            <option key={index} value={offsetType}>
                              {offsetType}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    {/* Twelfth field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Offset"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Offset
                      </label>
                      <input
                        type="text"
                        id="Desensitization Offset"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization Offset"
                        )}
                        onChange={(e) => {
                          // Handle empty input case
                          if (!e.target.value.trim()) {
                            updateAction.handleChange({
                              target: {
                                id: "Desensitization Offset",
                                value: [],
                              },
                            });
                            return;
                          }

                          // Handle input with valid numbers
                          const arrayValue = e.target.value
                            .split(",")
                            .map((val) => val.trim())
                            .filter((val) => val !== "")
                            .map((val) => {
                              const num = Number(val);
                              return isNaN(num) ? 0 : num; // Convert NaN to 0
                            });
                          updateAction.handleChange({
                            target: {
                              id: "Desensitization Offset",
                              value: arrayValue,
                            },
                          });
                        }}
                        onBlur={updateAction.handleBlur}
                        placeholder="Enter offset"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>

                    {/* Thirteenth field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Length"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Length
                      </label>
                      <input
                        type="text"
                        id="Desensitization Length"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization Length"
                        )}
                        onChange={(e) => {
                          const arrayValue = e.target.value
                            .split(",")
                            .map((val) => Number(val.trim()));
                          updateAction.handleChange({
                            target: {
                              id: "Desensitization Length",
                              value: arrayValue,
                            },
                          });
                        }}
                        onBlur={updateAction.handleBlur}
                        placeholder="Enter length"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                    {/* Fourteenth field */}
                    <div className="col-md-2 mb-4">
                      <label
                        htmlFor="Desensitization Rc4 Key"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Desensitization Rc4 Key
                      </label>
                      <input
                        type="text"
                        id="Desensitization Rc4 Key"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Desensitization",
                          "Desensitization Rc4 Key"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        placeholder="Enter RC4 key"
                        disabled={desensitizationSwitchValue !== 1}
                      />
                    </div>
                  </div>
                </Col>
                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Refill DMAC Hash</h5>
                    <ToggleSwitch
                      id="Refill DMAC Hash Switch" // Use the exact same ID as the original input for form compatibility
                      name="Refill DMAC Hash Switch" // Optional - can be used if name differs from id
                      isEnabled={refillDmacSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setRefillDmacSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setRefillDmacSwitchValue,
                          "Refill DMAC Hash"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Hash Modulus"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Hash Modulus
                    </label>
                    <input
                      type="number"
                      id="Hash Modulus"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Refill DMAC Hash"] !== null ? editActionData['Additional Action']["Refill DMAC Hash"]['Hash Modulus'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Refill DMAC Hash",
                        "Hash Modulus"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 1-65535"
                      disabled={refillDmacSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Ip Length"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Ip Length
                    </label>
                    <input
                      type="number"
                      id="Ip Length"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Refill DMAC Hash"] !== null ? editActionData['Additional Action']["Refill DMAC Hash"]['Ip Length'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Refill DMAC Hash",
                        "Ip Length"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 1-4"
                      disabled={refillDmacSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Fill Zero Enable"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Fill Zero Enable
                    </label>
                    <input
                      type="number"
                      id="Fill Zero Enable"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Refill DMAC Hash"] !== null ? editActionData['Additional Action']["Refill DMAC Hash"]['Fill Zero Enable'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Refill DMAC Hash",
                        "Fill Zero Enable"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 0-1"
                      pattern="[0-1]"
                      onKeyPress={(e) => {
                        // Prevent any key press that isn't 0 or 1
                        if (e.key !== "0" && e.key !== "1") {
                          e.preventDefault();
                        }
                        // Also prevent if there's already a digit
                        if (e.target.value.length > 0) {
                          e.preventDefault();
                        }
                      }}
                      onPaste={(e) => {
                        // Prevent paste
                        e.preventDefault();
                      }}
                      onWheel={(e) => e.target.blur()} // Prevent mouse wheel from changing value
                      onKeyDown={(e) => {
                        // Prevent up/down arrow keys
                        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                          e.preventDefault();
                        }
                      }}
                      disabled={refillDmacSwitchValue !== 1}
                    />
                  </div>
                </Col>
                <Col md="12 p-3 mb-2">
                  <div className="row">
                    <div className="d-flex align-items-center me-3 mb-2">
                      <h5 className="mb-0 me-4">Sample Output</h5>
                      <ToggleSwitch
                        id="Sample Output Switch" // Use the exact same ID as the original input for form compatibility
                        name="Sample Output Switch" // Optional - can be used if name differs from id
                        isEnabled={sampleOutputSwitchValue}
                        onToggle={(value) => {
                          // Update local state
                          setSampleOutputSwitchValue(value);

                          // Use your existing handler
                          handleSwitchChange(
                            value,
                            setSampleOutputSwitchValue,
                            "Sample Output"
                          );
                        }}
                        onChange={updateAction.handleChange} // Formik's handleChange
                        onBlur={updateAction.handleBlur} // Formik's handleBlur
                        isDisabled={false}
                      />
                    </div>

                    <div className="col-md-2 mb-2">
                      <label
                        htmlFor="Sample Output Interval Base"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Sample Output Interval Base
                      </label>
                      <input
                        type="number"
                        id="Sample Output Interval Base"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Sample Output",
                          "Sample Output Interval Base"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        placeholder="Ex: 0-65535"
                        disabled={sampleOutputSwitchValue !== 1}
                      />
                    </div>

                    <div className="col-md-2 mb-2">
                      <label
                        htmlFor="Sample Output Interval Start"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Sample Output Interval Start
                      </label>
                      <input
                        type="number"
                        id="Sample Output Interval Start"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Sample Output",
                          "Sample Output Interval Start"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        placeholder="Ex: 0-655355"
                        disabled={sampleOutputSwitchValue !== 1}
                      />
                    </div>

                    <div className="col-md-2 mb-2">
                      <label
                        htmlFor="Sample Output Interval End"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Sample Output Interval End
                      </label>
                      <input
                        type="number"
                        id="Sample Output Interval End"
                        className="form-control form-control-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Sample Output",
                          "Sample Output Interval End"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        placeholder="Ex: 0-65535"
                        disabled={sampleOutputSwitchValue !== 1}
                      />
                    </div>

                    <div className="col-md-2 mb-2">
                      <label
                        htmlFor="Sample Output Mode"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Sample Output Mode
                      </label>
                      <select
                        id="Sample Output Mode"
                        className="form-select form-select-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Sample Output",
                          "Sample Output Mode"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        name="Sample Output Mode"
                        disabled={sampleOutputSwitchValue !== 1}
                      >
                        <option value="">Select Output Mode</option>
                        {Gloabl_sample_output_layer_type.map((mode, index) => (
                          <option key={index} value={mode}>
                            {mode}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-2 mb-2">
                      <label
                        htmlFor="Sample Output Layer Type"
                        className="form-label"
                        style={{
                          marginBottom: "0px",
                          height: "40px", // Fixed height for labels
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        Sample Output Layer Type
                      </label>
                      <select
                        id="Sample Output Layer Type"
                        className="form-select form-select-sm"
                        defaultValue={checkaditionalaction(
                          "Additional Action",
                          "Sample Output",
                          "Sample Output Layer Type"
                        )}
                        onChange={updateAction.handleChange}
                        onBlur={updateAction.handleBlur}
                        name="Sample Output Layer Type"
                        disabled={sampleOutputSwitchValue !== 1}
                      >
                        <option value="">Select Layer Type</option>
                        {Global_sample_output_mode.map((layerType, index) => (
                          <option key={index} value={layerType}>
                            {layerType}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </Col>

                <Col md="12 p-3 mb-2">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Add MAC Tag</h5>
                    <ToggleSwitch
                      id="Add MAC Tag Switch" // Use the exact same ID as the original input for form compatibility
                      name="Add MAC Tag Switch" // Optional - can be used if name differs from id
                      isEnabled={macTagSwitchValue}
                      onToggle={(value) => {
                        // Update local state
                        setMacTagSwitchValue(value);

                        // Use your existing handler
                        handleSwitchChange(
                          value,
                          setMacTagSwitchValue,
                          "Add MAC Tag"
                        );
                      }}
                      onChange={updateAction.handleChange} // Formik's handleChange
                      onBlur={updateAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Mac Tag Port Type"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Mac Tag Port Type
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Port Type"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add MAC Tag"] !== null ? editActionData['Additional Action']["Add MAC Tag"]['Mac Tag Port Type'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Add MAC Tag",
                        "Mac Tag Port Type"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66"
                      disabled={macTagSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Mac Tag Region"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Mac Tag Region
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Region"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add MAC Tag"] !== null ? editActionData['Additional Action']["Add MAC Tag"]['Mac Tag Region'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Add MAC Tag",
                        "Mac Tag Region"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66"
                      disabled={macTagSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Mac Tag Small Province"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Mac Tag Small Province
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Small Province"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add MAC Tag"] !== null ? editActionData['Additional Action']["Add MAC Tag"]['Mac Tag Small Province'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Add MAC Tag",
                        "Mac Tag Small Province"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 77"
                      disabled={macTagSwitchValue !== 1}
                    />
                  </div>
                  <div className="mb-1 with-200 ml-1">
                    <label
                      htmlFor="Mac Tag Big Province"
                      className="form-label"
                      style={{ marginBottom: "0px" }}
                    >
                      Mac Tag Big Province
                    </label>
                    <input
                      type="number"
                      id="Mac Tag Big Province"
                      className="form-control  form-control-sm"
                      //defaultValue={editActionData['Additional Action'] !== undefined && editActionData['Additional Action']["Add MAC Tag"] !== null ? editActionData['Additional Action']["Add MAC Tag"]['Mac Tag Big Province'] : ""}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Add MAC Tag",
                        "Mac Tag Big Province"
                      )}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 66"
                      disabled={macTagSwitchValue !== 1}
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
                <button
                  type="submit"
                  className="btn btn-success"
                  disabled={pro_actionLoading}
                >
                  {pro_actionLoading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-1"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Updating...
                    </>
                  ) : (
                    "Update"
                  )}
                </button>
              </div>
            </ModalFooter>
          </form>
        </Modal>
      </>
    </React.Fragment>
  );
};

export default ActionConfiguration;
