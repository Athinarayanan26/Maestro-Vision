import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import Loader from "../../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import {
  Table,
  UncontrolledTooltip,
  Input,
  Button,
  Spinner,
  FormFeedback,
} from "reactstrap";
import {
  GET_SNMP_USM_USERS,
  CREATE_SNMP_USM_USERS,
  DELETE_ONE_SNMP_USM_USERS,
  DELETE_ALL_SNMP_USM_USERS,
} from "../../../../helpers/url_helper";
import { buttonStyles, iconStyles, snmpInformsStyles } from "../CommonStyle";
import { useDeviceManagement } from "../../Context/DeviceManagementContext";
import NoDataFound from "../NoData";

const SNMPUsers = forwardRef(({ showAddForm, setShowAddForm }, ref) => {
  const { isAdmin } = useDeviceManagement();
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    setIsAdding(showAddForm);
  }, [showAddForm]);

  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState(null);

  const [newUser, setNewUser] = useState({
    userName: "",
    userMode: "",
    authMode: "",
    password: "",
    privAuthMode: "",
    privPassword: "",
  });

  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    fetchUsers();
  }, [deviceId]);

  const validateForm = () => {
    const errors = {};
    if (!newUser.userName.trim()) {
      errors.userName = "User Name is required";
    }
    if (!newUser.userMode) {
      errors.userMode = "User Mode is required";
    }
    if (!newUser.authMode) {
      errors.authMode = "Auth Mode is required";
    }
    if (!newUser.password.trim()) {
      errors.password = "Password is required";
    }
    if (!newUser.privAuthMode) {
      errors.privAuthMode = "Priv Auth Mode is required";
    }
    if (!newUser.privPassword.trim()) {
      errors.privPassword = "Priv Password is required";
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.post(GET_SNMP_USM_USERS, { deviceId });
      const formattedUsers = Object.entries(response?.user || {}).map(
        ([id, data]) => ({
          id,
          userName: data["User Name"],
          userMode: data["User Mode"],
          authMode: data["Auth Mode"],
          password: data["Password"],
          privAuthMode: data["Priv Auth Mode"],
          privPassword: data["Priv Password"],
        })
      );
      setUsers(formattedUsers);
    } catch (error) {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async () => {
    if (!validateForm()) {
      return;
    }

    setSaving(true);
    try {
      const userDetails = {
        "User Name": newUser.userName,
        "User Mode": newUser.userMode,
        "Auth Mode": newUser.authMode,
        Password: newUser.password,
        "Priv Auth Mode": newUser.privAuthMode,
        "Priv Password": newUser.privPassword,
      };

      const payload = {
        deviceId,
        isUpdate: false,
        user: {
          [newUser.userName]: userDetails,
        },
      };

      const response = await axios.post(CREATE_SNMP_USM_USERS, payload);
      if (response?.statusCode === 200) {
        toast.success("User added successfully");
        setIsAdding(false);
        setShowAddForm(false);
        fetchUsers();
      } else {
        toast.error(response?.message || "Failed to add user");
      }
    } catch (error) {
      toast.error("Failed to add user");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    setDeletingUserId(userId);
    try {
      const response = await axios.delete(DELETE_ONE_SNMP_USM_USERS, {
        data: {
          deviceId,
          id: userId,
        },
      });
      if (response?.statusCode === 200) {
        toast.success("User deleted successfully");
        fetchUsers();
      } else {
        toast.error(response?.message || "Failed to delete user");
      }
    } catch (error) {
      toast.error("Failed to delete user");
    } finally {
      setDeletingUserId(null);
    }
  };

  const handleDeleteAll = async () => {
    setDeleting(true);
    try {
      const response = await axios.delete(DELETE_ALL_SNMP_USM_USERS, {
        data: { deviceId },
      });
      if (response?.statusCode === 200) {
        toast.success("All users deleted successfully");
        fetchUsers();
      } else {
        toast.error(response?.message || "Failed to delete users");
      }
    } catch (error) {
      toast.error("Failed to delete users");
    } finally {
      setDeleting(false);
    }
  };

  const isUserFormValid = () => {
    return Object.values(newUser).every((value) => value.trim() !== "");
  };

  const handleAddCancel = () => {
    setIsAdding(false);
    setNewUser({
      userName: "",
      userMode: "",
      authMode: "",
      password: "",
      privAuthMode: "",
      privPassword: "",
    });
    setValidationErrors({});
  };

  useImperativeHandle(ref, () => ({
    handleAddClick: () => setIsAdding(true),
    handleAddCancel,
    handleAddUser,
    handleDeleteAll,
    fetchUsers,
  }));

  return (
    <div className="table-responsive">
      <Table className="align-middle mb-0" bordered>
        <thead>
          <tr>
            <th>
              User Name <span className="text-danger">*</span>
            </th>
            <th>
              User Mode <span className="text-danger">*</span>
            </th>
            <th>
              Auth Mode <span className="text-danger">*</span>
            </th>
            <th>
              Password <span className="text-danger">*</span>
            </th>
            <th>
              Priv Auth Mode <span className="text-danger">*</span>
            </th>
            <th>
              Priv Password <span className="text-danger">*</span>
            </th>
            {isAdmin && (
              <th
                style={{
                  position: "sticky",
                  right: 0,
                  background: "white",
                  display: "flex",
                  gap: "4px",
                }}
              >
                <div>
                  <Button
                    style={{
                      ...buttonStyles.iconButton,
                      ...snmpInformsStyles.deleteButton,
                    }}
                    id="deleteAllBtn"
                    disabled={deleting || users.length === 0}
                    onClick={handleDeleteAll}
                  >
                    {deleting ? (
                      <Spinner size="sm" style={iconStyles.spinner} />
                    ) : (
                      <i
                        className="ri-delete-bin-line"
                        style={iconStyles.base}
                      />
                    )}
                  </Button>
                  <UncontrolledTooltip target="deleteAllBtn">
                    Delete All
                  </UncontrolledTooltip>
                </div>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {isAdding && (
            <tr>
              <td>
                <Input
                  placeholder="User Name"
                  value={newUser.userName}
                  onChange={(e) =>
                    setNewUser({ ...newUser, userName: e.target.value })
                  }
                  invalid={!!validationErrors.userName}
                />
                <FormFeedback>{validationErrors.userName}</FormFeedback>
              </td>
              <td>
                <Input
                  type="select"
                  value={newUser.userMode}
                  onChange={(e) =>
                    setNewUser({ ...newUser, userMode: e.target.value })
                  }
                  invalid={!!validationErrors.userMode}
                >
                  <option value="">Select Mode</option>
                  <option value="rwuser">RW User</option>
                  <option value="rouser">RO User</option>
                </Input>
                <FormFeedback>{validationErrors.userMode}</FormFeedback>
              </td>
              <td>
                <Input
                  type="select"
                  value={newUser.authMode}
                  onChange={(e) =>
                    setNewUser({ ...newUser, authMode: e.target.value })
                  }
                  invalid={!!validationErrors.authMode}
                >
                  <option value="">Select Auth Mode</option>
                  <option value="MD5">MD5</option>
                  <option value="SHA">SHA</option>
                </Input>
                <FormFeedback>{validationErrors.authMode}</FormFeedback>
              </td>
              <td>
                <Input
                  type="password"
                  placeholder="Password"
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser({ ...newUser, password: e.target.value })
                  }
                  autoComplete="new-password"
                  readOnly
                  onFocus={(e) => {
                    e.target.removeAttribute("readonly");
                    e.target.blur();
                    e.target.focus();
                  }}
                  invalid={!!validationErrors.password}
                />
                <FormFeedback>{validationErrors.password}</FormFeedback>
              </td>
              <td>
                <Input
                  type="select"
                  value={newUser.privAuthMode}
                  onChange={(e) =>
                    setNewUser({ ...newUser, privAuthMode: e.target.value })
                  }
                  invalid={!!validationErrors.privAuthMode}
                >
                  <option value="">Select Priv Auth Mode</option>
                  <option value="DES">DES</option>
                  <option value="AES">AES</option>
                </Input>
                <FormFeedback>{validationErrors.privAuthMode}</FormFeedback>
              </td>
              <td>
                <Input
                  type="password"
                  placeholder="Priv Password"
                  value={newUser.privPassword}
                  onChange={(e) =>
                    setNewUser({ ...newUser, privPassword: e.target.value })
                  }
                  autoComplete="new-password"
                  readOnly
                  onFocus={(e) => {
                    e.target.removeAttribute("readonly");
                    e.target.blur();
                    e.target.focus();
                  }}
                  invalid={!!validationErrors.privPassword}
                />
                <FormFeedback>{validationErrors.privPassword}</FormFeedback>
              </td>
              {isAdmin && (
                <td>
                  <div>
                    <Button
                      style={{
                        ...buttonStyles.iconButton,
                        ...buttonStyles.saveButton,
                      }}
                      onClick={handleAddUser}
                      disabled={saving || !isUserFormValid()}
                      id="saveUserBtn"
                    >
                      {saving ? (
                        <Spinner size="sm" style={iconStyles.spinner} />
                      ) : (
                        <i className="ri-save-line" style={iconStyles.base} />
                      )}
                    </Button>
                    <UncontrolledTooltip placement="top" target="saveUserBtn">
                      Save User
                    </UncontrolledTooltip>
                  </div>
                </td>
              )}
            </tr>
          )}
          {loading ? (
            <tr>
              <td colSpan="7" className="text-center">
                <Loader />
              </td>
            </tr>
          ) : users.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center">
                <NoDataFound />
              </td>
            </tr>
          ) : (
            users.map((user, index) => (
              <tr key={index}>
                <td>{user.userName}</td>
                <td>{user.userMode}</td>
                <td>{user.authMode}</td>
                <td>{"*".repeat(user.password.length)}</td>
                <td>{user.privAuthMode}</td>
                <td>{"*".repeat(user.privPassword.length)}</td>
                {isAdmin && (
                  <td>
                    <div>
                      <Button
                        style={{
                          ...buttonStyles.iconButton,
                          ...snmpInformsStyles.deleteButton,
                        }}
                        onClick={() => handleDeleteUser(user.id)}
                        disabled={deleting || deletingUserId === user.id}
                        id={`deleteBtn-${index}`}
                      >
                        {deletingUserId === user.id ? (
                          <Spinner size="sm" style={iconStyles.spinner} />
                        ) : (
                          <i
                            className="ri-delete-bin-line"
                            style={iconStyles.base}
                          />
                        )}
                      </Button>
                      <UncontrolledTooltip
                        placement="top"
                        target={`deleteBtn-${index}`}
                      >
                        Delete User
                      </UncontrolledTooltip>
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
});

SNMPUsers.displayName = "SNMPUsers";
export default SNMPUsers;
