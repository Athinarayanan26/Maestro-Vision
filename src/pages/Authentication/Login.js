import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  Col,
  Input,
  Label,
  Button,
  Form,
  FormFeedback,
  Alert,
  Spinner,
} from "reactstrap";
import ParticlesAuth from "../AuthenticationInner/ParticlesAuth";
import { useSelector, useDispatch } from "react-redux";
import * as Yup from "yup";
import { useFormik } from "formik";

import { loginUser, resetLoginFlag } from "../../store/actions";
import logoLight from "../../assets/images/ECI_LOGO-transformed.png";
import withRouter from "../../Components/Common/withRouter";

const Login = (props) => {
  const dispatch = useDispatch();

  const [passwordShow, setPasswordShow] = useState(false);

  const user = useSelector((state) => state.Account.user);
  const errorMsg = useSelector((state) => state.Login.errorMsg);
  const loading = useSelector((state) => state.Login.loading);
  const error = useSelector((state) => state.Login.error);
  const [showSpinner, setShowSpinner] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  const initialEmail = user?.user?.email || "";
  const initialPassword = user?.user?.confirm_password || "";

  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      email: initialEmail,
      password: initialPassword,
    },
    validationSchema: Yup.object({
      email: Yup.string().required("Please Enter Your User name or Email"),
      password: Yup.string().required("Please Enter Your Password"),
    }),
    onSubmit: (values) => {
      dispatch(loginUser(values, props.router.navigate));
    },
  });

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(resetLoginFlag());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [dispatch, error]);

  useEffect(() => {
  if (loading && !error) {
    setShowSpinner(true);
    setIsButtonDisabled(true);
    
    // Set timeout to enable button and hide spinner after 3 seconds
    const timer = setTimeout(() => {
      setShowSpinner(false);
      setIsButtonDisabled(false);
      // Optionally dispatch an action to stop loading if needed
      // dispatch(stopLoading());
    }, 3000);

    return () => clearTimeout(timer);
  } else if (error) {
    // If error occurs, immediately enable button and hide spinner
    setShowSpinner(false);
    setIsButtonDisabled(false);
  } else {
    // When not loading and no error, ensure button is enabled
    setShowSpinner(false);
    setIsButtonDisabled(false);
  }
}, [loading, error, dispatch]);

  document.title =
    process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "MV-NMS" : "MV-NMS Login";

  return (
    <React.Fragment>
      <ParticlesAuth>
        <div className="auth-page-content">
          <Card className="mt-4" style={{ width: "400px", margin: "auto" }}>
            <CardBody className="p-4">
              {errorMsg && <Alert color="danger">{errorMsg}</Alert>}
              <div className="p-2 mt-1">
                <Form onSubmit={validation.handleSubmit}>
                  <Col lg={12}>
                    <div className="text-center mb-4">
                      <img src={logoLight} alt="ECI Logo" height="120" />
                    </div>
                  </Col>

                  <div className="mb-3">
                    <Label htmlFor="email">Username</Label>
                    <Input
                      id="email"
                      name="email"
                      type="text"
                      placeholder="Enter Username"
                      value={validation.values.email}
                      onChange={validation.handleChange}
                      onBlur={validation.handleBlur}
                      invalid={
                        validation.touched.email && validation.errors.email
                      }
                    />
                    <FormFeedback>{validation.errors.email}</FormFeedback>
                  </div>

                  <div className="mb-3">
                    <Label htmlFor="password-input">Password</Label>
                    <div className="position-relative auth-pass-inputgroup mb-3">
                      <Input
                        id="password-input"
                        name="password"
                        type={passwordShow ? "text" : "password"}
                        placeholder="Enter Password"
                        className="form-control pe-5"
                        value={validation.values.password}
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        invalid={
                          validation.touched.password &&
                          validation.errors.password
                        }
                      />
                      <FormFeedback>{validation.errors.password}</FormFeedback>
                      <button
                        type="button"
                        className="btn btn-link position-absolute end-0 top-0 text-decoration-none text-muted"
                        onClick={() => setPasswordShow((prev) => !prev)}
                      >
                        {passwordShow ? (
                          <i className="ri-eye-fill align-middle"></i>
                        ) : (
                          <i className="ri-eye-off-fill align-middle"></i>
                        )}{" "}
                      </button>
                    </div>
                  </div>

                  <div className="mt-4"> 
                    <Button
                      type="submit"
                      color="success"
                      className="w-100"
                      // disabled={loading && !error}
                      disabled={isButtonDisabled}
                      
                    >
                      {/* {loading && !error && (
                        <Spinner size="sm" className="me-2" />
                      )} */}

                      {showSpinner && (
                        <Spinner size="sm" className="me-2" />
                      )}
                      
                      Sign In
                    </Button>
                  </div>
                </Form>
              </div>
            </CardBody>
          </Card>
        </div>
      </ParticlesAuth>
    </React.Fragment>
  );
};

export default withRouter(Login);
