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

const SNMPUsers = () => {
  document.title = "PM-NMS | SNMP Users";
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [editingRow, setEditingRow] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, [deviceId]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/getUsers", { deviceId });
      setUsers(response);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching users:", error);
      setLoading(false);
    }
  };

  const handleEdit = (index) => {
    setEditingRow(index);
  };

  const handleSave = async (index) => {
    try {
      await axios.put(`/api/updateUser/${users[index].id}`, users[index]);
      setEditingRow(null);
      toast.success("SNMP User Updated Successfully!");
    } catch (error) {
      console.error("Error updating SNMP user:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/deleteUser/${id}`);
      toast.success("SNMP User Deleted Successfully!");
      fetchUsers();
    } catch (error) {
      console.error('Error deleting SNMP user:', error);
      toast.error('Failed to delete SNMP user');
    }
  };

  const handleInputChange = (e, index, field) => {
    const updatedUsers = [...users];
    updatedUsers[index][field] = e.target.value;
    setUsers(updatedUsers);
  };

  const handleAddClick = () => {
    setIsAdding(true);
    setUsers([
      {
        deviceId: deviceId,
        user_name: "",
        user_mode: "",
        auth_mode: "",
        password: "",
        priv_auth_mode: "",
        priv_password: "",
      },
      // ...users,
    ]);
  };

  const handleAddSave = async () => {
    try {
      const newUser = users[0];
      await axios.post("/api/createUser", newUser);
      toast.success("SNMP User Added Successfully!");
      setIsAdding(false);
      fetchUsers();
    } catch (error) {
      console.error("Error submitting SNMP user:", error);
      toast.error("Failed to submit SNMP user");
    }
  };

  const handleAddCancel = () => {
    setIsAdding(false);
    setUsers(users.slice(1));
  };

  return (
    <>
      <Card>
        <CardHeader>
          <h4 className="card-title mb-0">SNMP Users</h4>
          <div className="col-auto" style={{ right: "10px", position: "absolute" }}>
            <button
              type="button"
              className="btn btn-success d-flex align-items-center gap-1"
              onClick={handleAddClick}
              id="addnewuser"
            >
              Add
            </button>
            <UncontrolledTooltip placement="bottom" target="addnewuser">
              Add New SNMP User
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
                      <div className="form-floating mb-3">
                        <Input
                          type="text"
                          className="form-control"
                          id="floatingUserName"
                          placeholder="User Name"
                          value={users[0].user_name}
                          onChange={(e) => handleInputChange(e, 0, 'user_name')}
                        />
                        <label htmlFor="floatingUserName">User Name</label>
                      </div>
                    </td>
                    <td>
                      <div className="form-floating mb-3">
                        <Input
                          type="select"
                          className="form-select"
                          id="floatingUserMode"
                          value={users[0].user_mode}
                          onChange={(e) => handleInputChange(e, 0, 'user_mode')}
                        >
                          <option value="">Select User Mode</option>
                          <option value="rwuser">rwuser</option>
                          <option value="rouser">rouser</option>
                        </Input>
                        <label htmlFor="floatingUserMode">User Mode</label>
                      </div>
                    </td>
                    <td>
                      <div className="form-floating mb-3">
                        <Input
                          type="select"
                          className="form-select"
                          id="floatingAuthMode"
                          value={users[0].auth_mode}
                          onChange={(e) => handleInputChange(e, 0, 'auth_mode')}
                        >
                          <option value="">Select Auth Mode</option>
                          <option value="MD5">MD5</option>
                          <option value="SHA">SHA</option>
                        </Input>
                        <label htmlFor="floatingAuthMode">Auth Mode</label>
                      </div>
                    </td>
                    <td>
                      <div className="form-floating mb-3">
                        <Input
                          type="password"
                          className="form-control"
                          id="floatingPassword"
                          placeholder="Password"
                          value={users[0].password}
                          onChange={(e) => handleInputChange(e, 0, 'password')}
                        />
                        <label htmlFor="floatingPassword">Password</label>
                      </div>
                    </td>
                    <td>
                      <div className="form-floating mb-3">
                        <Input
                          type="select"
                          className="form-select"
                          id="floatingPrivAuthMode"
                          value={users[0].priv_auth_mode}
                          onChange={(e) => handleInputChange(e, 0, 'priv_auth_mode')}
                        >
                          <option value="">Select Priv Auth Mode</option>
                          <option value="DES">DES</option>
                          <option value="AES">AES</option>
                        </Input>
                        <label htmlFor="floatingPrivAuthMode">Priv Auth Mode</label>
                      </div>
                    </td>
                    <td>
                      <div className="form-floating mb-3">
                        <Input
                          type="password"
                          className="form-control"
                          id="floatingPrivPassword"
                          placeholder="Priv Password"
                          value={users[0].priv_password}
                          onChange={(e) => handleInputChange(e, 0, 'priv_password')}
                        />
                        <label htmlFor="floatingPrivPassword">Priv Password</label>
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
          <div className="table-responsive">
            <Table className="table-striped table-nowrap align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">User Name</th>
                  <th scope="col">User Mode</th>
                  <th scope="col">Auth Mode</th>
                  <th scope="col">Password</th>
                  <th scope="col">Priv Auth Mode</th>
                  <th scope="col">Priv Password</th>
                  <th scope="col" style={{ position: 'sticky', right: 0, background: 'white' }}>Action</th>
                </tr>
              </thead>
              <tbody>

                {loading ? (
                  <tr>
                    <td colSpan="7">
                      <Loader />
                    </td>
                  </tr>
                ) : (
                  users.slice(isAdding ? 1 : 0).map((user, index) => (
                    <tr key={index}>
                      <td>
                        {editingRow === index ? (
                          <Input
                            type="text"
                            value={user.user_name}
                            onChange={(e) => handleInputChange(e, index, 'user_name')}
                          />
                        ) : (
                          user.user_name
                        )}
                      </td>
                      <td>
                        {editingRow === index ? (
                          <Input
                            type="select"
                            value={user.user_mode}
                            onChange={(e) => handleInputChange(e, index, 'user_mode')}
                          >
                            <option value="rwuser">rwuser</option>
                            <option value="rouser">rouser</option>
                          </Input>
                        ) : (
                          user.user_mode
                        )}
                      </td>
                      <td>
                        {editingRow === index ? (
                          <Input
                            type="select"
                            value={user.auth_mode}
                            onChange={(e) => handleInputChange(e, index, 'auth_mode')}
                          >
                            <option value="MD5">MD5</option>
                            <option value="SHA">SHA</option>
                          </Input>
                        ) : (
                          user.auth_mode
                        )}
                      </td>
                      <td>
                        {editingRow === index ? (
                          <Input
                            type="password"
                            value={user.password}
                            onChange={(e) => handleInputChange(e, index, 'password')}
                          />
                        ) : (
                          user.password
                        )}
                      </td>
                      <td>
                        {editingRow === index ? (
                          <Input
                            type="select"
                            value={user.priv_auth_mode}
                            onChange={(e) => handleInputChange(e, index, 'priv_auth_mode')}
                          >
                            <option value="DES">DES</option>
                            <option value="AES">AES</option>
                          </Input>
                        ) : (
                          user.priv_auth_mode
                        )}
                      </td>
                      <td>
                        {editingRow === index ? (
                          <Input
                            type="password"
                            value={user.priv_password}
                            onChange={(e) => handleInputChange(e, index, 'priv_password')}
                          />
                        ) : (
                          user.priv_password
                        )}
                      </td>
                      <td style={{ position: 'sticky', right: 0, background: 'white' }}>
                        {editingRow === index ? (
                          <Button color="success" size="sm" onClick={() => handleSave(index)}>Save</Button>
                        ) : (
                          <Button color="primary" size="sm" onClick={() => handleEdit(index)}>Edit</Button>
                        )}
                        <Button color="danger" size="sm" className="ms-1" onClick={() => handleDelete(user.id)}>Delete</Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>

      <ToastContainer />
    </>
  );
};

export default SNMPUsers;
