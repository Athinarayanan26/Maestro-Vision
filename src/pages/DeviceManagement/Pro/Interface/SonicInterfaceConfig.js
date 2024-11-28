import React, { useState } from "react";
import {
  Modal,
  FormGroup,
  Label,
  Input,
  Row,
  Col,
  Button,
  Spinner,
  UncontrolledTooltip,
  FormFeedback
} from "reactstrap";
import { toast } from "react-toastify";
import { UPDATE_INTF_CONFIG } from "../../../../helpers/url_helper";
import { syslogStyles , buttonStyles} from "../CommonStyle";
import axios from "axios";

function SonicInterfaceConfig(props) {
  const [interfaceConfig, setInterfaceConfig] = useState({
    deviceId: props.deviceID,
    isUpdate: true,
    id: props.goldstonemodalProps?.name,
    Fec: props.goldstonemodalProps?.Fec,
    Mode: props.goldstonemodalProps?.Mode,
    Speed: props.goldstonemodalProps?.Speed
  });

  const [savingInterface, setSavingInterface] = useState({});

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setInterfaceConfig(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async () => {
    const interfaceId = props.goldstonemodalProps?.name;
    const toastId = `update-interface-${interfaceId}`;
    
    setSavingInterface(prev => ({
      ...prev,
      [interfaceId]: true
    }));

    toast.loading(`Updating interface configuration for ${interfaceId}...`, {
      toastId,
      pauseOnFocusLoss: false,
      closeButton: true,
      position: toast.POSITION.TOP_RIGHT,
      containerId: 'interface-config-toast'
    });
    
    try {
      const payload = {
        deviceId: interfaceConfig.deviceId,
        isUpdate: true,
        id: interfaceConfig.id
      };

      if(interfaceConfig.Fec !== props.goldstonemodalProps?.Fec) {
        payload.Fec = interfaceConfig.Fec;
      }
      if(interfaceConfig.Mode !== props.goldstonemodalProps?.Mode) {
        payload.Mode = interfaceConfig.Mode;
      }
      if(interfaceConfig.Speed !== props.goldstonemodalProps?.Speed) {
        payload.Speed = parseInt(interfaceConfig.Speed);
      }

      const response = await axios.post(UPDATE_INTF_CONFIG, payload);

      if (response?.statusCode === 200) {
        toast.update(toastId, {
          render: `Interface ${interfaceId} configuration updated successfully`,
          type: "success",
          isLoading: false,
          autoClose: 3000,
          pauseOnFocusLoss: false,
          closeButton: true,
          position: toast.POSITION.TOP_RIGHT,
          containerId: 'interface-config-toast'
        });
        props.setShowModal(false);
      } else {
        const errorMessage = response?.message || `Failed to update interface ${interfaceId} configuration`;
        toast.update(toastId, {
          render: errorMessage,
          type: "error", 
          isLoading: false,
          autoClose: 3000,
          pauseOnFocusLoss: false,
          closeButton: true,
          position: toast.POSITION.TOP_RIGHT,
          containerId: 'interface-config-toast'
        });
      }

    } catch (error) {
      toast.update(toastId, {
        render: `Error updating interface ${interfaceId} configuration: ${error.message || ""}`,
        type: "error",
        isLoading: false,
        autoClose: 3000,
        pauseOnFocusLoss: false,
        closeButton: true,
        position: toast.POSITION.TOP_RIGHT,
        containerId: 'interface-config-toast'
      });
    } finally {
      setSavingInterface(prev => ({
        ...prev,
        [interfaceId]: false
      }));
    }
  };

  return (
    <Modal
      isOpen={props.showModal}
      toggle={() => props.setShowModal(false)}
      centered
      size="sm"
      style={{...syslogStyles.container, maxWidth: '300px'}}
    >
      <div className="modal-header">
        <h5 className="modal-title">
          <span style={{
            ...buttonStyles.base,
            background: '#e6f3ff',
            border: '1px solid #0d6efd', 
            color: '#0d6efd',
            padding: '4px 8px',
            fontSize: '12px'
          }}>
            {props.goldstonemodalProps?.name}
          </span>
        </h5>
        <button
          type="button"
          className="btn-close"
          onClick={() => props.setShowModal(false)}
          disabled={savingInterface[props.goldstonemodalProps?.name]}
        />
      </div>
      <div className="modal-body">
        <Row>
          <Col md={12}>
            <FormGroup>
              <Label>Speed</Label>
              <div className="input-group">
                <Input
                  type="select"
                  id="Speed"
                  value={interfaceConfig.Speed}
                  onChange={handleInputChange}
                  onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                  className="form-control"
                  style={{
                    borderRadius: "4px",
                    backgroundColor: "#f8f9fa",
                    border: "1px solid #ced4da",
                    padding: "0.375rem 0.75rem",
                    fontSize: "0.875rem",
                    height: "calc(1.5em + 0.75rem + 2px)"
                  }}
                >
                  <option value={1000}>1000</option>
                  <option value={10000}>10000</option>
                </Input>
              </div>
            </FormGroup>

            <FormGroup>
              <Label>FEC</Label>
              <div className="input-group">
                <Input
                  type="select"
                  id="Fec"
                  value={interfaceConfig.Fec}
                  onChange={handleInputChange}
                  className="form-control"
                  style={{
                    borderRadius: "4px",
                    backgroundColor: "#f8f9fa",
                    border: "1px solid #ced4da",
                    padding: "0.375rem 0.75rem",
                    fontSize: "0.875rem",
                    height: "calc(1.5em + 0.75rem + 2px)"
                  }}
                >
                  <option value="enable">Enable</option>
                  <option value="disable">Disable</option>
                </Input>
              </div>
            </FormGroup>

                  
            <FormGroup>
              <Label>Mode</Label>
              <div className="input-group">
                <Input
                  type="select"
                  id="Mode"
                  value={interfaceConfig.Mode}
                  onChange={handleInputChange}
                  className="form-control"
                  style={{
                    borderRadius: "4px",
                    backgroundColor: "#f8f9fa",
                    border: "1px solid #ced4da",
                    padding: "0.375rem 0.75rem",
                    fontSize: "0.875rem",
                    height: "calc(1.5em + 0.75rem + 2px)"
                  }}
                >
                  <option value="tx-rx">tx-rx</option>
                  <option value="txforce">txforce</option>
                  <option value="loopback">loopback</option>
                </Input>
              </div>
            </FormGroup>
          </Col>
        </Row>
      </div>
      <div className="modal-footer" style={syslogStyles.toolbar}>
        <Button
          id="saveBtn"
          onClick={handleSubmit}
          disabled={savingInterface[props.goldstonemodalProps?.name]}
          style={syslogStyles.saveButton}
        >
          {savingInterface[props.goldstonemodalProps?.name] ? (
            <Spinner size="sm" style={syslogStyles.spinner} />
          ) : (
            <i className="ri-save-line" style={syslogStyles.icon}></i>
          )}
        </Button>
        <UncontrolledTooltip placement="bottom" target="saveBtn">
          Save Configuration
        </UncontrolledTooltip>
      </div>
    </Modal>
  );
}

export default SonicInterfaceConfig;
