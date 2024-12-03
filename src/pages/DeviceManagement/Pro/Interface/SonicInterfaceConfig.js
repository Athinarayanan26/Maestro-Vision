import React, { useState, useEffect } from "react";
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
  FormFeedback,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form
} from "reactstrap";
import { toast } from "react-toastify";
import { UPDATE_INTF_CONFIG, GET_INTERFACE_INTFCONFIG } from "../../../../helpers/url_helper";
import { syslogStyles , buttonStyles} from "../CommonStyle";
import axios from "axios";
import { useDeviceManagement } from '../../Context/DeviceManagementContext';
import { useParams } from "react-router-dom";

function SonicInterfaceConfig(props) {
  const { isAdmin } = useDeviceManagement();
  const deviceId = useParams().id;
  const [interfaceConfig, setInterfaceConfig] = useState({
    deviceId: deviceId,
    isUpdate: true,
    id: props.goldstonemodalProps?.name,
    Fec: '',
    Mode: '',
    Speed: ''
  });

  const [savingInterface, setSavingInterface] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [interfaceData, setInterfaceData] = useState({});

  useEffect(() => {
    if (props.showModal && props.goldstonemodalProps?.name) {
      fetchInterfaceData();
    }
  }, [props.showModal, props.goldstonemodalProps?.name]);

  useEffect(() => {
    console.log('InterfaceConfig updated:', interfaceConfig);
  }, [interfaceConfig]);

  const fetchInterfaceData = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_INTERFACE_INTFCONFIG, {
        deviceId: deviceId
      });

      if (response) {
        const interfaces = response["Interface Id"] || {};
        setInterfaceData(interfaces);
        
        const currentInterface = interfaces[props.goldstonemodalProps?.name];
        if (currentInterface) {
          setInterfaceConfig({
            deviceId: deviceId,
            isUpdate: true,
            id: props.goldstonemodalProps?.name,
            Fec: currentInterface.Fec,
            Mode: currentInterface.Mode,
            Speed: currentInterface.Speed?.toString()
          });
        }
      }
    } catch (error) {
      console.error("Error fetching interface data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setInterfaceConfig(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchInterfaceData();
      if (props.onRefresh) {
        props.onRefresh(interfaceConfig);
      }
    } catch (error) {
      console.error("Error refreshing interface config:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleSubmit = async () => {
    const interfaceId = props.goldstonemodalProps?.name;
    const toastId = `update-interface-${interfaceId}`;
    
    setSavingInterface(prev => ({
      ...prev,
      [interfaceId]: true
    }));

    // toast.loading(`Updating interface configuration for ${interfaceId}...`, {
    //   toastId,
    //   pauseOnFocusLoss: false,
    //   closeButton: true,
    //   position: toast.POSITION.TOP_RIGHT,
    //   containerId: 'interface-config-toast'
    // });
    
    try {
      const payload = {
        deviceId: deviceId,
        isUpdate: true,
        id: interfaceConfig.id
      };

      const currentInterfaceData = interfaceData[interfaceId] || {};

      if(interfaceConfig.Fec !== currentInterfaceData.Fec) {
        payload.Fec = interfaceConfig.Fec;
      }
      if(interfaceConfig.Mode !== currentInterfaceData.Mode) {
        payload.Mode = interfaceConfig.Mode;
      }
      if(interfaceConfig.Speed !== currentInterfaceData.Speed?.toString()) {
        payload.Speed = parseInt(interfaceConfig.Speed);
      }

      console.log('Sending payload:', payload);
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
        await handleRefresh();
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

  const getSpeedOptions = () => {
    return [1000, 10000];
  };

  return (
    <Modal isOpen={props.showModal} toggle={() => props.setShowModal(false)} size="lg">
<ModalHeader toggle={() => props.setShowModal(false)}>

      {props.goldstonemodalProps?.name}
   
    <Button
      id="refreshBtn"
      onClick={handleRefresh}
      disabled={refreshing}
      style={{
        marginLeft: '10px',
        height: '28px',
        width: '28px',
        padding: 0,
        gap: '5px',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#e6f3ff',
        border: '1px solid #0d6efd',
        color: '#0d6efd'
      }}
    >
      {refreshing ? (
        <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
      ) : (
        <i className="ri-refresh-line" />
      )}
    </Button>
    <UncontrolledTooltip placement="bottom" target="refreshBtn">
      Refresh Configuration
    </UncontrolledTooltip>

</ModalHeader>
  
    <ModalBody>
      {loading ? (
        <div className="text-center p-3">
          <Spinner size="sm" />
        </div>
      ) : (
        <Form>
        <Row>
          <Col md={6}>
            <FormGroup>
              <Label>Speed</Label>
              <Input
                type="select"
                id="Speed"
                value={interfaceConfig.Speed}
                onChange={handleInputChange}
                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                className="form-control"
              >
                {getSpeedOptions().map(speed => (
                  <option key={speed} value={speed}>{speed}</option>
                ))}
              </Input>
            </FormGroup>
          </Col>
          <Col md={6}>
            <FormGroup>
              <Label>FEC</Label>
              <Input
                type="select"
                id="Fec"
                value={interfaceConfig.Fec}
                onChange={handleInputChange}
                className="form-control"
              >
                <option value="enable">Enable</option>
                <option value="disable">Disable</option>
              </Input>
            </FormGroup>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <FormGroup>
              <Label>Mode</Label>
              <Input
                type="select"
                id="Mode"
                value={interfaceConfig.Mode}
                onChange={handleInputChange}
                className="form-control"
              >
                <option value="tx-rx">tx-rx</option>
                <option value="txforce">txforce</option>
                <option value="loopback">loopback</option>
              </Input>
            </FormGroup>
          </Col>
          {/* Add another metric here if needed */}
        </Row>
      </Form>
      )}
    </ModalBody>
        
    <ModalFooter>
      {isAdmin && (
        <>
          <Button
            id="saveBtn"
            onClick={handleSubmit}
            disabled={savingInterface[props.goldstonemodalProps?.name] || loading}
            style={{
              width: '58px',
              height: '28px',
              padding: 0,
              gap: '5px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '4px',
              background: '#e6fff0',
              border: '1px solid #10b981',
              color: '#10b981'
            }}
          >
            {savingInterface[props.goldstonemodalProps?.name] ? (
              <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
            ) : (
              <>
                <i className="ri-save-line" style={{ fontSize: '14px' }} />
                Save
              </>
            )}
          </Button>
          <UncontrolledTooltip placement="bottom" target="saveBtn">
            Save Configuration
          </UncontrolledTooltip>
        </>
      )}
    </ModalFooter>
  </Modal>
  );
}

export default SonicInterfaceConfig;
