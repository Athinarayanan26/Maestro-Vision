import React, { useState, useRef } from "react";
import {
  Modal,
  Button,
  Spinner,
  UncontrolledTooltip,
  ModalHeader,
  ModalBody,
} from "reactstrap";
import InterfaceAdvancedConfig from "./InterfaceAdvancedConfig";
import { useParams } from "react-router-dom";

function SonicInterfaceConfig(props) {
  const deviceId = useParams().id;

  const [refreshing, setRefreshing] = useState(false);

  // Ref for InterfaceAdvancedConfig
  const advancedConfigRef = useRef();

  const handleClose = () => props.setShowModal(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      if (advancedConfigRef.current) {
        await advancedConfigRef.current.fetchAdvancedConfig();
      }
    } catch (error) {
      console.error("Error refreshing interface config:", error);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <Modal isOpen={props.showModal} toggle={handleClose} size="lg">
      <ModalHeader toggle={handleClose}>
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
          ref={advancedConfigRef}
        />
      </ModalBody>
    </Modal>
  );
}

export default SonicInterfaceConfig;
