import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardBody, Button, Input, Row, Col, Placeholder } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_TCP_REASSEMBLY_CONFIG, DOMAIN, PORT_8081, PROTOCOL } from '../../../../../helpers/url_helper';

const TCPReassConf = ({ searchTerm, showNewTCPReassForm, setShowNewTCPReassForm }) => {
  const [tcpReassInfo, setTcpReassInfo] = useState({});
  const [editingId, setEditingId] = useState(null);
  const { id: deviceIpAddress } = useParams();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTCPReassInfo();
  }, [deviceIpAddress]);

  const fetchTCPReassInfo = async () => {
    try {
      setIsLoading(true);
      const { deviceId, ...tcpReassData } = await axios.post(GET_TCP_REASSEMBLY_CONFIG, {
        deviceId: deviceIpAddress
      });
      setTcpReassInfo(tcpReassData);
    } catch (error) {
      console.error('Error fetching TCP Reass info:', error);
      setTcpReassInfo({});
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTcpReassInfo(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    try {
      await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpreass/update`, {
        deviceId: deviceIpAddress,
        ...tcpReassInfo
      });
      setEditingId(null);
      fetchTCPReassInfo();
    } catch (error) {
      console.error('Error updating TCP Reass:', error);
    }
  };

  const handleEdit = () => {
    setEditingId('config');
  };

  const handleCancel = () => {
    setEditingId(null);
    fetchTCPReassInfo();
  };

  if (isLoading) {
    return (
      <Card>
        <CardBody>
          <Placeholder animation="glow">
            <Placeholder xs={12} />
            <Placeholder xs={12} />
            <Placeholder xs={12} />
            <Placeholder xs={12} />
            <Placeholder xs={12} />
            <Placeholder xs={12} />
          </Placeholder>
        </CardBody>
      </Card>
    );
  }

  const renderInputField = (key, value) => {
    if (typeof value === 'boolean') {
      return (
        <Input
          type="select"
          name={key}
          value={value.toString()}
          onChange={handleInputChange}
        >
          <option value="true">True</option>
          <option value="false">False</option>
        </Input>
      );
    } else if (typeof value === 'number') {
      return (
        <Input
          type="number"
          name={key}
                                  onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
          value={value}
          onChange={handleInputChange}
        />
      );
    } else {
      return (
        <Input
          type="text"
          name={key}
          value={value}
          onChange={handleInputChange}
        />
      );
    }
  };

  return (
    <Card>
      <CardBody>
        {Object.entries(tcpReassInfo).map(([key, value]) => (
          <Row key={key} className="mb-2">
            <Col xs="6">{key}</Col>
            <Col xs="6">
              {editingId === 'config' ? renderInputField(key, value) : value.toString()}
            </Col>
          </Row>
        ))}
        {editingId === 'config' ? (
          <Row>
            <Col>
              <Button color="success" onClick={handleSubmit} className="mr-2">Save</Button>
              <Button color="danger" onClick={handleCancel}>Cancel</Button>
            </Col>
          </Row>
        ) : (
          <Button color="info" onClick={handleEdit}>Edit</Button>
        )}
      </CardBody>
    </Card>
  );
};

export default TCPReassConf;
