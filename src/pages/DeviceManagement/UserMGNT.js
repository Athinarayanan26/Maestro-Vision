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
  Spinner,
} from "reactstrap";
import { Link } from "react-router-dom";
import Loadersm from "../../Components/Common/Loadersm"
import { useParams } from "react-router-dom";
import List from "list.js";
import { ToastContainer, toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import { DOMAIN, PROTOCOL, PORT_8081 } from "../../helpers/url_helper";
//redux
import { useSelector, useDispatch } from "react-redux";
import { isEmpty } from "lodash";
// Formik validation
import * as Yup from "yup";
import { useFormik } from "formik";

import {
  getUserData,
  updateUserDataById,
  getUserDataById,
  cliadduser,
  clideleteuser,
  cligetuser,
} from "../../store/user/action";
import {cliupdateuser} from "../../store/user/action"
import { DeveloperBoard } from "@mui/icons-material";

const UserMGNT = (props) => {
  document.title = "PM-NMS | User Management";
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const deviceIpAddress = useParams().id;
  const { user } = useSelector((state) => ({
    user: state.Profile.user,
  }));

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
  const [usersDataListSearch, setUsersDataListSearch] = useState([]);
  const [userDataList, setUserDataList] = useState([]);
  const [modal_list, setmodal_list] = useState(false);
  const tog_list = () => {
    setmodal_list(!modal_list);
  };
  const [modal_edit, setmodal_edit] = useState(false);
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

  const [modal_update, setmodal_update] = useState(false);
  useEffect(() => {}, [dispatch]);

  const userEdit = async (userId) => {
    await dispatch(getUserDataById(parseInt(userId)));
    setmodal_edit(!modal_edit);
  };

  const [deleteModal, setDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const toggleDeleteModal = () => {
    setDeleteModal(!deleteModal);
  };

  const confirmDelete = () => {
    if (userToDelete) {
      dispatch(
        clideleteuser({
          deviceId: deviceIpAddress,
          username: userToDelete,
        })
      );
      setTimeout(() => {
        dispatch(getUserData());
      }, 1000);
      toggleDeleteModal();
    }
  };

  const deleteUser = (username) => {
    setUserToDelete(username);
    toggleDeleteModal();
  };

  const validationSchema = Yup.object({
    username: Yup.string().required("Username is required"),
    //email: Yup.string().email("Invalid email format").required("Email is required"),
    password: Yup.string().required("Password is required"),
    //phoneNumber: Yup.string().required("Phone number is required"),
    role: Yup.string().required("Role is required"),
  });

  const userAddData = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,
      username: "",
      email: "",
      role: "",
      password: "",
      phoneNumber: "",
    },
    onSubmit: async (values) => {
      //values.role = values.role.split();
      dispatch(cliadduser(values));
      // dispatch(getUserData());
      // toast.success("User Created Successfully!");
      // setTimeout(() => {
      //   dispatch(getUserData());
      // }, 1000);
      setmodal_list(false);
    },
  });

  const {
    usersDataList,
    editUserData,
    usersDataListLoading,
    cliuserLoading,
    getcliuserdata,
  } = useSelector((state) => ({
    usersDataList: state.Users.usersDataList,
    editUserData: state.Users.editUserData,
    usersDataListLoading: state.Users.usersDataListLoading,
    cliuserLoading: state.Users.cliuserLoading,
    getcliuserdata: state.Users.cligetuserData,
  }));


  useEffect(() => {
    if(!cliuserLoading){
      // dispatch(getUserData());
      dispatch(cligetuser({
        "deviceId": deviceIpAddress
    }));
    
    }
  }, [!cliuserLoading]);
  useEffect(() => {
    setUsersDataListSearch(usersDataList);
    setUserDataList(usersDataList);
  }, [usersDataList]);

  const [admins, users] = [
    usersDataList?.filter((user) => user.roles === "ROLE_ADMIN"),
    usersDataList?.filter((user) => user.roles === "ROLE_USER"),
  ];
  var selectedOp = "";
  if (editUserData != undefined && Object.values(editUserData).length > 0) {
    selectedOp = editUserData.roles;
  }
 
  const userUpdateData = useFormik({
    enableReinitialize: true,
    initialValues: {
      deviceId: deviceIpAddress,
      username: editUserData !== undefined ? editUserData.username : "",
      email: editUserData !== undefined ? editUserData.email : "",
      phoneNumber: editUserData !== undefined ? editUserData.phoneNumber : "",
      newPassword: null,
      role: editUserData !== undefined ? editUserData.roles : "",
      isUpdate: true,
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

      dispatch(cliupdateuser(values));
      if(!cliupdateuser){
        dispatch(getUserData())
      }
    },
  });

  const userOnEdit = (userid) => {
    setmodal_update(!modal_update);
    dispatch(getUserDataById(userid));
    setTimeout(() => {
      dispatch(getUserData());
    }, 3000);
  };

  const userEditData = useFormik({
    enableReinitialize: false,
    initialValues: {
      deviceIp: deviceIpAddress,
      username: "",
      email: "",
      phoneNumber: "",
      newPassword: "",
      role: "",
      isUpdate: true,
    },
    onSubmit: (values) => {
      setmodal_update(!modal_update);
      dispatch(getUserDataById(values));
    },
  });

  const [updateFields, setUpdateFields] = useState({
    userId: editUserData !== undefined ? editUserData.userId : null,
    username: editUserData !== undefined ? editUserData.username : "",
    email: editUserData !== undefined ? editUserData.email : "",
    phoneNumber: editUserData !== undefined ? editUserData.phoneNumber : "",
    role: editUserData !== undefined ? editUserData.roles : "",
  });

  useEffect(() => {
    dispatch(getUserData());
    dispatch(cligetuser({"deviceId":deviceIpAddress}))
  }, [dispatch]);
  
  useEffect(() => {
    dispatch(cligetuser({"deviceId":deviceIpAddress}))
  }, []);

  useEffect(() => {

    const existOptionsList = {
      valueNames: ["contact-name", "contact-message"],
    };

    new List("contact-existing-list", existOptionsList);

    new List("fuzzysearch-list", {
      valueNames: ["name"],
    });

    new List("pagination-list", {
      valueNames: ["pagi-list"],
      page: 3,
      pagination: true,
    });
  });

  const headerConfig = [
    { label: "Name", key: "username" },
    { label: "Email", key: "email" },
    { label: "Phone", key: "phoneNumber" },
    { label: "Role", key: "roles" },
    { label: "Action", key: "action" },
  ];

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




  const token = JSON.parse(sessionStorage.getItem("authUser"))
  ? JSON.parse(sessionStorage.getItem("authUser")).token
  : null;

  const isAdmin = currentUser && currentUser?.roles.includes("ROLE_ADMIN");

  const adminUsers = getcliuserdata.filter(user => user.roles === "ROLE_ADMIN");
  const roleUsers = getcliuserdata.filter(user => user.roles === "ROLE_USER");
  const uniqueAdminUsers = adminUsers?.filter((user, index, self) =>
    index === self.findIndex((t) => t.username === user.username)
  );  
  const uniqueUsers = roleUsers?.filter((user, index, self) =>
    index === self.findIndex((t) => t.username === user.username)
  );

  // Get the number of unique admin users
  const adminUserCount = uniqueAdminUsers.length;
  const UserCount = uniqueUsers.length;

  const removedublicates = getcliuserdata.filter((value, index, self) =>
    index === self.findIndex((t) => (
        t.username === value.username
    ))
);


  return (
    <React.Fragment>
      <Row className="mb-3 pb-1">
        <Col xs={12}>
          <div className="d-flex align-items-lg-center flex-lg-row flex-column">
            <div className="flex-grow-1">
              <h4 className="fs-18 mb-1">
                Total Users ({removedublicates?.length}){" "}
                <Badge color="warning" id="reachabledevice">
                  <span>Admin</span> {" : "} {adminUserCount}
                </Badge>
                <UncontrolledTooltip
                  placement="bottom"
                  target="reachabledevice"
                >
                  Admin
                </UncontrolledTooltip>
                &nbsp;
                <Badge color="primary" id="unreachabledevices">
                  <span>User</span> {" : "} {UserCount}
                </Badge>
                <UncontrolledTooltip
                  placement="bottom"
                  target="unreachabledevices"
                >
                  User
                </UncontrolledTooltip>
              </h4>             
            </div>
            {cliuserLoading ? <Loadersm /> : ""}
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
                          <i class="ri-user-add-fill"></i> Add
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
                  <>
                    {/* {isAdmin && (
                      <div className="col-auto">
                        <button
                          type="button"
                          className="btn btn-danger btn-icon waves-effect waves-light layout-rightside-btn"
                          onClick={props.rightClickBtn}
                          id="deletedevices"
                        >
                          <i className="ri-delete-bin-line"></i>
                        </button>
                        <UncontrolledTooltip
                          placement="bottom"
                          target="deletedevices"
                        >
                          Delete All Users
                        </UncontrolledTooltip>
                      </div>
                    )} */}
                  </>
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
             
                    <table
                      className="table align-middle table-nowrap"
                      id="customerTable"
                    >
                      <thead className="table-light">
                        <tr>
                          <th scope="col" style={{ width: "50px" }}>
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="checkAll"
                                value="option"
                              />
                            </div>
                          </th>
                          {headerConfig.map((column) => (
                            <th
                              className="sort"
                              data-sort={column?.key}
                              key={column?.key}
                            >
                              {column?.label}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="list form-check-all">
                        {cliuserLoading ? <><Loadersm/></>:<>
                          {(removedublicates || []).map((user) => {
                          return (
                            <tr key={user.userId}>
                              <th scope="row">
                                <div className="form-check">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    name="chk_child"
                                    value="option1"
                                  />
                                </div>
                              </th>
                              <td className="id" style={{ display: "none" }}>
                                <Link
                                  to="#"
                                  className="fw-medium link-primary"
                                >
                                  {user?.userId}
                                </Link>
                              </td>
                              <td
                                className="name"
                                style={{ fontSize: "15px" }}
                              >
                                {user?.username}
                              </td>
                              <td
                                className="email"
                                style={{ fontSize: "15px" }}
                              >
                                {user?.email}
                              </td>
                              <td
                                className="phone"
                                style={{ fontSize: "15px" }}
                              >
                                {user?.phoneNumber}
                              </td>
                              <td className="role">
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
                              <td>
                                <div className="d-flex gap-2">
                                  {isAdmin && (
                                    <div className="edit">
                                      <button
                                        onClick={() => userEdit(user?.userId)}
                                        className="btn btn-sm btn-success edit-item-btn"
                                        data-bs-toggle="modal"
                                        data-bs-target="#showModal"
                                      >
                                        Edit
                                      </button>
                                    </div>
                                  )}
                                  {!isAdmin &&
                                    user.username === currentUser.username && (
                                      <div className="edit">
                                        <button
                                          onClick={() => userEdit(user?.userId)}
                                          className="btn btn-sm btn-success edit-item-btn"
                                          data-bs-toggle="modal"
                                          data-bs-target="#showModal"
                                        >
                                          Edit
                                        </button>
                                      </div>
                                    )}
                                  {isAdmin && !(user.username === "admin") && (
                                    <div className="remove">
                                      <button
                                        onClick={() => deleteUser(user.username)}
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
                        </>}
              
                      </tbody>
                    </table>
                  <div className="noresult" style={{ display: "none" }}></div>
                
            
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
          Add User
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
                Destination IP
              </label>
              <input
                type="text"
                id="deviceId"
                className="form-control"
                defaultValue={deviceIpAddress}
                onChange={userAddData.handleChange}
                onBlur={userAddData.handleBlur}
                placeholder="Enter Name"
                disabled
              />
            </div>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">
                User Name
              </label>
              <input
                type="text"
                id="username"
                className="form-control"
                onChange={userAddData.handleChange}
                onBlur={userAddData.handleBlur}
                placeholder="Enter Name"
                autoComplete="off"
              />
              {userAddData.touched.username && userAddData.errors.username ? (
                <div className="form-feedback text-danger">{userAddData.errors.username}</div>
              ) : null}
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="form-control"
                onChange={userAddData.handleChange}
                onBlur={userAddData.handleBlur}
                placeholder="Enter Email"
                autoComplete="off"
              />
              {userAddData.touched.email && userAddData.errors.email ? (
                <div className="form-feedback text-danger">{userAddData.errors.email}</div>
              ) : null}
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="form-control"
                onChange={userAddData.handleChange}
                onBlur={userAddData.handleBlur}
                placeholder="Enter Password."
                autoComplete="new-password"
              />
              {userAddData.touched.password && userAddData.errors.password ? (
                <div className="form-feedback text-danger">{userAddData.errors.password}</div>
              ) : null}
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
                autoComplete="off"
              />
              {userAddData.touched.phoneNumber && userAddData.errors.phoneNumber ? (
                <div className="form-feedback text-danger">{userAddData.errors.phoneNumber}</div>
              ) : null}
            </div>
            <div>
              <label htmlFor="role" className="form-label">
                Role
              </label>
              <select
                className="form-select"
                data-trigger
                name="role"
                onChange={userAddData.handleChange}
                onBlur={userAddData.handleBlur}
                id="role"
              >
                <option value="">Select Role</option>
                <option value="ROLE_ADMIN">Admin</option>
                <option value="ROLE_USER">User</option>
              </select>
              {userAddData.touched.role && userAddData.errors.role ? (
                <div className="form-feedback text-danger">{userAddData.errors.role}</div>
              ) : null}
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
              <button type="submit" className="btn btn-success" id="add-btn" disabled={cliuserLoading}>
                {cliuserLoading ? (
                  <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                ) : null}
                {cliuserLoading ? 'Adding...' : 'Add New User'}
              </button>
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
          Edit User <br /> Device ID: {deviceIpAddress}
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
                User name
              </label>
              <input
                type="text"
                id="username"
                name="username"
                defaultValue={editUserData?.username}
                onChange={userUpdateData.handleChange}
                className="form-control"
                onBlur={userUpdateData.handleBlur}
                placeholder="Enter Username"
                disabled={!isAdmin}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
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
                New Password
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
                Role
              </label>
              <select
                className="form-control"
                data-trigger
                name="role"
                // value={userUpdateData.values.roles}
                onChange={userUpdateData.handleChange}
                onBlur={userUpdateData.handleBlur}
                id="role"
                disabled={editUserData?.username === currentUser?.username}
              >
                <option
                  value="ROLE_ADMIN"
                  selected={selectedOp == "ROLE_ADMIN"}
                >
                  Admin
                </option>
                <option value="ROLE_USER" selected={selectedOp == "ROLE_USER"}>
                  User
                </option>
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

      {/* Delete Modal */}
      <Modal isOpen={deleteModal} toggle={toggleDeleteModal} centered={true}>
        <ModalHeader toggle={toggleDeleteModal}>
          Confirm User Deletion
        </ModalHeader>
        <ModalBody>
          Are you sure you want to delete this user?
        </ModalBody>
        <ModalFooter>
          <button className="btn btn-secondary" onClick={toggleDeleteModal}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={confirmDelete}>
            Delete
          </button>
        </ModalFooter>
      </Modal>
    </React.Fragment>
  );
};

export default UserMGNT;
