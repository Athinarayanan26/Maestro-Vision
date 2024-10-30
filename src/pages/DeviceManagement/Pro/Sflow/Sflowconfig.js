import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getSflowConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { UPDATE_SFLOW_CONFIG_DATA } from "../../../../helpers/url_helper";
import { toast } from "react-toastify";
import axios from "axios";
import {
  Button,
  Card,
  CardBody,
  Col,
  Table,
  Input,
  Label,
  Row,
  UncontrolledTooltip,
  Spinner
} from "reactstrap";

function Sflow(props) {
  document.title = "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | SFLOW Information";
  
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({});
  const [interfaceData, setInterfaceData] = useState([]);
  const [modifiedFields, setModifiedFields] = useState({});

  const sflowconfig = useSelector(
    (state) => state.AdvancedPP_reducer.pro_getsflowconfig
  );

  useEffect(() => {
    dispatch(getSflowConfigData(deviceIpAddress));
  }, [dispatch]);

  useEffect(() => {
    if(sflowconfig) {
      // Extract system config
      const systemConfig = Object.fromEntries(
        Object.entries(sflowconfig).filter(([key]) => key !== 'Interface Id')
      );
      setFormData(systemConfig);

      // Extract interface data
      if(sflowconfig['Interface Id']) {
        const interfaces = Object.entries(sflowconfig['Interface Id']).map(([name, values]) => ({
          name,
          ...values
        }));
        setInterfaceData(interfaces);
      }
    }
  }, [sflowconfig]);

  const handleSystemConfigChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value
    }));
    setModifiedFields(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleInterfaceChange = (index, key, value) => {
    const updatedInterfaces = [...interfaceData];
    const interfaceName = updatedInterfaces[index].name;
    updatedInterfaces[index] = {
      ...updatedInterfaces[index],
      [key]: value
    };
    setInterfaceData(updatedInterfaces);
    
    // Store modified interface field in format "interfaceName/fieldName": value
    setModifiedFields(prev => ({
      ...prev,
      [`${interfaceName}/${key}`]: value
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const commonFields = {};
      const interfaceFields = {};

      // Separate common and interface fields
      for (const [key, value] of Object.entries(modifiedFields)) {
        if (key.includes('/')) {
          // Handle interface fields
          if ([
            'Sflow Counters Enable',
            'Sflow Counters Expanded Enable', 
            'Sflow Counters Interval',
            'Sflow Flow Enable',
            'Sflow Flow Expanded Enable',
            'Sflow If Counters Enable',
            'Sflow Sample Direction',
            'Sflow Sample Mode',
            'Sflow Sample Rate Max',
            'Sflow Sample Rate Threshold',
            'Sflow Sampled Ethernet Enable',
            'Sflow Sampled IPv4 Enable',
            'Sflow Sampled IPv6 Enable',
            'Sflow Sampled Raw Packet Enable',
            'Sflow Sampled Record Bytes'
          ].includes(key.split('/')[1])) {
            interfaceFields[key] = parseInt(value);
          }
        } else {
          // Handle common fields
          if ([
            'Destination Port',
            'Sflow Counters Enable',
            'Sflow Enable',
            'Sflow Flow Drop Enable',
            'Src Port',
            'Version'
          ].includes(key)) {
            commonFields[key] = parseInt(value);
          }
        }
      }

      // Send requests based on modified fields
      if (Object.keys(commonFields).length > 0 && Object.keys(interfaceFields).length > 0) {
        // Send separate requests if both types are modified
        const commonResponse = await axios.post(UPDATE_SFLOW_CONFIG_DATA, {
          deviceId: deviceIpAddress,
          isUpdate: "true",
          ...commonFields
        });

        const interfaceResponse = await axios.post(UPDATE_SFLOW_CONFIG_DATA, {
          deviceId: deviceIpAddress,
          isUpdate: "true",
          ...interfaceFields
        });

        if (commonResponse?.statusCode === 200 && interfaceResponse?.statusCode === 200) {
          toast.success("Configuration updated successfully", {
            toastId: "update-success",
            pauseOnFocusLoss: false,
            autoClose: 3000
          });
        } else {
          toast.error("Update failed", {
            toastId: "update-error",
            pauseOnFocusLoss: false,
            autoClose: 3000
          });
        }
      } else {
        // Send single request if only one type is modified
        const payload = {
          deviceId: deviceIpAddress,
          isUpdate: "true",
          ...commonFields,
          ...interfaceFields
        };

        const response = await axios.post(UPDATE_SFLOW_CONFIG_DATA, payload);
        
        if(response?.statusCode === 200) {
          toast.success("Configuration updated successfully", {
            toastId: "update-success",
            pauseOnFocusLoss: false,
            autoClose: 3000
          });
        } else {
          toast.error(response?.message || "Update failed", {
            toastId: "update-error",
            pauseOnFocusLoss: false,
            autoClose: 3000
          });
        }
      }

      dispatch(getSflowConfigData(deviceIpAddress));
      setModifiedFields({});
    } catch(err) {
      toast.error("Failed to update configuration", {
        toastId: "update-error",
        pauseOnFocusLoss: false,
        autoClose: 3000
      });
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="text-end mb-3">
        <Button 
          color="primary" 
          onClick={handleSubmit} 
          disabled={loading}
          id="saveBtn"
        >
          {loading ? <Spinner size="sm"/> : <i className="ri-save-line" />}
        </Button>
        <UncontrolledTooltip target="saveBtn">
          Save 
        </UncontrolledTooltip>
      </div>

      <Col lg={12}>
        <Card>
          <CardBody>
            <Row className="mb-4">
              {Object.entries(formData).sort().map(([key, value], index) => (
                <Col md={4} key={index} className="mb-3">
                  <Label>
                    <div>{key}</div>
                  </Label>
                  <Input
                    type="text"
                    value={value}
                    onChange={(e) => handleSystemConfigChange(key, e.target.value)}
                    onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                  />
                </Col>
              ))}
            </Row>
          </CardBody>
        </Card>
      </Col>

      <Col lg={12}>
        <Card>
          <CardBody>
            <div style={{maxHeight: "400px", overflowY: "auto"}}>
              <Table className="table-striped table-nowrap align-middle mb-0" hover>
                <thead>
                  <tr>
                    <th>
                      <div>Interface</div>
                    </th>
                    {interfaceData[0] && Object.keys(interfaceData[0])
                      .filter(key => key !== 'name')
                      .sort()
                      .map((key, index) => (
                        <th key={index}>
                          <div>{key}</div>
                        </th>
                      ))
                    }
                  </tr>
                </thead>
                <tbody>
                  {interfaceData.map((iface, index) => (
                    <tr key={index}>
                      <td>{iface.name}</td>
                      {Object.entries(iface)
                        .filter(([key]) => key !== 'name')
                        .sort()
                        .map(([key, value], colIndex) => (
                          <td key={colIndex}>
                            <Input
                              type="number"
                              value={value}
                              onChange={(e) => handleInterfaceChange(index, key, e.target.value)}
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                            />
                          </td>
                        ))
                      }
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </CardBody>
        </Card>
      </Col>
    </div>
  );
}

export default Sflow;