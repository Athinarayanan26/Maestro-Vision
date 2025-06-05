import React, { useState, useEffect } from "react";
import {
  Badge,
  Card,
  CardBody,
  Col,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Row,
  UncontrolledTooltip,
} from "reactstrap";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { isEmpty } from "lodash";
// Formik validation
import { useFormik } from "formik";

import {
  addUserData,
  getUserData,
  updateUserDataById,
  deleteUserData,
  getUserDataById,
} from "../../store/user/action";
import { HEADER_CONFIG } from "../../common/locale";
import { AiTwotoneStar } from "react-icons/ai";

const UserManagement = (props) => {
  document.title = "MV-NMS | User Management";
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [usersDataListSearch, setUsersDataListSearch] = useState([]);
  const [userDataList, setUserDataList] = useState([]);
  const [modal_list, setmodal_list] = useState(false);
  const [modal_edit, setmodal_edit] = useState(false);
  const [modal_delete, setmodal_delete] = useState(false);
  const [modal_update, setmodal_update] = useState(false);
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "ascending",
  });

  const user = useSelector((state) => state.Profile.user);
  const usersDataList = useSelector((state) => state.Users.usersDataList);
  const editUserData = useSelector((state) => state.Users.editUserData);

  useEffect(() => {
    if (sessionStorage.getItem("authUser")) {
      const obj = JSON.parse(sessionStorage.getItem("authUser"));

      if (!isEmpty(user)) {
        obj.data.username = user.username;
        sessionStorage.removeItem("authUser");
        sessionStorage.setItem("authUser", JSON.stringify(obj));
      }
    }
  }, [user]);

  const tog_list = () => {
    setmodal_list(!modal_list);
  };
  const tog_edit = () => {
    editUserData.userId = "";
    editUserData.userName = "";
    editUserData.email = "";
    editUserData.phoneNumber = "";
    setmodal_edit(!modal_edit);
  };
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const tog_delete = () => {
    setmodal_delete(!modal_delete);
  };

  const userEdit = async (userId) => {
    await dispatch(getUserDataById(parseInt(userId)));
    dispatch(getUserData());
    setmodal_edit(!modal_edit);
  };

  const deleteUser = async (userId) => {
    await dispatch(deleteUserData(parseInt(userId)));
    dispatch(getUserData());
    setTimeout(() => {
      dispatch(getUserData());
    }, 3000);
  };
  const userAddData = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      username: "",
      email: "",
      role: [],
      password: "",
      phoneNumber: "",
    },
    onSubmit: async (values) => {
      values.role = values.role.split();
      await dispatch(addUserData(values));
      await dispatch(getUserData());
      setTimeout(() => {
        dispatch(getUserData());
      }, 3000);
      setmodal_list(false);
    },
  });

  useEffect(() => {
    setUsersDataListSearch(usersDataList);
    setUserDataList(usersDataList);
  }, [usersDataList]);

  useEffect(() => {
    dispatch(updateUserDataById());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getUserData());
  }, [dispatch]);

  const [admins, users] = [
    usersDataList?.filter((user) => user.roles === "ROLE_ADMIN"),
    usersDataList?.filter((user) => user.roles === "ROLE_USER"),
  ];

  const userUpdateData = useFormik({
    enableReinitialize: true,
    initialValues: {
      username: editUserData !== undefined ? editUserData.username : "",
      userId: editUserData !== undefined ? editUserData.userId : null,
      email: editUserData !== undefined ? editUserData.email : "",
      phoneNumber: editUserData !== undefined ? editUserData.phoneNumber : "",
      newPassword: null,
      roles: editUserData !== undefined ? editUserData.roles : "",
    },
    onSubmit: async (values) => {
      setmodal_edit(!modal_edit);

      const editedFields = Object.keys(values).filter(
        (key) => values[key] !== editUserData[key]
      );
      const editedValues = editedFields.reduce(
        (obj, key) => ({ ...obj, [key]: values[key] }),
        {}
      );

      if (values.newPassword !== "") {
        editedValues.newPassword = values.newPassword;
      }

      editedValues.userId = values.userId;

      await dispatch(updateUserDataById(editedValues));
      dispatch(getUserData());
      setTimeout(() => {
        dispatch(getUserData());
      }, 3000);
    },
  });

  const handleRefresh = () => {
    dispatch(getUserData());
  };

  const searchByUsername = (val) => {
    if (!val) {
      setUserDataList(usersDataList);
    } else {
      setUserDataList(
        usersDataListSearch?.filter((user) => user?.username.includes(val))
      );
    }
  };

  const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
  const sessionUsername = sessionstoragedata?.username;

  const currentUser = usersDataList.find(
    (user) => user.username === sessionUsername
  );

  const isAdmin = currentUser && currentUser?.roles.includes("ROLE_ADMIN");
  const Role = userUpdateData?.values?.roles?.replace("ROLE_", "");

  const sortData = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });

    const sortedData = [...userDataList].sort((a, b) => {
      if (a[key] < b[key]) return direction === "ascending" ? -1 : 1;
      if (a[key] > b[key]) return direction === "ascending" ? 1 : -1;
      return 0;
    });
    setUserDataList(sortedData);
  };

  return (
    <React.Fragment>
      <Row className="mb-3 pb-1">
        <Col xs={12}>
          <div className="d-flex align-items-lg-center flex-lg-row flex-column">
            <div className="flex-grow-1">
              <h4 className="fs-18 mb-1">
                Total Users ({usersDataList?.length}){" "}
                <Badge color="warning" id="reachabledevice">
                  <span>Admin</span> {" : "} {admins?.length}
                </Badge>
                <UncontrolledTooltip
                  placement="bottom"
                  target="reachabledevice"
                >
                  Admin
                </UncontrolledTooltip>
                &nbsp;
                <Badge color="primary" id="unreachabledevices">
                  <span>User</span> {" : "} {users?.length}
                </Badge>
                <UncontrolledTooltip
                  placement="bottom"
                  target="unreachabledevices"
                >
                  User
                </UncontrolledTooltip>
              </h4>
            </div>
            <div className="mt-3 mt-lg-0">
              <form action="#">
                <Row className="g-3 mb-0 align-items-center">
                  <div className="col-auto"></div>

                  <div className="col-auto">
                    <Col className="col-sm">
                      <div className="d-flex justify-content-sm-end">
                        <div className="search-box ms-2">
                          <input
                            type="text"
                            className="form-control search"
                            placeholder="Search..."
                            id="searchdevicelist"
                            onChange={(e) => searchByUsername(e.target.value)}
                          />
                          <i className="ri-search-line search-icon"></i>
                        </div>
                      </div>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="searchdevicelist"
                      >
                        Search User
                      </UncontrolledTooltip>
                    </Col>
                  </div>
                  <>
                    {isAdmin && (
                      <div className="col-auto">
                        <button
                          type="button"
                          className="btn btn-success d-flex align-items-center gap-1"
                          onClick={() => tog_list()}
                          id="addnewdevices"
                        >
                          <i className="ri-user-add-fill"></i> Add
                        </button>

                        <UncontrolledTooltip
                          placement="bottom"
                          target="addnewdevices"
                        >
                          Add New User
                        </UncontrolledTooltip>
                      </div>
                    )}
                  </>

                  <div className="col-auto">
                    <button
                      type="button"
                      className="btn btn-primary btn-icon waves-effect waves-light layout-rightside-btn"
                      onClick={handleRefresh}
                      id="tooltipBottom"
                    >
                      <i className="ri-refresh-line"></i>
                    </button>
                    <UncontrolledTooltip
                      placement="bottom"
                      target="tooltipBottom"
                    >
                      Refresh
                    </UncontrolledTooltip>
                  </div>
                </Row>
              </form>
            </div>
          </div>
        </Col>
      </Row>
      <Row>
        <Col lg={12}>
          <Card>
            <CardBody>
              <div id="customerList">
                <Row className="g-4 mb-3"></Row>
                <div className="table-responsive table-card mt-3 mb-1">
                  <table
                    className="table align-middle table-nowrap"
                    id="customerTable"
                  >
                    <thead className="table-light">
                      <tr>
                        {HEADER_CONFIG.map((column) => (
                          <th
                            className="sort text-center"
                            style={{ cursor: "pointer" }}
                            onClick={() => sortData(column.key)}
                            key={column.key}
                          >
                            {column.label}
                          </th>
                        ))}
                        <th scope="col" className="text-center"></th>
                      </tr>
                    </thead>
                    <tbody className="list form-check-all">
                      {(userDataList || []).map((user) => {
                        return (
                          <tr key={user.userId}>
                            <td
                              className="text-center"
                              style={{ fontSize: "15px" }}
                            >
                              {user?.username}
                            </td>
                            <td
                              className="text-center"
                              style={{ fontSize: "15px" }}
                            >
                              {user?.email}
                            </td>
                            <td
                              className="text-center"
                              style={{ fontSize: "15px" }}
                            >
                              {user?.phoneNumber}
                            </td>
                            <td className="text-center">
                              <span
                                className={`badge ${
                                  user?.roles === "ROLE_USER"
                                    ? "badge-soft-danger"
                                    : "badge-soft-success"
                                } text-uppercase`}
                                style={{ fontSize: "12px" }}
                              >
                                {user?.roles.substring(5)}
                              </span>
                            </td>
                            <td className="text-center">
                              <div className="d-flex gap-2 justify-content-center">
                                {isAdmin && (
                                  <div className="edit">
                                    <button
                                      onClick={() => userEdit(user?.userId)}
                                      className="btn btn-sm btn-success edit-item-btn"
                                      data-bs-toggle="modal"
                                      data-bs-target="#showModal"
                                      disabled={
                                        user.username === currentUser.username
                                      }
                                    >
                                      Edit
                                    </button>
                                  </div>
                                )}
                                {isAdmin && (
                                  <div className="remove">
                                    <button
                                      onClick={() => deleteUser(user.userId)}
                                      className="btn btn-sm btn-danger remove-item-btn"
                                      data-bs-toggle="modal"
                                      data-bs-target="#deleteRecordModal"
                                      disabled={
                                        user.username === currentUser.username
                                      }
                                    >
                                      Remove
                                    </button>
                                  </div>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div className="noresult" style={{ display: "none" }}></div>
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>

      {/* Add Modal */}
      <Modal
        isOpen={modal_list}
        toggle={() => {
          tog_list();
        }}
        centered
      >
        <ModalHeader
          className="bg-light p-3"
          toggle={() => {
            tog_list();
          }}
        >
          {" "}
          Add User{" "}
        </ModalHeader>
        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            userAddData.handleSubmit();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div className="mb-3" id="modal-id" style={{ display: "none" }}>
              <label htmlFor="id-field" className="form-label">
                ID
              </label>
              <input
                type="text"
                id="id-field"
                className="form-control"
                placeholder="ID"
                readOnly
              />
            </div>

            <div className="mb-3">
              <label htmlFor="username" className="form-label">
                User Name{" "}
                <span
                  className="text-danger ps-1"
                  style={{ fontSize: "0.5rem" }}
                >
                  <AiTwotoneStar />
                </span>
              </label>
              <input
                type="text"
                id="username"
                className="form-control"
                onChange={userAddData.handleChange}
                onBlur={userAddData.handleBlur}
                placeholder="Enter Name"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
                <span
                  className="text-danger ps-1"
                  style={{ fontSize: "0.5rem" }}
                >
                  <AiTwotoneStar />
                </span>
              </label>
              <input
                type="email"
                id="email"
                className="form-control"
                onChange={userAddData.handleChange}
                onBlur={userAddData.handleBlur}
                placeholder="Enter Email"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password{" "}
                <span
                  className="text-danger ps-1"
                  style={{ fontSize: "0.5rem" }}
                >
                  <AiTwotoneStar />
                </span>
              </label>
              <input
                type="text"
                id="password"
                className="form-control"
                onChange={userAddData.handleChange}
                onBlur={userAddData.handleBlur}
                placeholder="Enter Password."
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="phoneNumber" className="form-label">
                Phone
              </label>
              <input
                type="tel"
                id="phoneNumber"
                className="form-control"
                onChange={userAddData.handleChange}
                onBlur={userAddData.handleBlur}
                placeholder="Enter Phone no.with country code +91 8888888888"
                pattern="[+]{1}[0-9]{1,3} [0-9]{7,15}"
              />
            </div>
            <div>
              <label htmlFor="role" className="form-label">
                Role{" "}
                <span
                  className="text-danger ps-1"
                  style={{ fontSize: "0.5rem" }}
                >
                  <AiTwotoneStar />
                </span>
              </label>
              <select
                className="form-select"
                data-trigger
                name="role"
                onChange={userAddData.handleChange}
                onBlur={userAddData.handleBlur}
                id="role"
                required
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_list(false)}
              >
                Close
              </button>
              <button type="submit" className="btn btn-success" id="add-btn">
                Add New User
              </button>
              {/*<button type="button" className="btn btn-success" id="edit-btn">Update</button>*/}
            </div>
          </ModalFooter>
        </form>
      </Modal>
      {/* Edit Modal */}
      <Modal
        isOpen={modal_edit}
        toggle={() => {
          tog_edit();
        }}
        centered
      >
        <ModalHeader className="bg-light p-3" toggle={tog_edit}>
          Edit User <br /> Username: {editUserData?.username}
        </ModalHeader>
        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            userUpdateData.handleSubmit();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email{" "}
                <span
                  className="text-danger ps-1"
                  style={{ fontSize: "0.5rem" }}
                >
                  <AiTwotoneStar />
                </span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                defaultValue={editUserData?.email}
                onChange={userUpdateData.handleChange}
                className="form-control"
                onBlur={userUpdateData.handleBlur}
                placeholder="Enter Email"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="phoneNumber" className="form-label">
                Phone
              </label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                defaultValue={editUserData.phoneNumber}
                onChange={userUpdateData.handleChange}
                className="form-control"
                onBlur={userUpdateData.handleBlur}
                placeholder="Enter Phone no. with country code +91 8888888888"
                pattern="[+]{1}[0-9]{1,3} [0-9]{7,15}"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="newPassword" className="form-label">
                New Password{" "}
                <span
                  className="text-danger ps-1"
                  style={{ fontSize: "0.5rem" }}
                >
                  <AiTwotoneStar />
                </span>
              </label>
              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  id="newPassword"
                  className="form-control"
                  onChange={userUpdateData.handleChange}
                  onBlur={userUpdateData.handleBlur}
                  placeholder="Enter Password."
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="role" className="form-label">
                Role{" "}
                <span
                  className="text-danger ps-1"
                  style={{ fontSize: "0.5rem" }}
                >
                  <AiTwotoneStar />
                </span>
              </label>
              <select
                className="form-control"
                data-trigger
                name="role"
                // value={userUpdateData.values.roles}
                onChange={userUpdateData.handleChange}
                onBlur={userUpdateData.handleBlur}
                id="role"
              >
                <option value="">{Role}</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_edit(false)}
              >
                Close
              </button>
              <button type="submit" className="btn btn-success" id="add-btn">
                Update
              </button>
            </div>
          </ModalFooter>
        </form>
      </Modal>

      <Modal
        isOpen={modal_delete}
        toggle={() => {
          tog_delete();
        }}
        className="modal fade zoomIn"
        id="deleteRecordModal"
        centered
      >
        <ModalHeader
          toggle={() => {
            tog_delete();
          }}
        ></ModalHeader>
        <ModalBody>
          <div className="d-flex gap-2 justify-content-center mt-4 mb-2">
            <button
              type="button"
              className="btn w-sm btn-light"
              onClick={() => setmodal_delete(false)}
            >
              Close
            </button>
            <button
              type="button"
              className="btn w-sm btn-danger "
              id="delete-record"
            >
              Yes, Delete It!
            </button>
          </div>
        </ModalBody>
      </Modal>
    </React.Fragment>
  );
};

export default UserManagement;
