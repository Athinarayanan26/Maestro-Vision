import React, { useState, useEffect, useRef } from "react";
import {
  Modal,
  Button,
  Spinner,
  UncontrolledTooltip,
  ModalHeader,
  ModalBody,
} from "reactstrap";
import { toast } from "react-toastify";
import {
  UPDATE_INTF_CONFIG,
  GET_INTERFACE_INTFCONFIG,
} from "../../../../helpers/url_helper";
import InterfaceAdvancedConfig from "./InterfaceAdvancedConfig";
import axios from "axios";
import { useDeviceManagement } from "../../Context/DeviceManagementContext";
import { useParams } from "react-router-dom";

function SonicInterfaceConfig(props) {
  const { isAdmin } = useDeviceManagement();
  const deviceId = useParams().id;
  const [interfaceConfig, setInterfaceConfig] = useState({
    deviceId: deviceId,
    isUpdate: true,
    id: props.goldstonemodalProps?.name,
    Fec: "",
    Mode: "",
    Speed: "",
  });

  const [savingInterface, setSavingInterface] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [interfaceData, setInterfaceData] = useState({});

  // Create a ref for InterfaceAdvancedConfig
  const advancedConfigRef = useRef();

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      // Call the fetchAdvancedConfig function from the ref
      if (advancedConfigRef.current) {
        await advancedConfigRef.current.fetchAdvancedConfig();
      }
      // if (props.onRefresh) {
      //   props.onRefresh(interfaceConfig);
      // }
    } catch (error) {
      console.error("Error refreshing interface config:", error);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <Modal
      isOpen={props.showModal}
      toggle={() => props.setShowModal(false)}
      size="lg"
    >
      <ModalHeader toggle={() => props.setShowModal(false)}>
        {props.goldstonemodalProps?.name}

        <Button
          id="refreshBtn"
          onClick={handleRefresh}
          disabled={refreshing}
          style={{
            marginLeft: "10px",
            height: "28px",
            width: "28px",
            padding: 0,
            gap: "5px",
            alignItems: "center",
            justifyContent: "center",
            background: "#e6f3ff",
            border: "1px solid #0d6efd",
            color: "#0d6efd",
          }}
        >
          {refreshing ? (
            <Spinner size="sm" style={{ width: "14px", height: "14px" }} />
          ) : (
            <i className="ri-refresh-line" />
          )}
        </Button>
        <UncontrolledTooltip placement="bottom" target="refreshBtn">
          Refresh Configuration
        </UncontrolledTooltip>
      </ModalHeader>

      <ModalBody>
        <InterfaceAdvancedConfig
          port={props.goldstonemodalProps?.name}
          ref={advancedConfigRef} // Pass the ref to InterfaceAdvancedConfig
        />
      </ModalBody>
    </Modal>
  );
}

export default SonicInterfaceConfig;
