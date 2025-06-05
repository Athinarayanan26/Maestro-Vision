import React, { useState, useEffect, useMemo } from "react";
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
  UncontrolledTooltip,
} from "reactstrap";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useSelector, useDispatch } from "react-redux";
import {
  editProfile,
  resetProfileFlag,
  changePassword,
} from "../../store/actions";
import { toast } from "react-toastify";
import Avatar from "../../Components/Common/Avatar";

const UserProfile = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [id, setUserId] = useState("");
  const [username, setUsername] = useState("");
  const [roles, setRoles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const { user, success, error } = useSelector((state) => ({
    user: state.Profile.user,
    success: state.Profile.success,
    error: state.Profile.error,
  }));

  const validationSchema = Yup.object().shape({
    newPassword: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character"
      ),
  });

  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      userId: id,
      newPassword: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        await dispatch(changePassword(values));
        if (success) {
          toast.success("Password updated successfully", {
            toastId: "password-update-success",
          });
        } else {
          toast.error(error || "Failed to update password", {
            toastId: "password-update-error",
          });
        }
      } catch (err) {
        toast.error("An error occurred", { toastId: "password-update-error" });
      } finally {
        setIsLoading(false);
      }
    },
  });

  useEffect(() => {
    const authUser = sessionStorage.getItem("authUser");
    if (authUser) {
      const obj = JSON.parse(authUser);

      if (!isEmpty(user)) {
        obj.data.username = user.username;
        sessionStorage.setItem("authUser", JSON.stringify(obj));
      }

      setUserId(obj.id);
      setUsername(obj.username);
      setEmail(obj.email);
      setRoles(obj.roles);
    }
  }, [user]);

  const formattedRoles = useMemo(() => {
    if (Array.isArray(roles)) {
      return roles
        .map((role) => role.replace("ROLE_", "").toLowerCase())
        .join(", ");
    }
    return typeof roles === "string"
      ? roles.replace("ROLE_", "").toLowerCase()
      : "";
  }, [roles]);

  document.title = `${
    process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "MV-NMS" : "MV-NMS"
  } | Profile`;

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <Row>
            <Col lg="12">
              {error && (
                <Alert
                  color="danger"
                  style={{ borderRadius: "8px", marginBottom: "20px" }}
                >
                  {error}
                </Alert>
              )}
              {success && (
                <Alert
                  color="success"
                  style={{ borderRadius: "8px", marginBottom: "20px" }}
                >
                  Profile Updated Successfully
                </Alert>
              )}

              <Card
                className="shadow-sm"
                style={{ borderRadius: "12px", border: "none" }}
              >
                <CardBody style={{ padding: "25px" }}>
                  <div className="d-flex">
                    <div className="mx-3">
                      <Avatar username={username} size={80} />
                    </div>
                    <div
                      className="flex-grow-1 align-self-center"
                      style={{ marginLeft: "15px" }}
                    >
                      <div>
                        <h5
                          className="font-size-16 mb-2"
                          style={{
                            fontSize: "20px",
                            fontWeight: "600",
                            color: "#2c3e50",
                          }}
                        >
                          {username}
                        </h5>
                        <p
                          className="mb-1 text-muted"
                          style={{ fontSize: "15px" }}
                        >
                          <i className="ri-mail-line me-2"></i>
                          {email}
                        </p>
                        <p
                          className="mb-1 text-muted"
                          style={{ fontSize: "15px" }}
                        >
                          <i className="ri-shield-user-line me-2"></i>
                          {formattedRoles}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </Col>
          </Row>

          <h4
            className="card-title mb-4"
            style={{
              marginTop: "30px",
              color: "#2c3e50",
              fontSize: "24px",
              fontWeight: "600",
            }}
          >
            Change Password
          </h4>

          <Card
            className="shadow-sm"
            style={{ borderRadius: "12px", border: "none" }}
          >
            <CardBody style={{ padding: "30px" }}>
              <Form
                className="form-horizontal"
                onSubmit={(e) => {
                  e.preventDefault();
                  validation.handleSubmit();
                  return false;
                }}
              >
                <Input name="id" value={id} type="hidden" />
                <div className="form-group">
                  <Label
                    className="form-label"
                    style={{
                      fontSize: "16px",
                      fontWeight: "500",
                      marginBottom: "10px",
                    }}
                  >
                    New Password
                  </Label>
                  <Input
                    name="newPassword"
                    className="form-control"
                    placeholder="Enter Your New Password"
                    type="password"
                    onChange={validation.handleChange}
                    onBlur={validation.handleBlur}
                    invalid={
                      validation.touched.newPassword &&
                      validation.errors.newPassword
                    }
                    style={{
                      padding: "12px 15px",
                      borderRadius: "8px",
                      border: "1px solid #dee2e6",
                      fontSize: "15px",
                      transition: "all 0.3s ease",
                    }}
                  />
                  {validation.touched.newPassword &&
                    validation.errors.newPassword && (
                      <FormFeedback style={{ fontSize: "14px" }}>
                        {validation.errors.newPassword}
                      </FormFeedback>
                    )}
                </div>
                <div className="text-center mt-4">
                  <Button
                    id="updatePasswordBtn"
                    type="submit"
                    color="primary"
                    disabled={isLoading || !validation.isValid}
                    className="me-2"
                    style={{
                      padding: "12px 30px",
                      borderRadius: "8px",
                      fontWeight: "500",
                      fontSize: "15px",
                      textTransform: "none",
                      boxShadow:
                        "0 4px 6px rgba(50,50,93,.11), 0 1px 3px rgba(0,0,0,.08)",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Updating...
                      </>
                    ) : (
                      <>
                        <i className="ri-save-line me-2"></i>Update Password
                      </>
                    )}
                  </Button>
                </div>
              </Form>
            </CardBody>
          </Card>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default React.memo(UserProfile);
