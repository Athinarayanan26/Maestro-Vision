import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { Row, Col, Button, Form } from 'react-bootstrap';
import { Formik, Field } from 'formik';
import Select from 'react-select';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { getInterfaceData, getMapByDeviceIDData } from '../../../../../../store/actions';
import { getInterfacesPhyData } from '../../../../../../store/AdvancedPacketBroker/action';
import { toast } from 'react-toastify';
import { APIClient } from "../../helpers/api_helper";
import { CREATE_MAP, DELETE_MAP } from "../../helpers/url_helper";

const api = new APIClient();

const Groupconfig = () => {
    const { EditMap, deviceId, isAdmin, setEditMap, MapIdList, selectedDeviceOSVersion } = useAdvancedPacketBroker();
    const dispatch = useDispatch();
    const [createMapformData, setCreateMapFormData] = useState({
        deviceId: deviceId,
        mapId: EditMap?.mapId || '',
        description: EditMap?.description || '',
        isUpdate: EditMap?.mapId ? true : false,
    });
    const [selectedFromOptions, setSelectedFromOptions] = useState([]);
    const [selectedToOptions, setSelectedToOptions] = useState([]);
    const [inputFieldErrors, setInputFieldErrors] = useState({
        mapId: '',
        from: '',
        to: '',
        description: ''
    });

    const fetchData = useCallback(async () => {
        dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
    }, [dispatch, deviceId]);

    useEffect(() => {
        if (EditMap) {
            setCreateMapFormData((prevState) => ({
                ...prevState,
                deviceId: deviceId,
                mapId: EditMap.mapId || "",
                from: EditMap.from || "",
                to: EditMap.to || "",
                description: EditMap.description || "",
                isUpdate: EditMap.mapId ? true : false
            }));

            const fromArr = EditMap.from ? EditMap.from.split(",") : [];
            const toArr = EditMap.to ? EditMap.to.split(",") : [];
            const fromArrWithLabels = fromArr.map((value) => ({ value, label: value }));
            const toArrWithLabels = toArr.map((value) => ({ value, label: value }));
            setSelectedFromOptions(fromArrWithLabels);
            setSelectedToOptions(toArrWithLabels);
        }
    }, [EditMap, deviceId]);

    const interfaceData = useSelector((state) => state?.Interface_reducer?.interfaceData);

    const memoizedInterfaceData = useMemo(() => interfaceData, [interfaceData]);

    const interfaceNamesArray = useMemo(() => {
        const combinedList = [
            ...(memoizedInterfaceData?.interfaceList || []),
            ...(memoizedInterfaceData?.portChannelDTOList || [])
        ];
        return combinedList
            .filter((interfaceItem) => interfaceItem?.isLicensed || interfaceItem?.portChannelDTOList)
            .map((interfaceItem) => {
                const { name, speed, operationStatus } = interfaceItem;
                return name ? { name, speed, operationStatus } : null;
            })
            .filter(el => el != null);
    }, [memoizedInterfaceData]);


    useEffect(() => {
        if (deviceId) {
            if (selectedDeviceOSVersion === 'OCTEONTX') {
                dispatch(getInterfacesPhyData(deviceId));
            } else {
                dispatch(getInterfaceData(deviceId));
            }
        }
    }, [dispatch, deviceId, selectedDeviceOSVersion]);

    const networkPortsOptions = useMemo(() =>
        interfaceNamesArray
            ?.filter((item) => !createMapformData?.from?.includes(item.name))
            .map((item) => ({
                value: item.name,
                label: `${item.name} (${item.speed})`,
                color: item.operationStatus === 'up' ? 'green' : 'red'
            }))
        , [interfaceNamesArray, createMapformData?.from]);

    const toolPortsOptions = useMemo(() =>
        interfaceNamesArray
            ?.filter((item) => !createMapformData?.to?.includes(item.name))
            .map((item) => ({
                value: item.name,
                label: `${item.name} (${item.speed})`,
                color: item.operationStatus === 'up' ? 'green' : 'red'
            }))
        , [interfaceNamesArray, createMapformData?.to]);

    const handleFormInputChange = useCallback((event) => {
        const { name, value } = event.target;

        const hasMissingField = !createMapformData.mapId || !createMapformData.from || !createMapformData.to;

        if (hasMissingField) {

            const missingFields = [];

            if (!createMapformData.mapId) {
                missingFields.push('Map ID');
                setInputFieldErrors((prevErrors) => ({ ...prevErrors, mapId: 'Please enter Map ID' }));
            }
            if (!createMapformData.from) {
                missingFields.push('Network Port');
                setInputFieldErrors((prevErrors) => ({ ...prevErrors, from: 'Please select Network Port' }));
            }
            if (!createMapformData.to) {
                missingFields.push('Tool Port');
                setInputFieldErrors((prevErrors) => ({ ...prevErrors, to: 'Please select Tool Port' }));
            }
        }

        setCreateMapFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        if (value) {
            setInputFieldErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));
        }

        if (name === 'mapId' && value) {
            if (!createMapformData.from) {
                setInputFieldErrors((prevErrors) => ({ ...prevErrors, from: 'Please select Network Port' }));
            }
            if (!createMapformData.to) {
                setInputFieldErrors((prevErrors) => ({ ...prevErrors, to: 'Please select Tool Port' }));
            }
        }
    }, [createMapformData.from, createMapformData.mapId, createMapformData.to]);

    const handleNetworkPortsChange = useCallback((selectedOptions) => {
        setSelectedFromOptions(selectedOptions)
        const selectedValues = selectedOptions?.map((option) => option.value).join(',');
        setCreateMapFormData((prevData) => ({
            ...prevData,
            from: selectedValues,
        }));

        if (selectedValues) {
            setInputFieldErrors((prevErrors) => ({ ...prevErrors, from: '' }));
        }
    }, []);

    const handleToolPortsChange = useCallback((selectedOptions) => {
        setSelectedToOptions(selectedOptions)
        const selectedValues = selectedOptions.map((option) => option.value).join(',');
        setCreateMapFormData((prevData) => ({
            ...prevData,
            to: selectedValues
        }));

        if (selectedValues) {
            setInputFieldErrors((prevErrors) => ({ ...prevErrors, to: '' }));
        }
    }, []);
    const handleDeleteMap = useCallback(async (event) => {
        const requestBody = {
            mapId: EditMap?.mapId,
            deviceId: deviceId
        };

        try {
            // const response = await axios.delete(
            //     `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`,
            //     {
            //         data: requestBody,
            //         headers: {
            //             "Content-Type": "application/json",
            //         },
            //     }
            // );
            const response = await api.delete(DELETE_MAP, requestBody
            );
            if (response?.statusCode === 200) {
                toast.success(response.message , {
                    position: toast.POSITION.TOP_RIGHT,
                    autoClose: 3000,
                    toastId: "deleteMapSuccess",
                });
                dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
                setEditMap(null);
            } else {
                toast.error(response.message , {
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
        }
    }, [EditMap, deviceId, dispatch]);
    const handleCreateMap = useCallback(async (event) => {
        //const apiUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`;
        if (createMapformData.from == undefined || createMapformData.to == undefined || createMapformData.from == "" || createMapformData.to == "" || createMapformData.mapId == "") {
            return;
        } else {
            try {
                const response = await api.create(CREATE_MAP, createMapformData);
                if (response.statusCode === 200) {
                    toast.success(response.message , {
                        position: toast.POSITION.TOP_RIGHT,
                        autoClose: 3000,
                        toastId: "createMapSuccess",
                    });
                    setEditMap(createMapformData);
                    fetchData(); // Fetch data after successful creation
                    setSelectedFromOptions([]);
                    setSelectedToOptions([]);
                } else {
                    toast.error(JSON.parse(response.message).errval , {
                        position: toast.POSITION.TOP_RIGHT,
                        autoClose: 3000,
                        toastId: "createMapError",
                    });
                }
                setCreateMapFormData({
                    mapId: '',
                    from: '',
                    to: '',
                    description: '',
                    isUpdate: false
                });
            } catch (error) {
                toast.error("Something went wrong.", {
                    position: toast.POSITION.TOP_RIGHT,
                    autoClose: 3000,
                    toastId: "createMapError",
                });
            }
        }
    }, [createMapformData, fetchData]);

    const validationSchema = Yup.object().shape({
        mapId: Yup.string().nullable().required('Map ID is required'),
        description: Yup.string().nullable().required('Description is required'),
    });
    const isCreateButtonDisabled = !createMapformData.mapId || !createMapformData.from || !createMapformData.to;

    return (
        <Formik
            initialValues={{
                mapId: "",
                networkPorts: [],
                toolPorts: [],
                description: "",
            }}
            validationSchema={validationSchema}
            onSubmit={handleCreateMap}
        >
            {({ isSubmitting }) => (
                <Form>
                    <Row className="d-flex flex-column justify-content-between gap-2">
                        <Row>
                            <Col md="12">
                                <div>
                                    <label htmlFor="mapId">Map ID &nbsp;{!EditMap && (MapIdList.includes(createMapformData.mapId) && (<span className="text-danger">This Map already exists.</span>))}</label>
                                    <FloatingLabel>
                                        <Field
                                            id="mapId"
                                            required
                                            type="number"
                                            onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                            className={`form-control ${inputFieldErrors.mapId ? 'is-invalid' : ''}`}
                                            name="mapId"
                                            as={Form.Control}
                                            style={{ height: '40px', padding: '9px' }}
                                            value={createMapformData.mapId}
                                            readOnly={EditMap?.mapId || !isAdmin}
                                            onChange={handleFormInputChange}
                                            disabled={!isAdmin}
                                        />
                                        {inputFieldErrors.mapId && <div className="invalid-feedback">{inputFieldErrors.mapId}</div>}
                                    </FloatingLabel>
                                </div>
                            </Col>
                        </Row>
                        <Row>
                            <Col md="6">
                                <div>
                                    <label htmlFor="networkPorts">Network Port{inputFieldErrors.from && <span className="text-danger">({inputFieldErrors.from})</span>}</label>
                                    <FloatingLabel>
                                        <Select
                                            id="networkPorts"
                                            isMulti
                                            placeholder="Select network ports"
                                            options={toolPortsOptions}
                                            value={selectedFromOptions}
                                            onChange={handleNetworkPortsChange}
                                            required
                                            styles={{
                                                control: (provided, state) => ({
                                                    ...provided,
                                                    borderColor: inputFieldErrors.from ? 'red' : provided.borderColor,
                                                }),
                                                option: (provided, state) => ({
                                                    ...provided,
                                                    color: state.data.color,
                                                }),
                                            }}
                                            isDisabled={!isAdmin}
                                        />
                                    </FloatingLabel>
                                </div>
                            </Col>
                            <Col md="6">
                                <div>
                                    <label htmlFor="toolPorts">Tool Port</label>
                                    <FloatingLabel>
                                        <Select
                                            id="toolPorts"
                                            isMulti
                                            placeholder="Select tool ports"
                                            options={networkPortsOptions}
                                            value={selectedToOptions}
                                            onChange={handleToolPortsChange}
                                            required
                                            styles={{
                                                control: (provided, state) => ({
                                                    ...provided,
                                                    borderColor: inputFieldErrors.to ? 'red' : provided.borderColor,
                                                }),
                                                option: (provided, state) => ({
                                                    ...provided,
                                                    color: state.data.color,
                                                }),
                                            }}
                                            isDisabled={!isAdmin}
                                        />
                                        {inputFieldErrors.to && <span className="text-danger">{inputFieldErrors.to}</span>}
                                    </FloatingLabel>
                                </div>
                            </Col>
                        </Row>
                        <Row>
                            <Col md="12">
                                <div className="mt-2">
                                    <FloatingLabel controlId="description" label="Description">
                                        <Field
                                            as="textarea"
                                            placeholder="description"
                                            name="description"
                                            id="description"
                                            className={`form-control ${inputFieldErrors.description ? 'is-invalid' : ''}`}
                                            value={createMapformData.description}
                                            onChange={handleFormInputChange}
                                            disabled={!isAdmin}
                                        />
                                        {inputFieldErrors.description && <div className="invalid-feedback">{inputFieldErrors.description}</div>}
                                    </FloatingLabel>
                                </div>
                            </Col>
                        </Row>
                        <Row>
                            <Col md="12">
                                {isAdmin && (
                                    <div className="hstack d-flex flex-row gap-2 mt-2 w-100 h-100">
                                        <Button
                                            className="w-100"
                                            variant="primary"
                                            onClick={handleCreateMap}
                                            disabled={isCreateButtonDisabled}
                                        >
                                            {EditMap && (EditMap.from || EditMap.to || EditMap.description) ? 'Update' : 'Create'}
                                        </Button>
                                        <Button className="w-100" variant="danger" onClick={handleDeleteMap}>
                                            {EditMap && (EditMap.from || EditMap.to || EditMap.description) ? 'Delete' : 'Cancel'}
                                        </Button>
                                    </div>
                                )}
                            </Col>
                        </Row>
                    </Row>
                </Form>
            )}
        </Formik>
    );
};

export default Groupconfig;