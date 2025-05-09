import React, { useState, useEffect } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Row,
  Col,
  Spinner,
  UncontrolledTooltip,
} from "reactstrap";
import axios from "axios";
import { CREATE_NEW_ELAG_CONFIG, DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { toast } from "react-toastify";

const ElagConfigModal = ({ isOpen, toggle, elagData, deviceID, onConfigUpdate }) => {
  const [formData, setFormData] = useState({
    elagId: "",
    "Admin Status": "",
    "Interfaces": [],
    "Load Balance Weight": "",
    "Load Balance Mode": "",
    "Is Dynamic Or Elastic": "dynamic"
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);



  useEffect(() => {
    if (elagData) {
      // Force a reset of form data with the new elagData
      setFormData({
        elagId: elagData.elagId || "",
        "Admin Status": elagData["Admin Status"] || "",
        "Interfaces": elagData.Interfaces || [],
        "Load Balance Weight": elagData["Load Balance Weight"] || "",
        "Load Balance Mode": elagData["Load Balance Mode"] || "",
        "Is Dynamic Or Elastic": elagData["Is Dynamic Or Elastic"] || "dynamic"
      });
    } else {
      // Reset form when elagData is null/undefined
      setFormData({
        elagId: "",
        "Admin Status": "",
        "Interfaces": [],
        "Load Balance Weight": "",
        "Load Balance Mode": "",
        "Is Dynamic Or Elastic": "dynamic"
      });
    }
  }, [elagData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true); 
    const originalData = { ...elagData };

    try {
      const payload = {
        deviceId: deviceID,
        interfaceId: {
          [formData.elagId]: {
            "Admin Status": formData["Admin Status"],
            "Interfaces": formData.Interfaces,
            "Load Balance Weight": formData["Load Balance Weight"],
            "Load Balance Mode": formData["Load Balance Mode"],
            "Is Dynamic Or Elastic": formData["Is Dynamic Or Elastic"]
          }
        }
      };

      const response = await axios.post(CREATE_NEW_ELAG_CONFIG, payload);
      if (response) {
        toast.success("ELAG configuration updated successfully");
        // await onConfigUpdate();
        toggle();
      }
    } catch (error) {
      // await onConfigUpdate();
      console.error("Error updating ELAG configuration:", error);
      toast.error("Failed to update ELAG configuration");
      setFormData({
        elagId: originalData.elagId || "",
        "Admin Status": originalData["Admin Status"] || "",
        "Interfaces": originalData.Interfaces || [],
        "Load Balance Weight": originalData["Load Balance Weight"] || "",
        "Load Balance Mode": originalData["Load Balance Mode"] || "",
        "Is Dynamic Or Elastic": originalData["Is Dynamic Or Elastic"] || "dynamic"
      });

      console.log("Failed save");

      handleRefresh();
    }
    finally {

        setIsSaving(false); 
      }
  };

  
const toggleDeleteModal = () => {
  setIsDeleteModalOpen(!isDeleteModalOpen);
};


  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const payload = {
        deviceId: deviceID,
        id: elagData.elagId
      };
  
      const response = await axios.delete(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag`, {
        data: payload
      });
      if (response) {
        toast.success("ELAG configuration deleted successfully");
        await onConfigUpdate(); // This will refresh the UI
        toggle();
      }
    } catch (error) {
      console.error("Error deleting ELAG configuration:", error);
      toast.error("Failed to delete ELAG configuration");
    } finally {
      setIsDeleting(false);
      toggleDeleteModal();
    }
  };
  

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await onConfigUpdate(); // Get the latest data
      
      // Explicitly reset form data to match the refreshed elagData
      setFormData({
        elagId: elagData.elagId || "",
        "Admin Status": elagData["Admin Status"] || "",
        "Interfaces": elagData.Interfaces || [],
        "Load Balance Weight": elagData["Load Balance Weight"] || "",
        "Load Balance Mode": elagData["Load Balance Mode"] || "",
        "Is Dynamic Or Elastic": elagData["Is Dynamic Or Elastic"] || "dynamic"
      });
    } catch (error) {
      console.error("Error refreshing configuration:", error);
    } finally {
      setRefreshing(false);
    }
  };


    return (
      <>
        <Modal isOpen={isOpen} toggle={toggle} size="lg">
        <ModalHeader toggle={toggle}>
          ELAG {elagData?.elagId}
          <Button
            id="refreshElagBtn"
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
              color: '#0d6efd',
             
            }}
          >
            {refreshing ? (
              <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
            ) : (
              <i className="ri-refresh-line" />
            )}
          </Button>
          <UncontrolledTooltip placement="bottom" target="refreshElagBtn">
            Refresh Configuration
          </UncontrolledTooltip>
        </ModalHeader>
            <ModalBody>
                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col md={6}>
                            <FormGroup>
                                <Label for="elagId">ELAG ID <span style={{ color: 'red' }}>&nbsp;*</span> </Label>
                                <Input
                                    type="text"
                                    name="elagId"
                                    id="elagId"
                                    value={formData.elagId}
                                    onChange={handleInputChange}
                                    required
                                />
                            </FormGroup>
                        </Col>
                        <Col md={6}>
                            <FormGroup>
                                <Label for="Admin Status">Admin Status <span style={{ color: 'red' }}>&nbsp;*</span></Label>
                                <Input
                                    type="text"
                                    name="Admin Status"
                                    id="adminStatus"
                                    value={formData["Admin Status"]}
                                    onChange={handleInputChange}
                                    placeholder="Enter admin status number"
                                />
                            </FormGroup>
                        </Col>
                    </Row>
                    <Row>
                        <Col md={6}>
                            <FormGroup>
                                <Label for="Is Dynamic Or Elastic">ELAG Type <span style={{ color: 'red' }}>&nbsp;*</span> </Label>
                                <Input
                                    type="select"
                                    name="Is Dynamic Or Elastic"
                                    id="elagType"
                                    value={formData["Is Dynamic Or Elastic"]}
                                    onChange={handleInputChange}
                                >
                                    <option value="dynamic">Dynamic</option>
                                    <option value="elastic">Elastic</option>
                                </Input>
                            </FormGroup>
                        </Col>
                        <Col md={6}>
                            <FormGroup>
                                <Label for="Load Balance Mode">Load Balance Mode</Label>
                                <Input
                                    type="select"
                                    name="Load Balance Mode"
                                    id="loadBalanceMode"
                                    value={formData["Load Balance Mode"]}
                                    onChange={handleInputChange}
                                >
                                    <option value="">Select Mode</option>
                                    <option value="unoccupied">Unoccupied</option>
                                    <option value="round_robin">Round Robin</option>
                                    <option value="wrr">WRR</option>
                                    <option value="outer_src_dst_ip">Outer Src Dst IP</option>
                                    <option value="outer_src_ip">Outer Src IP</option>
                                    <option value="outer_dst_ip">Outer Dst IP</option>
                                    <option value="inner_src_dst_ip">Inner Src Dst IP</option>
                                    <option value="inner_src_ip">Inner Src IP</option>
                                    <option value="inner_dst_ip">Inner Dst IP</option>
                                </Input>
                            </FormGroup>
                        </Col>
                    </Row>
                    <Row>
          <Col md={6}>
            <FormGroup>
              <Label for="Interfaces">Interfaces <span style={{ color: 'red' }}>&nbsp;*</span></Label>
              <Input
                type="text"
                name="Interfaces"
                id="interfaces"
                value={formData.Interfaces.join(', ')}
                onChange={(e) => {
                  const interfaces = e.target.value.split(',').map(intf => intf.trim());
                  setFormData(prev => ({
                    ...prev,
                    Interfaces: interfaces.filter(intf => intf !== '')
                  }));
                }}
                placeholder="e.g., X1, X4"
              />
            </FormGroup>
          </Col>
          <Col md={6}>
            <FormGroup>
              <Label for="Load Balance Weight">Load Balance Weight</Label>
              <Input
                type="text"
                name="Load Balance Weight"
                id="loadBalanceWeight"
                value={formData["Load Balance Weight"]}
                onChange={handleInputChange}
                placeholder="e.g., 1:2"
              />
            </FormGroup>
          </Col>
        </Row>
        <div className="d-flex justify-content-end mt-3 gap-2">
  <Button
    onClick={toggleDeleteModal}
    disabled={isDeleting || isSaving}
    style={{
      height: '28px',
      width: '70px',
      padding: 0,
      gap: '-2px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '4px',
      background: '#ffe6e6',
      border: '1px solid #ef4444',
      color: '#ef4444',
    }}
  >
    {isDeleting ? (
      <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
    ) : (
      <>
        <i 
          className="ri-delete-bin-line align-middle me-1" 
          style={{ fontSize: '14px' }}
        />
        Delete
      </>
    )}
  </Button>
  <Button
    type="submit"
    disabled={isSaving}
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
    {isSaving ? (
      <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
    ) : (
      <>
        <i 
          className="ri-save-line" 
          style={{ fontSize: '14px' }}
        />
        Save
      </>
    )}
  </Button>
</div>
                </Form>
            </ModalBody>
            </Modal>
            <Modal isOpen={isDeleteModalOpen} toggle={toggleDeleteModal}>
            <ModalHeader toggle={toggleDeleteModal}>Confirm Delete</ModalHeader>
            <ModalBody>
                Are you sure you want to delete this ELAG configuration?
            </ModalBody>
            <div className="modal-footer">
                <Button color="secondary" onClick={toggleDeleteModal}>
                    Cancel
                </Button>
                <Button color="danger" onClick={handleDelete}>
                    Delete
                </Button>
            </div>
       
        </Modal>
        </>
    );
};

export default ElagConfigModal;