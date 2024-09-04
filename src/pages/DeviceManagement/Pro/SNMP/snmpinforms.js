import React, { useEffect, useState } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SimpleBar from "simplebar-react";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import {
  Card,
  CardBody,
  CardHeader,
  Table,
  UncontrolledTooltip,
  Input,
  Button,
} from "reactstrap";

const SNMPInforms = () => {
  document.title = "PM-NMS | SNMP Informs";
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(true);
  const [informs, setInforms] = useState([]);
  const [editingRow, setEditingRow] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    fetchInforms();
  }, [deviceId]);

  const fetchInforms = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/getInforms", { deviceId });
      setInforms(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching informs:", error);
      setLoading(false);
    }
  };

  const handleEdit = (index) => {
    setEditingRow(index);
  };

  const handleSave = async (index) => {
    try {
      await axios.put(`/api/updateInform/${informs[index].id}`, informs[index]);
      setEditingRow(null);
      toast.success("SNMP Inform Updated Successfully!");
    } catch (error) {
      console.error("Error updating SNMP inform:", error);
      toast.error("Failed to update SNMP inform");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/deleteInform/${id}`);
      toast.success("SNMP Inform Deleted Successfully!");
      fetchInforms();
    } catch (error) {
      console.error('Error deleting SNMP inform:', error);
      toast.error('Failed to delete SNMP inform');
    }
  };

  const handleInputChange = (e, index, field) => {
    const updatedInforms = [...informs];
    updatedInforms[index][field] = e.target.value;
    setInforms(updatedInforms);
  };

  const handleAddClick = () => {
    setIsAdding(true);
    setInforms([
      {
        deviceId: deviceId,
        address: "",
        port: "",
        version: "",
        community: "",
        user_name: "",
        priv_auth_mode: "",
        priv_password: "",
      },
      // ...informs,
    ]);
  };

  const handleAddSave = async () => {
    try {
      const newInform = informs[0];
      await axios.post("/api/createInform", newInform);
      toast.success("SNMP Inform Added Successfully!");
      setIsAdding(false);
      fetchInforms();
    } catch (error) {
      console.error("Error submitting SNMP inform:", error);
      toast.error("Failed to submit SNMP inform");
    }
  };

  const handleAddCancel = () => {
    setIsAdding(false);
    setInforms(informs.slice(1));
  };

  return (
    <>
      <Card>
        <CardHeader>
          <h4 className="card-title mb-0">SNMP INFORMS</h4>
          <div className="col-auto" style={{ right: "10px", position: "absolute" }}>
            <button
              type="button"
              className="btn btn-success d-flex align-items-center gap-1"
              onClick={handleAddClick}
              id="addnewconfig"
            >
              Add
            </button>
            <UncontrolledTooltip placement="bottom" target="addnewconfig">
              Add New SNMP Inform
            </UncontrolledTooltip>
          </div>
        </CardHeader>
        <CardBody>
            <div className="table-responsive">
              <Table className="table-striped table-nowrap align-middle mb-0">
                <tbody>
                  {isAdding && (
                    <tr>
                      <td>
                        <div className="form-floating">
                          <Input
                            type="text"
                            id="address"
                              autoComplete="off"
                            value={informs[0].address}
                            onChange={(e) => handleInputChange(e, 0, 'address')}
                            placeholder="Address"
                          />
                          <label htmlFor="address">Address</label>
                        </div>
                      </td>
                      <td>
                        <div className="form-floating">
                          <Input
                            type="number"
                            id="port"
                            onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                            autoComplete="off"
                            value={informs[0].port}
                            onChange={(e) => handleInputChange(e, 0, 'port')}
                            placeholder="Port"
                          />
                          <label htmlFor="port">Port</label>
                        </div>
                      </td>
                      <td>
                        <div className="form-floating">
                          <Input
                            type="select"
                            id="version"
                            autoComplete="off"
                            value={informs[0].version}
                            onChange={(e) => handleInputChange(e, 0, 'version')}
                          >
                            <option value="">Select Version</option>
                            <option value="v2c">v2c</option>
                            <option value="V1">V1</option>
                          </Input>
                          <label htmlFor="version">Version</label>
                        </div>
                      </td>
                      <td>
                        <div className="form-floating">
                          <Input
                            type="text"
                            id="community"
                            autoComplete="off"
                            value={informs[0].community}
                            onChange={(e) => handleInputChange(e, 0, 'community')}
                            placeholder="Community"
                          />
                          <label htmlFor="community">Community</label>
                        </div>
                      </td>
                      <td>
                        <div className="form-floating">
                          <Input
                            type="text"
                            id="user_name"
                              autoComplete="off"
                            value={informs[0].user_name}
                            onChange={(e) => handleInputChange(e, 0, 'user_name')}
                            placeholder="User Name"
                          />
                          <label htmlFor="user_name">User Name</label>
                        </div>
                      </td>
                      <td>
                        <div className="form-floating">
                          <Input
                            type="select"
                            id="priv_auth_mode"
                            autoComplete="off"
                            value={informs[0].priv_auth_mode}
                            onChange={(e) => handleInputChange(e, 0, 'priv_auth_mode')}
                          >
                            <option value="">Select Priv Auth Mode</option>
                            <option value="DES">DES</option>
                            <option value="AES">AES</option>
                          </Input>
                          <label htmlFor="priv_auth_mode">Priv Auth Mode</label>
                        </div>
                      </td>
                      <td>
                        <div className="form-floating">
                          <Input
                            type="password"
                            id="priv_password"
                            value={informs[0].priv_password}
                            onChange={(e) => handleInputChange(e, 0, 'priv_password')}
                            placeholder="Priv Password"
                          />
                          <label htmlFor="priv_password">Priv Password</label>
                        </div>
                      </td>
                      <td style={{ position: 'sticky', right: 0, background: 'white' }}>
                        <Button color="success" size="sm" onClick={handleAddSave}>Save</Button>
                        <Button color="secondary" size="sm" className="ms-1" onClick={handleAddCancel}>Cancel</Button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          {loading ? (
            <Loader />
          ) : (
            <div className="table-responsive" >
              <Table className="table-striped table-nowrap align-middle mb-0">
                <thead>
                  <tr>
                    <th scope="col">Address</th>
                    <th scope="col">Port</th>
                    <th scope="col">Version</th>
                    <th scope="col">Community</th>
                    <th scope="col">User Name</th>
                    <th scope="col">Priv Auth Mode</th>
                    <th scope="col">Priv Password</th>
                    <th scope="col" style={{ position: 'sticky', right: 0, background: 'white' }}>Action</th>
                  </tr>
                </thead>
                <tbody style={{ maxHeight:'50px' , overflowY:'scroll'}}>
                  
             
                    {informs.slice(isAdding ? 1 : 0).map((inform, index) => (
                      <tr key={index}>
                        <td>
                          {editingRow === index ? (
                            <Input
                              type="text"

                              value={inform.address}
                              onChange={(e) => handleInputChange(e, index, 'address')}
                            />
                          ) : (
                            inform.address
                          )}
                        </td>
                        <td>
                          {editingRow === index ? (
                            <Input
                              type="number"
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                              value={inform.port}
                              onChange={(e) => handleInputChange(e, index, 'port')}
                            />
                          ) : (
                            inform.port
                          )}
                        </td>
                        <td>
                          {editingRow === index ? (
                            <Input
                              type="select"
                              value={inform.version}
                              onChange={(e) => handleInputChange(e, index, 'version')}
                            >
                              <option value="v2c">v2c</option>
                              <option value="V1">V1</option>
                            </Input>
                          ) : (
                            inform.version
                          )}
                        </td>
                        <td>
                          {editingRow === index ? (
                            <Input
                              type="text"
                              value={inform.community}
                              onChange={(e) => handleInputChange(e, index, 'community')}
                            />
                          ) : (
                            inform.community
                          )}
                        </td>
                        <td>
                          {editingRow === index ? (
                            <Input
                              type="text"
                              value={inform.user_name}
                              onChange={(e) => handleInputChange(e, index, 'user_name')}
                            />
                          ) : (
                            inform.user_name
                          )}
                        </td>
                        <td>
                          {editingRow === index ? (
                            <Input
                              type="select"
                              value={inform.priv_auth_mode}
                              onChange={(e) => handleInputChange(e, index, 'priv_auth_mode')}
                            >
                              <option value="DES">DES</option>
                              <option value="AES">AES</option>
                            </Input>
                          ) : (
                            inform.priv_auth_mode
                          )}
                        </td>
                        <td>
                          {editingRow === index ? (
                            <Input
                              type="password"
                              value={inform.priv_password}
                              onChange={(e) => handleInputChange(e, index, 'priv_password')}
                            />
                          ) : (
                            inform.priv_password
                          )}
                        </td>
                        <td style={{ position: 'sticky', right: 0, background: 'white' }}>
                          {editingRow === index ? (
                            <Button color="success" size="sm" onClick={() => handleSave(index)}>Save</Button>
                          ) : (
                            <Button color="primary" size="sm" onClick={() => handleEdit(index)}>Edit</Button>
                          )}
                          <Button color="danger" size="sm" className="ms-1" onClick={() => handleDelete(inform.id)}>Delete</Button>
                        </td>
                      </tr>
                    ))}
                  
                </tbody>
              </Table>
            </div>
          )}
        </CardBody>
      </Card>

      <ToastContainer />
    </>
  );
};

export default SNMPInforms;
