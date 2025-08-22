import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { MultiSelect } from "react-multi-select-component";
import { useFormik } from "formik";
import { useAdvancedPacketBroker } from "../../../../Routing/PacketBrokerNewDesign/PacketBrokerThreePane/Context/Context.js";
import {
  Global_Interface_Type,
  Global_Erspan_Type,
  Global_Designated_Strip,
  Global_slice_type,
  Global_desensitization_offset_type,
  Global_sample_output_mode,
  Gloabl_sample_output_layer_type,
  Global_load_balance_mode,
  Gloabl_edit_destination_ip_type,
} from "../../../../../common/globalfields";
import ToggleSwitch from "../ToggleSwitch";
import { Row, Col, Button, Spinner } from "reactstrap";
import { useParams } from "react-router-dom";
import {
  deleteActionData,
  updateActionData,
  createActionData,
  getActionDataById,
} from "../../../../../store/AdvancedPacketBroker/action";
import { AddButton, DeleteButton } from "../../CommonStyle";
import { Loading } from "../../Interfaces/IngressGroup/IngressCommon.jsx";
import {
  ADD_TENANT_TAG_PARAMS,
  ADD_VLAN_PARAMS,
  BASIC_ACTION_PARAMS,
  DESENSITIZATION_PARAMS,
  DESIGNATED_STRIP_PARAMS,
  EDIT_MAC_PARAMS,
  ERSPAN_ENCAPSULATION_PARAMS,
  GRE_ENCAPSULATION_PARAMS,
  REMOVE_GRE_PARAMS,
  REMOVE_MPLS_PARAMS,
  REMOVE_VLAN_PARAMS,
  REMOVE_VXLAN_PARAMS,
  SAMPLE_OUT_PARAMS,
  EDIT_DESTINATION_IP_PARAMS,
  SLICE_PARAMS,
  TIME_STAMPING_PARAMS,
  VXLA_ENCAPSULATION_PARAMS,
} from "../../../../../common/locale.js";

const ActionConfiguration = ({
  actionId,
  isNewAction,
  toggle = () => {},
  handleRefresh,
}) => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const contextData = useAdvancedPacketBroker() || {};
  const deviceId = deviceIpAddress || contextData.deviceId;
  const [editActionData, setEditActionData] = useState({});
  const [modal_list, setmodal_list] = useState(true);
  const tog_list = () => {
    setmodal_list(!modal_list);
  };
  const [modal_list2, setmodal_list2] = useState(false);
  const tog_list2 = () => {
    setmodal_list2(!modal_list2);
  };
  const [erspanSwitchValue, setErspanSwitchValue] = useState(0);
  const [editMacSwitchValue, setEditMacSwitchValue] = useState(0);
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
  const [sampleOutputSwitchValue, setSampleOutputSwitchValue] = useState(0);
  const [editDestinationIpSwitchValue, setEditDestinationIpSwitchValue] =
    useState(0);
  const [selected, setSelected] = useState([]);

  const {
    pro_getactiondatabyid,
    pro_actionLoading,
    pro_getsflowconfig,
    pro_getActionLoading,
    pro_createactiondata,
  } = useSelector((state) => state?.AdvancedPP_reducer);

  useEffect(() => {
    if (!pro_actionLoading && pro_createactiondata) {
      toggle();
    }
  }, [pro_actionLoading]);

  useEffect(() => {
    if (isNewAction) {
      setmodal_list2(false);
      tog_list();
      resetForm();
    } else {
      setmodal_list(false);
      tog_list2();
      resetForm();
    }
  }, [isNewAction]);

  useEffect(() => {
    if (!isNewAction) {
      if (!pro_getActionLoading && pro_getactiondatabyid.Id) {
        handleAction(actionId);
      }
    } else {
      setSelected([]);
    }
  }, [isNewAction, pro_getactiondatabyid, pro_getActionLoading]);

  const transformInputToOutput = (inputData) => {
    return Object.keys(inputData !== undefined ? inputData : {}).map((key) => ({
      value: key,
      label: key,
    }));
  };

  const options = transformInputToOutput(pro_getsflowconfig["Interface Id"]);

  // 3. Update the delete handler
  const handleDelete = (groupid) => {
    dispatch(
      deleteActionData({
        deviceId: deviceId,
        id: parseInt(groupid),
      })
    );
    handleRefresh("hard");
  };

  const createNewAction = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: true,
    initialValues: {},
    onSubmit: async (values) => {
      // Initialize action objects using the parameter variables
      const basic_action = {};
      BASIC_ACTION_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          basic_action[param] = values[param];
        }
      });

      if (values.Elags) {
        basic_action["Elags"] = values.Elags.split(",").map((num) =>
          parseInt(num.trim())
        );
      }

      const edit_mac = {};
      EDIT_MAC_PARAMS.forEach((param) => {
        if (param === "Edit MAC Switch") {
          edit_mac["Switch"] = values[param];
        } else if (param in values && values[param]) {
          edit_mac[param] = values[param];
        }
      });

      const sample_output = {};
      SAMPLE_OUT_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Sample Output Switch"
            ? (sample_output["Switch"] = values[param])
            : (sample_output[param] = values[param]);
        }
      });

      const edit_destination_ip = EDIT_DESTINATION_IP_PARAMS.reduce(
        (acc, param) => {
          if (!(param in values) || !values[param]) return acc;

          if (param === "Edit Destination Ip Switch") {
            acc["Switch"] = values[param];
          } else if (param === "Edit Destination IpV4") {
            acc[param] = values[param];
            acc._types.push("ipv4_only");
          } else if (param === "Edit Destination IpV6") {
            acc[param] = values[param];
            acc._types.push("ipv6_only");
          } else if (param !== "Edit Destination Ip Type") {
            acc[param] = values[param];
          }

          return acc;
        },
        { _types: [] }
      );

      if (edit_destination_ip._types.length > 1) {
        edit_destination_ip["Edit Destination Ip Type"] = "both";
      } else if (edit_destination_ip._types.length === 1) {
        edit_destination_ip["Edit Destination Ip Type"] =
          edit_destination_ip._types[0];
      }

      delete edit_destination_ip._types;

      const desensitization = {};
      DESENSITIZATION_PARAMS.forEach((param) => {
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

      if (values["Desensitization Keyword Length"]) {
        desensitization["Desensitization Keyword Length"] = values[
          "Desensitization Keyword Length"
        ]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }

      const gre_encapsulation = {};
      GRE_ENCAPSULATION_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "GRE Encapsulation Switch"
            ? (gre_encapsulation["Switch"] = values[param])
            : (gre_encapsulation[param] = values[param]);
        }
      });

      const remove_tunnel_header_gre = {};
      REMOVE_GRE_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header GRE Switch"
            ? (remove_tunnel_header_gre["Switch"] = values[param])
            : (remove_tunnel_header_gre[param] = values[param]);
        }
      });

      const remove_tunnel_header_vlan = {};
      REMOVE_VLAN_PARAMS.forEach((param) => {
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
      REMOVE_VXLAN_PARAMS.forEach((param) => {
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
      REMOVE_MPLS_PARAMS.forEach((param) => {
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
      VXLA_ENCAPSULATION_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "VXLAN Encapsulation Switch"
            ? (vxlan_encapsulation["Switch"] = values[param])
            : (vxlan_encapsulation[param] = values[param]);
        }
      });

      const slice = {};
      SLICE_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Slice Switch"
            ? (slice["Switch"] = values[param])
            : (slice[param] = values[param]);
        }
      });

      const time_stamping = {};
      TIME_STAMPING_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Time Stamping Switch"
            ? (time_stamping["Switch"] = values[param])
            : (time_stamping[param] = values[param]);
        }
      });

      const designated_strip = {};
      DESIGNATED_STRIP_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Designated Strip Switch"
            ? (designated_strip["Switch"] = values[param])
            : (designated_strip[param] = values[param]);
        }
      });

      const add_vlan = {};
      ADD_VLAN_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          add_vlan[param] = values[param];
        }
      });

      if (values.Vlans) {
        add_vlan["Vlans"] = values.Vlans.split(",").map((num) =>
          parseInt(num.trim())
        );
      }

      if (values["Add VLAN Switch"]) {
        add_vlan["Switch"] = values["Add VLAN Switch"];
      }

      const add_tenant_tag = {};
      ADD_TENANT_TAG_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Add Tenant Tag Switch"
            ? (add_tenant_tag["Switch"] = values[param])
            : (add_tenant_tag[param] = values[param]);
        }
      });

      const erspan_encapsulation = {};
      ERSPAN_ENCAPSULATION_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Erspan Encapsulation Switch"
            ? (erspan_encapsulation["Switch"] = values[param])
            : (erspan_encapsulation[param] = values[param]);
        }
      });

      if (erspanSwitchValue !== undefined) {
        erspan_encapsulation["Switch"] = erspanSwitchValue;
      }

      if (editMacSwitchValue !== undefined) {
        edit_mac["Switch"] = editMacSwitchValue;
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

      if (sampleOutputSwitchValue !== undefined) {
        sample_output["Switch"] = sampleOutputSwitchValue;
      }
      if (editDestinationIpSwitchValue !== undefined) {
        edit_destination_ip["Switch"] = editDestinationIpSwitchValue;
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
        deviceId: deviceId,
        isUpdate: false,
        Id: {},
      };

      requestParams["Id"][values.actionid] = {};
      requestParams["Id"][values.actionid]["Basis Action"] = {};
      createbasicaction(requestParams, values.actionid, basic_action);
      requestParams["Id"][values.actionid]["Additional Action"] = {};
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
        "Sample Output",
        sample_output
      );

      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Edit Destination Ip",
        edit_destination_ip
      );

      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Desensitization",
        desensitization
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header GRE",
        remove_tunnel_header_gre
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header VLAN",
        remove_tunnel_header_vlan
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header VXLAN",
        remove_tunnel_header_vxlan
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header MPLS",
        remove_tunnel_header_mpls
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Slice",
        slice
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Time Stamping",
        time_stamping
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Designated Strip",
        designated_strip
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Add VLAN",
        add_vlan
      );

      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Edit MAC",
        edit_mac
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "GRE Encapsulation",
        gre_encapsulation
      );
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

      dispatch(createActionData(requestParams)).then((re) => {
        handleRefresh("hard");
        resetForm(); // Make sure resetForm is called after successful creation
        setmodal_list(false); // Close the modal after submission
      });
    },
  });

  // Improve the resetForm function to ensure all state is cleared
  const resetForm = () => {
    // Reset all toggle switches
    setErspanSwitchValue(0);
    setEditMacSwitchValue(0);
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
    setSampleOutputSwitchValue(0);
    setEditDestinationIpSwitchValue(0);
    // Reset selected interfaces
    setSelected(() => []);

    // Clear the editActionData and actionId
    setEditActionData({});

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
    setEditMacSwitchValue(
      Number(checkaditionalaction("Additional Action", "Edit MAC", "Switch")) ||
        0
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
    setSampleOutputSwitchValue(
      Number(
        checkaditionalaction("Additional Action", "Sample Output", "Switch")
      ) || 0
    );

    setEditDestinationIpSwitchValue(
      Number(
        checkaditionalaction(
          "Additional Action",
          "Edit Destination Ip",
          "Switch"
        )
      ) || 0
    );
  }, [editActionData]);

  const updateAction = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {},
    onSubmit: async (values) => {
      if (!values.actionId) {
        values.actionId = actionId; // Use the state variable that was set when opening the edit modal
      }
      const basic_action = {};
      BASIC_ACTION_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          basic_action[param] = values[param];
        } else {
          basic_action[param] = values[param]
            ? values[param]
            : editActionData["Basis Action"][param];
        }
      });

      if (
        selected.length > 0 &&
        values["Interfaces"] &&
        values["Interfaces"]?.length == selected.length
      ) {
        basic_action["Interfaces"] = selected.map((item) => item.value);
      }

      if (values.Elags) {
        basic_action["Elags"] = values.Elags.split(",").map((num) =>
          parseInt(num.trim())
        );
      }

      const edit_mac = {};
      EDIT_MAC_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Edit Mac Switch"
            ? (edit_mac["Switch"] = values[param])
            : (edit_mac[param] = values[param]);
        } else if (editMacSwitchValue && editMacSwitchValue !== 0) {
          edit_mac[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["Edit MAC"][param];
        }
      });

      const sample_output = {};
      SAMPLE_OUT_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Sample Output Switch"
            ? (sample_output["Switch"] = values[param])
            : (sample_output[param] = values[param]);
        } else if (sampleOutputSwitchValue && sampleOutputSwitchValue !== 0) {
          sample_output[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["Sample Output"][param];
        }
      });

      const edit_destination_ip = EDIT_DESTINATION_IP_PARAMS.reduce(
        (acc, param) => {
          if (!(param in values) || !values[param]) return acc;

          if (param === "Edit Destination Ip Switch") {
            acc["Switch"] = values[param];
          } else if (param === "Edit Destination IpV4") {
            acc[param] = values[param];
            acc._types.push("ipv4_only");
          } else if (param === "Edit Destination IpV6") {
            acc[param] = values[param];
            acc._types.push("ipv6_only");
          } else if (param !== "Edit Destination Ip Type") {
            acc[param] = values[param];
          }

          return acc;
        },
        { _types: [] }
      );

      if (edit_destination_ip._types.length > 1) {
        edit_destination_ip["Edit Destination Ip Type"] = "both";
      } else if (edit_destination_ip._types.length === 1) {
        edit_destination_ip["Edit Destination Ip Type"] =
          edit_destination_ip._types[0];
      }

      delete edit_destination_ip._types;

      let desensitization = {};

      if (desensitizationSwitchValue === 0) {
        // Only send Switch with value 0
        desensitization = { Switch: 0 };
      } else {
        // Build full desensitization object
        DESENSITIZATION_PARAMS.forEach((param) => {
          if (
            param in values &&
            values[param] !== null &&
            values[param] !== ""
          ) {
            desensitization[
              param === "Desensitization Switch" ? "Switch" : param
            ] = values[param];
          } else {
            desensitization[param] =
              values[param] ??
              editActionData["Additional Action"]["Desensitization"][param];
          }
        });

        if (desensitizationSwitchValue !== undefined) {
          desensitization["Switch"] = desensitizationSwitchValue;
        }

        // Parse fields into arrays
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

        if (values["Desensitization Keyword Length"]) {
          desensitization["Desensitization Keyword Length"] = values[
            "Desensitization Keyword Length"
          ]
            .split(",")
            .map((num) => parseInt(num.trim()));
        }
      }
      const gre_encapsulation = {};
      GRE_ENCAPSULATION_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "GRE Encapsulation Switch"
            ? (gre_encapsulation["Switch"] = values[param])
            : (gre_encapsulation[param] = values[param]);
        } else if (greEncapSwitchValue !== 0) {
          gre_encapsulation[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["GRE Encapsulation"][param];
        }
      });

      const remove_tunnel_header_gre = {};
      REMOVE_GRE_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header GRE Switch"
            ? (remove_tunnel_header_gre["Switch"] = values[param])
            : (remove_tunnel_header_gre[param] = values[param]);
        } else if (removeGreSwitchValue !== 0) {
          remove_tunnel_header_gre[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["Remove Tunnel Header GRE"][
                param
              ];
        }
      });
      const remove_tunnel_header_vlan = {};
      REMOVE_VLAN_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header VLAN Switch"
            ? (remove_tunnel_header_vlan["Switch"] = values[param])
            : (remove_tunnel_header_vlan[param] = values[param]);
        } else if (removeVlanSwitchValue !== 0) {
          remove_tunnel_header_vlan[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["Remove Tunnel Header VLAN"][
                param
              ];
        }
      });
      if (values["Vlan Layers"]) {
        remove_tunnel_header_vlan["Vlan Layers"] = values["Vlan Layers"]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }
      const remove_tunnel_header_vxlan = {};
      REMOVE_VXLAN_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header VXLAN Switch"
            ? (remove_tunnel_header_vxlan["Switch"] = values[param])
            : (remove_tunnel_header_vxlan[param] = values[param]);
        } else if (removeVxlanSwitchValue !== 0) {
          remove_tunnel_header_vxlan[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["Remove Tunnel Header VXLAN"][
                param
              ];
        }
      });
      if (values["Vxlan Layers"]) {
        remove_tunnel_header_vxlan["Vxlan Layers"] = values["Vxlan Layers"]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }
      const remove_tunnel_header_mpls = {};
      REMOVE_MPLS_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header MPLS Switch"
            ? (remove_tunnel_header_mpls["Switch"] = values[param])
            : (remove_tunnel_header_mpls[param] = values[param]);
        } else if (removeMplsSwitchValue !== 0) {
          remove_tunnel_header_mpls[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["Remove Tunnel Header MPLS"][
                param
              ];
        }
      });
      if (values["Mpls Layers"]) {
        remove_tunnel_header_mpls["Mpls Layers"] = values["Mpls Layers"]
          .split(",")
          .map((num) => parseInt(num.trim()));
      }
      const vxlan_encapsulation = {};
      VXLA_ENCAPSULATION_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "VXLAN Encapsulation Switch"
            ? (vxlan_encapsulation["Switch"] = values[param])
            : (vxlan_encapsulation[param] = values[param]);
        } else if (vxlanEncapSwitchValue !== 0) {
          vxlan_encapsulation[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["VXLAN Encapsulation"][param];
        }
      });
      const slice = {};
      SLICE_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Slice Switch"
            ? (slice["Switch"] = values[param])
            : (slice[param] = values[param]);
        } else if (sliceSwitchValue !== 0) {
          slice[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["Slice"][param];
        }
      });
      const time_stamping = {};
      [""].forEach((param) => {
        if (param in values && values[param]) {
          param === "Time Stamping Switch"
            ? (time_stamping["Switch"] = values[param])
            : (time_stamping[param] = values[param]);
        } else if (timeStampingSwitchValue !== 0) {
          time_stamping[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["Time Stamping"][param];
        }
      });
      const designated_strip = {};
      DESIGNATED_STRIP_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Designated Strip Switch"
            ? (designated_strip["Switch"] = values[param])
            : (designated_strip[param] = values[param]);
        } else if (designatedStripSwitchValue !== 0) {
          designated_strip[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["Designated Strip"][param];
        }
      });

      const add_vlan = {};
      ADD_VLAN_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          add_vlan[param] = values[param];
        } else if (vlanSwitchValue !== 0) {
          add_vlan[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["Add VLAN"][param];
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

      const erspan_encapsulation = {};

      ERSPAN_ENCAPSULATION_PARAMS.forEach((param) => {
        if (param in values && values[param]) {
          param === "Erspan Encapsulation Switch"
            ? (erspan_encapsulation["Switch"] = values[param])
            : (erspan_encapsulation[param] = values[param]);
        } else if (erspanSwitchValue !== 0) {
          erspan_encapsulation[param] = values[param]
            ? values[param]
            : editActionData["Additional Action"]["Erspan Encapsulation"][
                param
              ];
        }
      });

      if (values["Load Balance Mode"]) {
        basic_action["Load Balance Mode"] = values["Load Balance Mode"];
      }

      if (erspanSwitchValue !== undefined) {
        erspan_encapsulation["Switch"] = erspanSwitchValue;
      }
      if (editMacSwitchValue !== undefined) {
        edit_mac["Switch"] = editMacSwitchValue;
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

      if (sampleOutputSwitchValue !== undefined) {
        sample_output["Switch"] = sampleOutputSwitchValue;
      }
      if (editDestinationIpSwitchValue !== undefined) {
        edit_destination_ip["Switch"] = editDestinationIpSwitchValue;
      }

      const requestParams = {
        deviceId: deviceId,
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

      if (edit_mac && Object.keys(edit_mac).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Edit MAC"] =
          edit_mac;
      }
      if (sample_output && Object.keys(sample_output).length > 0) {
        requestParams["Id"][actionId]["Additional Action"]["Sample Output"] =
          sample_output;
      }

      if (edit_destination_ip && Object.keys(edit_destination_ip).length > 0) {
        requestParams["Id"][actionId]["Additional Action"][
          "Edit Destination Ip"
        ] = edit_destination_ip;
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
          .length === 0
      ) {
        delete requestParams["Id"][actionId]["Additional Action"];
      }

      if (
        Object.keys(requestParams["Id"][actionId]["Basis Action"]).length === 0
      ) {
        delete requestParams["Id"][actionId]["Basis Action"];
      }

      // Deep clean: remove empty string values ("") at any nested level
      function deepClean(obj) {
        if (Array.isArray(obj)) {
          return obj
            .map(deepClean)
            .filter((v) => v !== "" && v !== null && v !== undefined);
        } else if (obj !== null && typeof obj === "object") {
          const cleaned = {};
          for (const key in obj) {
            const value = deepClean(obj[key]);
            if (value !== "" && value !== null && value !== undefined) {
              cleaned[key] = value;
            }
          }
          return cleaned;
        }
        return obj;
      }

      const cleanedRequestParams = deepClean(requestParams);

      dispatch(updateActionData(cleanedRequestParams));
      updateAction.resetForm();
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

          case "Add VLAN": {
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(
                ADD_VLAN_PARAMS.map((field) => [field, ""])
              ),
            });
            ADD_VLAN_PARAMS.forEach((field) => {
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
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(SLICE_PARAMS.map((field) => [field, ""])),
            });
            SLICE_PARAMS.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "VXLAN Encapsulation": {
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(
                VXLA_ENCAPSULATION_PARAMS.map((field) => [field, ""])
              ),
            });
            VXLA_ENCAPSULATION_PARAMS.forEach((field) => {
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
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(
                GRE_ENCAPSULATION_PARAMS.map((field) => [field, ""])
              ),
            });
            GRE_ENCAPSULATION_PARAMS.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Desensitization": {
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(
                DESENSITIZATION_PARAMS.map((field) => [field, ""])
              ),
            });
            DESENSITIZATION_PARAMS.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Sample Output": {
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(
                SAMPLE_OUT_PARAMS.map((field) => [field, ""])
              ),
            });
            SAMPLE_OUT_PARAMS.forEach((field) => {
              const element = document.getElementById(field);
              if (element) element.value = "";
            });
            break;
          }

          case "Edit Destination Ip": {
            updateAction.setValues({
              ...updateAction.values,
              ...Object.fromEntries(
                EDIT_DESTINATION_IP_PARAMS.map((field) => [field, ""])
              ),
            });
            EDIT_DESTINATION_IP_PARAMS.forEach((field) => {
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
      pro_getactiondatabyid?.["Id"][key] !== undefined
        ? pro_getactiondatabyid?.["Id"][key]
        : { Id: {} }
    );

    updateAction.setFieldValue("actionId", key);
    if (pro_getactiondatabyid["Id"][key]?.["Basis Action"]) {
      // Initialize the selected interfaces
      if (pro_getactiondatabyid["Id"][key]?.["Basis Action"]?.["Interfaces"]) {
        const initialInterfaces = pro_getactiondatabyid["Id"][key][
          "Basis Action"
        ]["Interfaces"].map((interfaceitem) => ({
          label: interfaceitem,
          value: interfaceitem,
        }));
        setSelected(initialInterfaces);
      } else {
        setSelected([]);
      }

      // Initialize CPU VLAN interfaces
    }
    setmodal_list2(true);
  };

  if (pro_getActionLoading) return <Loading />;

  return (
    <React.Fragment>
      <div
        style={{
          padding: "10px",
        }}
      >
        <div className="d-flex justify-content-between align-items-center me-3 mb-2">
          <div className="d-flex align-items-center gap-2 mb-2 ms-auto">
            {/*           <div className="d-flex justify-content-between align-items-center gap-2 mb-2"> */}
            <Button
              id="refreshButton"
              onClick={() => {
                actionId !== "New Action"
                  ? dispatch(getActionDataById({ deviceId, id: actionId }))
                  : resetForm();
              }}
              className="d-flex justify-content-center align-items-center "
              style={{
                width: "28px",
                height: "28px",
                padding: 0,
                borderRadius: "4px",
                background: "#e6f3ff",
                border: "1px solid #0d6efd",
                color: "#0d6efd",
              }}
            >
              <i className="ri-refresh-line"></i>
            </Button>
            {!isNewAction && (
              <Button
                onClick={() => handleDelete(actionId)}
                style={{
                  ...DeleteButton,
                  width: "28px",
                  height: "28px",
                }}
              >
                <i className="ri-delete-bin-line" />
              </Button>
            )}
            <Button
              id="saveButton"
              style={{
                ...AddButton,
              }}
              onClick={() => {
                isNewAction
                  ? createNewAction.handleSubmit()
                  : updateAction.handleSubmit();
              }}
            >
              {!pro_actionLoading ? (
                <i className="ri-save-line" style={{ fontSize: "14px" }}></i>
              ) : (
                <Spinner size="sm" style={{ width: "14px", height: "14px" }} />
              )}
            </Button>
          </div>
        </div>
        {/* create new action form */}
        {!modal_list2 ? (
          <form
            className="tablelist-form"
            onSubmit={(e) => {
              e.preventDefault();
              createNewAction.handleSubmit();
              return false;
            }}
          >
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
                    placeholder="Ex: 1-128"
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
                      if (parseInt(newValue) < 1 || parseInt(newValue) > 128) {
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
                    disabled={createNewAction.values.Elags && createNewAction.values.Elags.trim() !== ''}
                    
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
                    disabled={selected.length > 0}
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
                    placeholder="Ex: 00:1A:37:88:99:AB"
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
                    placeholder="Ex: 00:1A:2B:3C:4D:5E"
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
                    placeholder="Ex: 00:1A:37:88:99:AB"
                    disabled={editMacSwitchValue !== 1}
                  />
                </div>
                <span style={{ display: "none" }}>
                  {checkaditionalaction(
                    "Additional Action",
                    "Edit MAC",
                    "Edit Mac Type"
                  )}
                </span>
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
                    onChange={createNewAction.handleChange}
                    onBlur={createNewAction.handleBlur}
                    disabled={editMacSwitchValue !== 1}
                  >
                    <option value="">Select Type</option>
                    <option value="src_only">src_only</option>
                    <option value="dst_only">dst_only</option>
                    <option value="both">both</option>
                  </select>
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
                      handleSwitchChange(value, setVlanSwitchValue, "Add VLAN");
                    }}
                    onChange={createNewAction.handleChange} // Formik's handleChange
                    onBlur={createNewAction.handleBlur} // Formik's handleBlur
                    isDisabled={false}
                  />
                </div>
                <span style={{ display: "none" }}>
                  {checkaditionalaction(
                    "Additional Action",
                    "Add VLAN",
                    "Vlan Load Balance Mode"
                  )}
                </span>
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
                    placeholder="Ex: 2:1"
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
                    placeholder=" Ex: 00:1A:37:88:99:AB"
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
                    placeholder="Ex: 0-16"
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
                    placeholder="Ex: 0-3"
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
                    placeholder="Ex: 0-15"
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
                    placeholder="Ex: 00:1A:37:88:99:AB"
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
                      placeholder="Ex: 0-65535"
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
                      placeholder='Ex: "aaa","bbb"'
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
                      placeholder="Ex: -32767-32767"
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
                <div className="row">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Edit Destination Ip</h5>
                    <ToggleSwitch
                      id="Edit Destination Ip Switch" // Use the exact same ID as the original input for form compatibility
                      name="Edit Destination Ip Switch" // Optional - can be used if name differs from id
                      isEnabled={editDestinationIpSwitchValue}
                      onToggle={(value) => {
                        setEditDestinationIpSwitchValue(value);

                        handleSwitchChange(
                          value,
                          setEditDestinationIpSwitchValue,
                          "Edit Destination Ip"
                        );
                      }}
                      onChange={createNewAction.handleChange} // Formik's handleChange
                      onBlur={createNewAction.handleBlur} // Formik's handleBlur
                      isDisabled={false}
                    />
                  </div>
                  <div className="col-md-2 mb-2">
                    <label
                      htmlFor="Edit Destination IpV4"
                      className="form-label"
                      style={{
                        marginBottom: "0px",
                        height: "40px", // Fixed height for labels
                        display: "flex",
                        alignItems: "flex-start",
                      }}
                    >
                      Edit Destination IpV4
                    </label>
                    <input
                      type="text"
                      id="Edit Destination IpV4"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder="Ex: 192.168.1.100"
                      disabled={editDestinationIpSwitchValue !== 1}
                    />
                  </div>
                  <div className="col-md-2 mb-2">
                    <label
                      htmlFor="Edit Destination IpV6"
                      className="form-label"
                      style={{
                        marginBottom: "0px",
                        height: "40px", // Fixed height for labels
                        display: "flex",
                        alignItems: "flex-start",
                      }}
                    >
                      Edit Destination IpV6
                    </label>
                    <input
                      type="text"
                      id="Edit Destination IpV6"
                      className="form-control  form-control-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      placeholder=" Ex: 00:1A:37:88:99:AB"
                      disabled={editDestinationIpSwitchValue !== 1}
                    />
                  </div>

                  <div className="col-md-2 mb-2">
                    <label
                      htmlFor="Edit Destination Ip Type"
                      className="form-label"
                      style={{
                        marginBottom: "0px",
                        height: "40px", // Fixed height for labels
                        display: "flex",
                        alignItems: "flex-start",
                      }}
                    >
                      Edit Destination Ip Type
                    </label>
                    <select
                      id="Edit Destination Ip Type"
                      className="form-select form-select-sm"
                      onChange={createNewAction.handleChange}
                      onBlur={createNewAction.handleBlur}
                      name="Edit Destination Ip Type"
                      disabled={true}
                    >
                      <option value="">Select Type</option>
                      {Gloabl_edit_destination_ip_type.map((mode, index) => (
                        <option key={index} value={mode}>
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>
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
            </Row>
          </form>
        ) : (
          <form
            className="tablelist-form"
            onSubmit={(e) => {
              e.preventDefault();
              updateAction.handleSubmit();
              return false;
            }}
          >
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
                    placeholder="Ex: 1-128"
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
                    disabled={updateAction.values.Elags && updateAction.values.Elags.trim() !== ''}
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
                    disabled={selected.length > 0}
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
                    defaultValue={checkaditionalaction(
                      "Additional Action",
                      "Erspan Encapsulation",
                      "Erspan Destination Mac"
                    )}
                    onChange={updateAction.handleChange}
                    onBlur={updateAction.handleBlur}
                    placeholder="Ex: 00:1A:37:88:99:AB"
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
                  <span style={{ display: "none" }}>
                    {checkaditionalaction(
                      "Additional Action",
                      "Erspan Encapsulation",
                      "Erspan Type"
                    )}
                  </span>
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
                    placeholder="Ex: 00:1A:37:88:99:AB"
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
                    <option value="src_only">src_only</option>
                    <option value="dst_only">dst_only</option>
                    <option value="both">both</option>
                  </select>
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
                      handleSwitchChange(value, setVlanSwitchValue, "Add VLAN");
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
                    id="Vlan Load Balance Mode"
                    className="form-select  form-select-sm"
                    defaultValue={checkaditionalaction(
                      "Additional Action",
                      "Add VLAN",
                      "Vlan Load Balance Mode"
                    )}
                    onChange={updateAction.handleChange}
                    onBlur={updateAction.handleBlur}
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
                    defaultValue={checkaditionalaction(
                      "Additional Action",
                      "Add VLAN",
                      "Load Balance Weight"
                    )}
                    onChange={updateAction.handleChange}
                    onBlur={updateAction.handleBlur}
                    placeholder="Ex: 2:1"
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
                    defaultValue={checkaditionalaction(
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
                  <span style={{ display: "none" }}>
                    {checkaditionalaction(
                      "Additional Action",
                      "Slice",
                      "Slice Type"
                    )}{" "}
                  </span>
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
                    defaultValue={checkaditionalaction(
                      "Additional Action",
                      "VXLAN Encapsulation",
                      "Vxlan Destination Mac"
                    )}
                    onChange={updateAction.handleChange}
                    onBlur={updateAction.handleBlur}
                    placeholder="Ex: 00:1A:37:88:99:AB"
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
                    defaultValue={checkaditionalaction(
                      "Additional Action",
                      "Remove Tunnel Header MPLS",
                      "Mpls Layers"
                    )}
                    onChange={updateAction.handleChange}
                    onBlur={updateAction.handleBlur}
                    placeholder="Ex: 0-16"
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
                    defaultValue={checkaditionalaction(
                      "Additional Action",
                      "Remove Tunnel Header VXLAN",
                      "Vxlan Layers"
                    )}
                    onChange={updateAction.handleChange}
                    onBlur={updateAction.handleBlur}
                    placeholder="Ex: 0-3"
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
                    defaultValue={checkaditionalaction(
                      "Additional Action",
                      "Remove Tunnel Header VLAN",
                      "Vlan Layers"
                    )}
                    onChange={updateAction.handleChange}
                    onBlur={updateAction.handleBlur}
                    placeholder="Ex: 0-16"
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
                    defaultValue={checkaditionalaction(
                      "Additional Action",
                      "GRE Encapsulation",
                      "Gre Destination Mac"
                    )}
                    onChange={updateAction.handleChange}
                    onBlur={updateAction.handleBlur}
                    placeholder="Ex: 00:1A:37:88:99:AB"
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
                    defaultValue={checkaditionalaction(
                      "Additional Action",
                      "GRE Encapsulation",
                      "Gre Destination Ip"
                    )}
                    onChange={updateAction.handleChange}
                    onBlur={updateAction.handleBlur}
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
                    <span style={{ display: "none" }}>
                      {checkaditionalaction(
                        "Additional Action",
                        "Desensitization",
                        "Desensitization Select Mode"
                      )}
                    </span>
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
                      placeholder="Ex: 0-65535"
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
                      placeholder="Ex: 0-255"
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
                    <span style={{ display: "none" }}>
                      {checkaditionalaction(
                        "Additional Action",
                        "Desensitization",
                        "Desensitization Mode"
                      )}
                    </span>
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
                      placeholder="Ex: -32767-32767"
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
                      placeholder="0-65535"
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
                    <span style={{ display: "none" }}>
                      {checkaditionalaction(
                        "Additional Action",
                        "Desensitization",
                        "Desensitization Offset Type"
                      )}
                    </span>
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
                <div className="row">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Edit Destination Ip</h5>
                    <ToggleSwitch
                      id="Edit Destination Ip Switch"
                      name="Edit Destination Ip Switch"
                      isEnabled={editDestinationIpSwitchValue}
                      onToggle={(value) => {
                        setEditDestinationIpSwitchValue(value);

                        handleSwitchChange(
                          value,
                          setEditDestinationIpSwitchValue,
                          "Edit Destination Ip"
                        );
                      }}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      isDisabled={false}
                    />
                  </div>
                  <div className="col-md-2 mb-2">
                    <label
                      htmlFor="Edit Destination IpV4"
                      className="form-label"
                      style={{
                        marginBottom: "0px",
                        height: "40px",
                        display: "flex",
                        alignItems: "flex-start",
                      }}
                    >
                      Edit Destination IpV4
                    </label>
                    <input
                      type="text"
                      id="Edit Destination IpV4"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder="Ex: 192.168.1.100"
                      disabled={editDestinationIpSwitchValue !== 1}
                      defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Edit Destination Ip",
                        "Edit Destination IpV4"
                      )}
                    />
                  </div>
                  <div className="col-md-2 mb-2">
                    <label
                      htmlFor="Edit Destination IpV6"
                      className="form-label"
                      style={{
                        marginBottom: "0px",
                        height: "40px",
                        display: "flex",
                        alignItems: "flex-start",
                      }}
                    >
                      Edit Destination IpV6
                    </label>
                    <input
                      type="text"
                      id="Edit Destination IpV6"
                      className="form-control  form-control-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      placeholder=" Ex: 00:1A:37:88:99:AB"
                      disabled={editDestinationIpSwitchValue !== 1} defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Edit Destination Ip",
                        "Edit Destination IpV6"
                      )}
                    />
                  </div>

                  <div className="col-md-2 mb-2">
                    <label
                      htmlFor="Edit Destination Ip Type"
                      className="form-label"
                      style={{
                        marginBottom: "0px",
                        height: "40px",
                        display: "flex",
                        alignItems: "flex-start",
                      }}
                    >
                      Edit Destination Ip Type
                    </label>
                    <select
                      id="Edit Destination Ip Type"
                      className="form-select form-select-sm"
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      name="Edit Destination Ip Type"
                      disabled={true} defaultValue={checkaditionalaction(
                        "Additional Action",
                        "Edit Destination Ip",
                        "Edit Destination Ip Type"
                      )}
                    >
                      <option value="">Select Type</option>
                      {Gloabl_edit_destination_ip_type.map((mode, index) => (
                        <option key={index} value={mode}>
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </Col>

              <Col md="12 p-3 mb-2">
                <div className="row">
                  <div className="d-flex align-items-center me-3 mb-2">
                    <h5 className="mb-0 me-4">Sample Output</h5>
                    <ToggleSwitch
                      id="Sample Output Switch"
                      name="Sample Output Switch"
                      isEnabled={sampleOutputSwitchValue}
                      onToggle={(value) => {
                        setSampleOutputSwitchValue(value);

                        handleSwitchChange(
                          value,
                          setSampleOutputSwitchValue,
                          "Sample Output"
                        );
                      }}
                      onChange={updateAction.handleChange}
                      onBlur={updateAction.handleBlur}
                      isDisabled={false}
                    />
                  </div>

                  <div className="col-md-2 mb-2">
                    <label
                      htmlFor="Sample Output Interval Base"
                      className="form-label"
                      style={{
                        marginBottom: "0px",
                        height: "40px",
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
                    <span style={{ display: "none" }}>
                      {checkaditionalaction(
                        "Additional Action",
                        "Sample Output",
                        "Sample Output Mode"
                      )}
                    </span>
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
                      {Global_sample_output_mode.map((mode, index) => (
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
                    <span style={{ display: "none" }}>
                      {checkaditionalaction(
                        "Additional Action",
                        "Sample Output",
                        "Sample Output Layer Type"
                      )}
                    </span>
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
                      {Gloabl_sample_output_layer_type.map(
                        (layerType, index) => (
                          <option key={index} value={layerType}>
                            {layerType}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>
              </Col>
            </Row>
          </form>
        )}
      </div>
    </React.Fragment>
  );
};

export default ActionConfiguration;
