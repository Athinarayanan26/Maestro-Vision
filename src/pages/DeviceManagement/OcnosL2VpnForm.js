import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import Select from "react-select";
import { useSelector, useDispatch } from "react-redux";
import { isEmpty } from "lodash";


const OcnosL2VpnForm = () => {
    const dispatch = useDispatch();
    const [userId, setUserId] = useState("");
    const [userName, setUserName] = useState("");
    const [role, setRole] = useState("");
    const initialValues = {
        VPNID: "",
        Description: "",
        Type: "",
        ACInterface: "",
        NetworkInterfaces: "",
        Neighbour: ""
    };

    const options = [
        { value: "Interface1", label: "Interface1" },
        { value: "Interface2", label: "Interface2" },
        { value: "Interface3", label: "Interface3" },
        // Add more options as needed
    ];
    const validateForm = (values) => {
        const errors = {};

        // Add validation logic for each field
        if (!values.VPNID) {
            errors.VPNID = "VPNID is required";
        }
        if (!values.Description) {
            errors.Description = "Description is required";
        }
        if (!values.Type) {
            errors.Type = "Type is required";
        }
        if (!values.ACInterface) {
            errors.ACInterface = "AC Interface is required";
        }
        if (!values.NetworkInterfaces) {
            errors.NetworkInterfaces = "Network Interfaces is required";
        }
        if (!values.Neighbour) {
            errors.Neighbour = "Negibour IP is required";
        }

        return errors;
    };

    const handleSubmit = (values, { setSubmitting }) => {
        // Handle form submission logic
        setSubmitting(false);
    };
    const { user, success, error } = useSelector(state => ({
        user: state.Profile.user,
        success: state.Profile.success,
        error: state.Profile.error
    }));

    useEffect(() => {
        if (sessionStorage.getItem("authUser")) {
            const obj = JSON.parse(sessionStorage.getItem("authUser"));

            if (!isEmpty(user)) {
                obj.data.username = user.username;
                sessionStorage.removeItem("authUser");
                sessionStorage.setItem("authUser", JSON.stringify(obj));
            }
            setUserId(obj.id);
            setUserName(obj.username);
            setRole(obj.roles);
        }
    }, [user]);

    const { usersDataList } = useSelector((state) => ({
        usersDataList: state.Users.usersDataList,
    }));
    const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
    const sessionUserId = sessionstoragedata.id
    const sessionUsername = sessionstoragedata.username

    const currentUser = usersDataList.find((user) => user.username === sessionUsername);

    console.log(currentUser, sessionUsername);
    const isAdmin = currentUser && currentUser.roles.includes("ROLE_ADMIN");


    return (
        <Formik
            initialValues={initialValues}
            validate={validateForm}
            onSubmit={handleSubmit}
        >
            {({ isSubmitting }) => (
                <Form>
                    <div className="card">
                        <div className="card-body">

                            <div className="mb-3">
                                <label htmlFor="VPNID" className="form-label fw-bold">
                                    VPN ID*:
                                </label>
                                <Field
                                    type="text"
                                    id="VPNID"
                                    className="form-control"
                                    name="VPNID"
                                    placeholder="VPN ID"
                                />
                                <ErrorMessage name="VPNID" component="div" className="text-danger" />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="Description" className="form-label fw-bold">
                                    Description:
                                </label>
                                <Field
                                    as="textarea"
                                    id="Description"
                                    className="form-control"
                                    name="Description"
                                    placeholder="Description"
                                />
                                <ErrorMessage name="Description" component="div" className="text-danger" />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="Type" className="form-label fw-bold">
                                    Type*:
                                </label>
                                <div className="form-check">
                                    <Field
                                        type="radio"
                                        id="Type1"
                                        name="Type"
                                        value="Type1"
                                        className="form-check-input"
                                    />
                                    <label htmlFor="Type1" className="form-check-label">
                                        VPLS
                                    </label>
                                </div>
                                <div className="form-check">
                                    <Field
                                        type="radio"
                                        id="Type2"
                                        name="Type"
                                        value="Type2"
                                        className="form-check-input"
                                    />
                                    <label htmlFor="Type2" className="form-check-label">
                                        VPWS
                                    </label>
                                </div>
                                <ErrorMessage name="Type" component="div" className="text-danger" />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="ACInterface" className="form-label fw-bold">
                                    AC Interface*:
                                </label>
                                <Field
                                    name="ACInterface"
                                    component={({ field, form }) => (
                                        <Select
                                            {...field}
                                            options={options}
                                            isMulti
                                            classNamePrefix="select"
                                            className="custom-select"
                                            placeholder="Select AC Interfaces"
                                            onChange={(selectedOption) =>
                                                form.setFieldValue("ACInterface", selectedOption)
                                            }
                                            onBlur={() => form.setFieldTouched("ACInterface", true)}
                                        />
                                    )}
                                />
                                <ErrorMessage name="ACInterface" component="div" className="text-danger" />
                            </div>


                            <div className="mb-3">
                                <label htmlFor="NetworkInterfaces" className="form-label fw-bold">
                                    Network Interfaces:
                                </label>
                                <Field
                                    name="NetworkInterfaces"
                                    component={({ field, form }) => (
                                        <Select
                                            {...field}
                                            options={options}
                                            isMulti
                                            className="form-control"
                                            placeholder="Select Network Interfaces"
                                            onChange={(selectedOption) =>
                                                form.setFieldValue("NetworkInterfaces", selectedOption)
                                            }
                                            onBlur={() => form.setFieldTouched("NetworkInterfaces", true)}
                                        />
                                    )}
                                />
                                <ErrorMessage name="NetworkInterfaces" component="div" className="text-danger" />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="Neighbour" className="form-label fw-bold">
                                    Neighbour*:
                                </label>
                                <Field
                                    as="textarea"
                                    id="Neighbour"
                                    className="form-control"
                                    name="Neighbour"
                                    placeholder="Neighbour"
                                />
                                <ErrorMessage name="Neighbour" component="div" className="text-danger" />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="SignallingProtocol" className="form-label fw-bold">
                                    Signalling protocol*:
                                </label>
                                <div className="form-check">
                                    <Field
                                        type="radio"
                                        id="SignallingProtocol1"
                                        name="SignallingProtocol"
                                        value="LDP"
                                        className="form-check-input"
                                    />
                                    <label htmlFor="SignallingProtocol1" className="form-check-label">
                                        LDP
                                    </label>
                                </div>
                                <div className="form-check">
                                    <Field
                                        type="radio"
                                        id="SignallingProtocol2"
                                        name="SignallingProtocol"
                                        value="BGP"
                                        className="form-check-input"
                                    />
                                    <label htmlFor="SignallingProtocol2" className="form-check-label">
                                        BGP
                                    </label>
                                </div>
                                <ErrorMessage name="SignallingProtocol" component="div" className="text-danger" />
                            </div>
                            {isAdmin && (
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={isSubmitting}
                                >
                                    UPDATE
                                </button>
                            )}
                        </div>
                    </div>
                </Form>
            )}
        </Formik>


    );
};

export default OcnosL2VpnForm;
