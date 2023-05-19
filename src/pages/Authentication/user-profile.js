import React, { useState, useEffect } from "react";
import { isEmpty } from "lodash";

import {
  Container,
  Row,
  Col,
  Card,
  Alert,
  CardBody,
  Button,
  Label,
  Input,
  FormFeedback,
  Form,
  CardHeader,
  ListGroup,
  ListGroupItem,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "reactstrap";


// Formik Validation
import * as Yup from "yup";
import { useFormik } from "formik";

//redux
import { useSelector, useDispatch } from "react-redux";

// import avatar from "../../assets/images/users/avatar-1.jpg";
// actions

import { editProfile, resetProfileFlag, changePassword, getUserDataById, getUserData } from "../../store/actions";

const UserProfile = () => {
  const dispatch = useDispatch();

  const [email, setemail] = useState("admin@gmail.com");

  const [userName, setUserName] = useState("Admin");

  const { user, success, error } = useSelector(state => ({
    user: state.Profile.user,
    success: state.Profile.success,
    error: state.Profile.error
  }));


  const [modal_edit, setmodal_edit] = useState(false);
  const tog_edit = () => {
    setmodal_edit(!modal_edit);
  }
  const userEdit = (userId) => {
    //console.log(parseInt(userId))
    dispatch(getUserDataById(parseInt(userId)));
    setmodal_edit(!modal_edit);
  };

  const [modal_list, setmodal_list] = useState(false);
  const tog_list = () => {
    setmodal_list(!modal_list);
  };
  const { usersDataList, editUserData, deleteUserDataList, updateUserDataList } = useSelector(state => ({
    usersDataList: state.Users.usersDataList,
    editUserData: state.Users.editUserData,
    deleteUserDataList: state.Users.deleteUserDataList,
    updateUserDataList: state.Users.updateUserDataList,
  }));
  useEffect(() => {
    if (sessionStorage.getItem("authUser")) {
      const obj = JSON.parse(sessionStorage.getItem("authUser"));

      if (!isEmpty(user)) {
        obj.data.username = user.username;
        sessionStorage.removeItem("authUser");
        sessionStorage.setItem("authUser", JSON.stringify(obj));
      }

      setUserName(obj.username);
      setemail(obj.email);


      setTimeout(() => {
        dispatch(resetProfileFlag());
      }, 3000);
    }
  }, [dispatch, user]);



  const userUpdateData = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: true,
    initialValues: {
      
    },
    onSubmit: (values) => {
      console.log(values)
      setmodal_edit(!modal_edit);
      dispatch(changePassword(values));
    }
  });




  const validation = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: true,

    initialValues: {
      username: userName ,
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Please Enter Your New Password"),
    }),
    onSubmit: (values) => {
      dispatch(editProfile(values));
    }
  });

  document.title = "Profile";
  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <Row>
            <Col lg="12">
              <Card>
                <CardBody>
                  <div className="d-flex">
                    <div className="mx-3">
                      {/* <img
                        src={avatar}
                        alt=""
                        className="avatar-md rounded-circle img-thumbnail"
                      /> */}
                    </div>
                    <div className="flex-grow-1 align-self-center">
                      <div className="text-muted">
                        <h5>{userName || "Admin"}</h5>
                        <p className="mb-1">Email Id : {email}</p>
                        
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </Col>
          </Row>

          <h4 className="card-title mb-4">Change Password</h4>

          <Card>
            <CardBody>
              <Form
                className="form-horizontal"
                onSubmit={(e) => {
                  e.preventDefault();
                  validation.handleSubmit();
                  return false;
                }}
              >
                <div className="form-group">
                  <Label className="form-label"></Label>
                  <Input
                    name="username"
                    // value={name}
                    className="form-control"
                    placeholder="Enter Your New Password"
                    type="text"
                    onChange={validation.handleChange}
                    onBlur={validation.handleBlur}
                    invalid={
                      validation.touched.username && validation.errors.username ? true : false
                    }
                  />
                  {validation.touched.username && validation.errors.username ? (
                    <FormFeedback type="invalid">{validation.errors.username}</FormFeedback>
                  ) : null}
                  
                </div>
                <div className="text-center mt-4">
                  {/* <Button type="submit" color="danger">
                    Update User Name
                  </Button> */}
                </div >
                <div className="text-center mt-4">
                  <Button type="submit" color="danger" class="btn btn-warning"  id="reset-btn"><i className="ri-add-line align-bottom me-1"></i> Change Password</Button>
                </div>
              </Form>
            </CardBody>
          </Card>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default UserProfile;
