import React, { useCallback, useState, useRef, useEffect } from "react";
import { Modal, Button, Form, FloatingLabel, Row, Col } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { useFormik } from "formik";

export default function PortGroup({
  portGroup,
  setPortGroup,
  ports,
  setPorts,
  createGroup,
  removeGroup,
  groupOperation,
  portChannelData,
}) {
  const [groupName, setGroupName] = React.useState("");
  const [error, setError] = useState("");
  console.log(portChannelData, typeof portChannelData);
  const handleClose = (e) => {
    setPortGroup(false);
  };
  {
    const setGroupNaming = (e) => setGroupName(e.target.value);
    useEffect(() => {
      if (portChannelData && Object.keys(portChannelData).length > 0) {
        setGroupName(portChannelData.data.label.split("PortChannel")[1]);
      }
    }, [portChannelData]);
    return (
      <>
        {portGroup ? (
          <Modal show={portGroup} onHide={handleClose}>
            <Modal.Header closeButton>
              <Modal.Title>Port Channels Grouping</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Row className="g-2">
                <Col md>
                  <FloatingLabel
                    controlId="floatingInput"
                    label="Portchannel ID(1-16)"
                    className="mb-3"
                    variant="primary"
                  >
                    <Form.Control
                      type="text"
                      placeholder="name"
                      value={groupName}
                      onChange={setGroupNaming}
                      min={1}
                      max={16}
                    />
                  </FloatingLabel>
                </Col>
                <Col md>
                  <FloatingLabel controlId="floatingPassword" label="Members">
                    <Form.Control
                      type="text"
                      placeholder="Password"
                      value={ports.map((port) => port.id)}
                    />
                  </FloatingLabel>
                </Col>
              </Row>
            </Modal.Body>
            <Modal.Footer>
              <Button
                hidden={groupOperation === "group"}
                variant="secondary"
                onClick={() => removeGroup(ports, groupName)}
              >
                Remove Port Channels
              </Button>
              <Button
                hidden={groupOperation === "ungroup"}
                variant="primary"
                onClick={() => createGroup(ports, groupName)}
              >
                Add Port Channels
              </Button>
            </Modal.Footer>
          </Modal>
        ) : (
          ""
        )}
      </>
    );
  }
}
