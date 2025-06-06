import React, { useEffect, useMemo } from "react";
import { Row, Col, Form, FloatingLabel } from "react-bootstrap";
import { Formik } from "formik";
import Select from "react-select";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { getInterfaceData, setMapData } from "../../../../../../store/actions";

const ACLIngressViewer = () => {
  const { EditMap, deviceId, selectedGroup, selectedAction } =
    useAdvancedPacketBroker();
  const dispatch = useDispatch();

  const isReadOnly = true; // Toggle this to make the form editable

  // Fetch interface data on mount or device change
  useEffect(() => {
    if (deviceId) {
      dispatch(getInterfaceData(deviceId));
    }
  }, [dispatch, deviceId]);

  const interfaceData = useSelector(
    (state) => state?.Interface_reducer?.interfaceData
  );

  const interfaceNamesArray = useMemo(() => {
    const combinedList = [
      ...(interfaceData?.interfaceList || []),
      ...(interfaceData?.portChannelDTOList || []),
    ];

    return combinedList
      .filter((item) => item?.isLicensed || item?.memberPorts)
      .map(({ name, speed, operationStatus }) =>
        name ? { name, speed, operationStatus } : null
      )
      .filter(Boolean);
  }, [interfaceData]);

  const defaultGroupId =
    EditMap?.["Group ID"] || selectedGroup?.split("_")?.[1];
  const defaultFrom = EditMap?.from || selectedGroup?.replace("group_", "IG");
  const defaultTo = EditMap?.to || selectedAction?.join(",");
  const defaultDescription = EditMap?.description || "";

  const initialToValues = defaultTo
    ? defaultTo.split(",").map((name) => ({ value: name, label: name }))
    : [];

  const toolPortsOptions = useMemo(() => {
    const selectedToNames = defaultTo ? defaultTo.split(",") : [];

    return interfaceNamesArray
      .filter((item) => !selectedToNames.includes(item.name))
      .map((item) => ({
        value: item.name,
        label: item.name.includes("PortChannel")
          ? item.name
          : `${item.name} (${item.speed})`,
        color: item.operationStatus === "up" ? "green" : "red",
      }));
  }, [interfaceNamesArray, defaultTo]);

  const validationSchema = Yup.object().shape({
    groupId: Yup.string().required("Map ID is required"),
    description: Yup.string().required("Description is required"),
    to: Yup.array().min(1, "At least one Tool Port is required"),
  });

  const handleSubmit = (values) => {
    const payload = {
      deviceId,
      groupId: values.groupId,
      from: defaultFrom,
      to: values.to.map((opt) => opt.value).join(","),
      description: values.description,
      isUpdate: !!EditMap?.["Group ID"],
    };
    dispatch(setMapData(payload));
  };

  return (
    <Formik
      enableReinitialize
      initialValues={{
        groupId: defaultGroupId || "",
        description: defaultDescription,
        to: initialToValues,
      }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleSubmit,
        setFieldValue,
      }) => (
        <Form onSubmit={handleSubmit}>
          <Row className="d-flex flex-column  justify-content-between gap-3x">
            <Row>
              {" "}
              <Col md={12} lg={12}>
                <FloatingLabel label="Map ID">
                  <Form.Control
                    type="text"
                    name="groupId"
                    placeholder="Map ID"
                    value={values.groupId}
                    onChange={handleChange}
                    isInvalid={touched.groupId && !!errors.groupId}
                    disabled={true}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.groupId}
                  </Form.Control.Feedback>
                </FloatingLabel>
              </Col>
              <Col md={6} lg={6}>
                <label>Network Ports</label>
                <Form.Control
                  type="text"
                  placeholder="Network Ports"
                  name="from"
                  value={defaultFrom}
                  disabled
                />
              </Col>
              <Col md={6} lg={6}>
                <label>Tool Ports</label>
                <Select
                  isMulti
                  name="to"
                  options={toolPortsOptions}
                  value={values.to}
                  onChange={(selected) => setFieldValue("to", selected)}
                  isDisabled={isReadOnly}
                  className={touched.to && errors.to ? "is-invalid" : ""}
                />
                {touched.to && errors.to && (
                  <div className="invalid-feedback d-block">{errors.to}</div>
                )}
              </Col>
            </Row>{" "}
          </Row>
        </Form>
      )}
    </Formik>
  );
};

export default ACLIngressViewer;
