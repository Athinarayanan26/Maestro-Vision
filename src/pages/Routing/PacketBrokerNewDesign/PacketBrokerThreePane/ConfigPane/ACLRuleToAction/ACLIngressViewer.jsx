import React, { useEffect, useState, useMemo, useCallback } from "react";
import { Row, Col, Button, Form, Spinner } from "react-bootstrap";
import { Formik, Field } from "formik";
import Select from "react-select";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useAdvancedPacketBroker } from "../../Context/Context";
import {
  DOMAIN,
  PORT_8081,
  PROTOCOL,
} from "../../../../../../helpers/url_helper";
import {
  getInterfaceData,
  getMapByDeviceIDData,
  setMapData,
} from "../../../../../../store/actions";
import axios from "axios";
import { toast } from "react-toastify";

const ACLIngressViewer = () => {
  const { EditMap, deviceId, isAdmin, setEditMap, MapIdList } =
    useAdvancedPacketBroker();
  const dispatch = useDispatch();
 
  // Form data state
  const [createMapformData, setCreateMapFormData] = useState({
    deviceId: deviceId,
    groupId: EditMap?.["Group ID"] || "",
    from: EditMap?.from || "",
    to: EditMap?.to || "",
    description: EditMap?.description || "",
    isUpdate: EditMap?.groupId ? true : false,
  });

  const [selectedFromOptions, setSelectedFromOptions] = useState([]);
  const [selectedToOptions, setSelectedToOptions] = useState([]);
  const [inputFieldErrors, setInputFieldErrors] = useState({
    groupId: "",
    from: "",
    to: "",
    description: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);

  // Sync form state when EditMap or deviceId changes
  useEffect(() => {
    if (EditMap) {
      setCreateMapFormData({
        deviceId,
        groupId: EditMap?.["Group ID"] || "",
        from: EditMap.from || "",
        to: EditMap.to || "",
        description: EditMap.description || "",
        isUpdate: EditMap?.["Group ID"] ? true : false,
      });

      const fromArr = EditMap.from ? EditMap.from.split(",") : [];
      const toArr = EditMap.to ? EditMap.to.split(",") : [];

      setSelectedFromOptions(fromArr.map((value) => ({ value, label: value })));
      setSelectedToOptions(toArr.map((value) => ({ value, label: value })));
    }
  }, [EditMap, deviceId]);

  // Load interface data from Redux store
  const interfaceData = useSelector(
    (state) => state?.Interface_reducer?.interfaceData
  );

  // Combine interface and port channel lists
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

  // Fetch interface data on deviceId change
  useEffect(() => {
    if (deviceId) {
      dispatch(getInterfaceData(deviceId));
    }
  }, [dispatch, deviceId]);

  // Options for Select components filtering out selected ports
  const networkPortsOptions = useMemo(() => {
    const selectedFromNames = createMapformData.from
      ? createMapformData.from.split(",")
      : [];
    return interfaceNamesArray
      .filter((item) => !selectedFromNames.includes(item.name))
      .map((item) => ({
        value: item.name,
        label: item.name.includes("PortChannel")
          ? item.name
          : `${item.name} (${item.speed})`,
        color: item.operationStatus === "up" ? "green" : "red",
      }));
  }, [interfaceNamesArray, createMapformData.from]);

  const toolPortsOptions = useMemo(() => {
    const selectedToNames = createMapformData.to
      ? createMapformData.to.split(",")
      : [];
    return interfaceNamesArray
      .filter((item) => !selectedToNames.includes(item.name))
      .map((item) => ({
        value: item.name,
        label: item.name.includes("PortChannel")
          ? item.name
          : `${item.name} (${item.speed})`,
        color: item.operationStatus === "up" ? "green" : "red",
      }));
  }, [interfaceNamesArray, createMapformData.to]);

  // Handle input changes for text fields
  const handleFormInputChange = useCallback((event) => {
    const { name, value } = event.target;

    setCreateMapFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (value) {
      setInputFieldErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    }
  }, []);

  // Handle changes in network ports (from)
  const handleNetworkPortsChange = useCallback((selectedOptions) => {
    setSelectedFromOptions(selectedOptions);
    const selectedValues = selectedOptions
      ?.map((option) => option.value)
      .join(",");
    setCreateMapFormData((prevData) => ({
      ...prevData,
      from: selectedValues,
    }));

    if (selectedValues) {
      setInputFieldErrors((prevErrors) => ({ ...prevErrors, from: "" }));
    }
  }, []);

  // Handle changes in tool ports (to)
  const handleToolPortsChange = useCallback((selectedOptions) => {
    setSelectedToOptions(selectedOptions);
    const selectedValues = selectedOptions
      .map((option) => option.value)
      .join(",");
    setCreateMapFormData((prevData) => ({
      ...prevData,
      to: selectedValues,
    }));

    if (selectedValues) {
      setInputFieldErrors((prevErrors) => ({ ...prevErrors, to: "" }));
    }
  }, []);

  // Handle Delete Map
  const handleDeleteMap = useCallback(async () => {
    setIsDeleteLoading(true);
    const requestBody = {
      groupId: EditMap?.groupId,
      deviceId,
    };

    try {
      const response = await axios.delete(
        `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`,
        {
          data: requestBody,
          headers: { "Content-Type": "application/json" },
        }
      );
      // Check success condition from response.data
      if (response?.data?.statusCode === 200) {
        toast.success(response.data.message, {
          position: toast.POSITION.TOP_RIGHT,
          autoClose: 3000,
          toastId: "deleteMapSuccess",
        });
        dispatch(getMapByDeviceIDData({ deviceId }));
        setEditMap(null);
      } else {
        toast.error(response.data.message || "Delete failed", {
          position: toast.POSITION.TOP_RIGHT,
          autoClose: 3000,
          toastId: "deleteMapError",
        });
      }
    } catch (error) {
      toast.error("An error occurred while deleting the map", {
        position: toast.POSITION.TOP_RIGHT,
        autoClose: 3000,
        toastId: "deleteMapError",
      });
    } finally {
      setIsDeleteLoading(false);
    }
  }, [EditMap, deviceId, dispatch, setEditMap]);

  // Handle Create or Update Map
  const handleCreateMap = useCallback(() => {
    if (
      !createMapformData.groupId ||
      !createMapformData.from ||
      !createMapformData.to
    ) {
      setInputFieldErrors({
        groupId: createMapformData.groupId ? "" : "Please enter Map ID",
        from: createMapformData.from ? "" : "Please select Network Port",
        to: createMapformData.to ? "" : "Please select Tool Port",
        description: createMapformData.description
          ? ""
          : "Description is required",
      });
      return;
    }
    dispatch(setMapData(createMapformData));
  }, [createMapformData, dispatch]);

  // Yup validation schema
  const validationSchema = Yup.object().shape({
    groupId: Yup.string().required("Map ID is required"),
    description: Yup.string().required("Description is required"),
  });

  const isCreateButtonDisabled =
    !createMapformData.groupId ||
    !createMapformData.from ||
    !createMapformData.to;
  console.log("createMapformData", createMapformData);

  return (
    <Formik
      enableReinitialize
      initialValues={{
        groupId: createMapformData.groupId || "",
        networkPorts: selectedFromOptions,
        toolPorts: selectedToOptions,
        description: createMapformData.description || "",
      }}
      validationSchema={validationSchema}
      onSubmit={handleCreateMap}
    >
      {({ errors, touched, handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          <Row className="d-flex flex-column justify-content-between gap-2">
            <Row>
              <Col md={12} lg={12}>
                <FloatingLabel label="Map ID">
                  <Form.Control
                    type="text"
                    placeholder="Map ID"
                    name="groupId"
                    value={createMapformData.groupId}
                    onChange={handleFormInputChange}
                    isInvalid={!!inputFieldErrors.groupId}
                    disabled={createMapformData.isUpdate}
                  />
                  <Form.Control.Feedback type="invalid">
                    {inputFieldErrors.groupId}
                  </Form.Control.Feedback>
                </FloatingLabel>
              </Col>
            </Row>

            <Row>
              <Col md={6} lg={6}>
                <label>Network Ports</label>
                <Select
                  disabled={createMapformData.isUpdate}
                  options={networkPortsOptions}
                  value={selectedFromOptions}
                  onChange={handleNetworkPortsChange}
                  className={inputFieldErrors.from ? "is-invalid" : ""}
                />
                {inputFieldErrors.from && (
                  <div className="invalid-feedback d-block">
                    {inputFieldErrors.from}
                  </div>
                )}
              </Col>

              <Col md={6} lg={6}>
                <label>Tool Ports</label>
                <Select
                  isMulti
                  options={toolPortsOptions}
                  value={selectedToOptions}
                  onChange={handleToolPortsChange}
                  className={inputFieldErrors.to ? "is-invalid" : ""}
                />
                {inputFieldErrors.to && (
                  <div className="invalid-feedback d-block">
                    {inputFieldErrors.to}
                  </div>
                )}
              </Col>
            </Row>

            <Row>
              <Col md={12} lg={12}>
                <FloatingLabel label="Description">
                  <Form.Control
                    type="text"
                    placeholder="Description"
                    name="description"
                    value={createMapformData.description}
                    onChange={handleFormInputChange}
                    isInvalid={!!inputFieldErrors.description}
                  />
                  <Form.Control.Feedback type="invalid">
                    {inputFieldErrors.description}
                  </Form.Control.Feedback>
                </FloatingLabel>
              </Col>
            </Row>

            <div className="d-flex flex-row gap-2 justify-content-center mt-3">
              <Button
                type="submit"
                variant="primary"
                disabled={isCreateButtonDisabled}
              >
                {isLoading ? (
                  <Spinner
                    animation="border"
                    size="sm"
                    aria-hidden="true"
                    role="status"
                  />
                ) : createMapformData.isUpdate ? (
                  "Update Map"
                ) : (
                  "Create Map"
                )}
              </Button>

              {createMapformData.isUpdate && isAdmin && (
                <Button
                  variant="danger"
                  disabled={isDeleteLoading}
                  onClick={handleDeleteMap}
                >
                  {isDeleteLoading ? (
                    <Spinner
                      animation="border"
                      size="sm"
                      aria-hidden="true"
                      role="status"
                    />
                  ) : (
                    "Delete Map"
                  )}
                </Button>
              )}
            </div>
          </Row>
        </Form>
      )}
    </Formik>
  );
};

export default ACLIngressViewer;
