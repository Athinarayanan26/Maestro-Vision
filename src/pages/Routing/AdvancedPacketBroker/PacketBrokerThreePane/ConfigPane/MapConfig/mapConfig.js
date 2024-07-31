import React, { useEffect, useState } from 'react';
import { Row, Col, Button } from 'react-bootstrap';
import { Formik, Form, Field } from 'formik';
import Select from 'react-select';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { DOMAIN, PORT_8081, PROTOCOL } from '../../../../../../helpers/url_helper';
import { getInterfaceData, deleteMapData, getMapByDeviceIDData } from '../../../../../../store/actions';
import axios from 'axios';
import { toast } from 'react-toastify';

const Mapconfig = (props) => {
    const { MapId, setMapId, EditMap, deviceId, setDeviceId, allNodes, isAdmin } = useAdvancedPacketBroker();
    const dispatch = useDispatch();
    const [createMapformData, setCreateMapFormData] = useState({
        deviceId: deviceId,
        mapId: '',
        description: '',
        isUpdate: false,
    });
    const [selectedFromOptions, setSelectedFromOptions] = useState([]);
    const [selectedToOptions, setSelectedToOptions] = useState([]);
    const [hasOtherFieldsModified, setHasOtherFieldsModified] = useState(false);
    const [inputFieldColors, setInputFieldColors] = useState({
        mapId: '',
        from: '',
        to: '',
        description: ''
    });
    const fetchData = async () => {
        dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
    };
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
    }, [EditMap]);

    let interfaceList = useSelector((state) => {
        const interfaceData = state?.Interface_reducer?.interfaceData;
        const combinedList = [
            ...(interfaceData?.interfaceList || []),
            ...(interfaceData?.portChannelDTOList || [])
        ];
        return combinedList;
    });
    var interfaceNamesArray = interfaceList ? interfaceList.map((interfaceItem) => {
        if (interfaceItem?.isLicensed || interfaceItem?.portChannelDTOList) {
            const name = interfaceItem?.name;
            const speed = interfaceItem?.speed;
            const operationStatus = interfaceItem?.operationStatus;
            return name ? { name, speed, operationStatus } : null;
        }
        return null;
    }) : [];
    interfaceNamesArray = interfaceNamesArray.filter(function (el) {
        return el != null;
    });

    useEffect(() => {
        dispatch(getInterfaceData(deviceId));
    }, [deviceId]);

    const networkPortsOptions = interfaceNamesArray?.filter((item) => !createMapformData?.from?.includes(item.name)).map((item) => ({
        value: item.name,
        label: `${item.name} (${item.speed})`,
        color: item.operationStatus === 'up' ? 'green' : 'red'
    }));
    const toolPortsOptions = interfaceNamesArray?.filter((item) => !createMapformData?.to?.includes(item.name)).map((item) => ({
        value: item.name,
        label: `${item.name} (${item.speed})`,
        color: item.operationStatus === 'up' ? 'green' : 'red'
    }));

    const handleFormInputChange = (event) => {
        const { name, value } = event.target;

        const hasMissingField = !createMapformData.mapId || !createMapformData.from || !createMapformData.to;

        if (hasMissingField) {
            setHasOtherFieldsModified(true);
            const missingFields = [];

            if (!createMapformData.mapId) {
                missingFields.push('Map ID');
                setInputFieldColors((prevColors) => ({ ...prevColors, mapId: 'red' }));
            }
            if (!createMapformData.from) {
                missingFields.push('Network Port');
                setInputFieldColors((prevColors) => ({ ...prevColors, from: 'red' }));
            }
            if (!createMapformData.to) {
                missingFields.push('Tool Port');
                setInputFieldColors((prevColors) => ({ ...prevColors, to: 'red' }));
            }

        }

        setCreateMapFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        if (value) {
            setInputFieldColors((prevColors) => ({ ...prevColors, [name]: '' }));
        }

        if (name === 'mapId' && value) {
            if (!createMapformData.from) {
                setInputFieldColors((prevColors) => ({ ...prevColors, from: 'red' }));
            }
            if (!createMapformData.to) {
                setInputFieldColors((prevColors) => ({ ...prevColors, to: 'red' }));
            }
        }
    };

    const handleNetworkPortsChange = (selectedOptions) => {
        setSelectedFromOptions(selectedOptions)
        const selectedValues = selectedOptions?.map((option) => option.value).join(',');
        setCreateMapFormData((prevData) => ({
            ...prevData,
            from: selectedValues,
        }));

        if (selectedValues) {
            setInputFieldColors((prevColors) => ({ ...prevColors, from: '' }));
        }
    };

    const handleToolPortsChange = (selectedOptions) => {
        setSelectedToOptions(selectedOptions)
        const selectedValues = selectedOptions.map((option) => option.value).join(',');
        setCreateMapFormData((prevData) => ({
            ...prevData,
            to: selectedValues
        }));

        if (selectedValues) {
            setInputFieldColors((prevColors) => ({ ...prevColors, to: '' }));
        }
    };

    const handleCreateMap = async (event) => {
        const apiUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`;
        if (createMapformData.from == undefined || createMapformData.to == undefined || createMapformData.from == "" || createMapformData.to == "" || createMapformData.mapId == "") {
            return;
        } else {
            try {
                const response = await axios.post(apiUrl, createMapformData);
                if (response.statusCode === 200) {
                    toast.success(response.message);
                    fetchData(); // Fetch data after successful creation
                    setSelectedFromOptions([]);
                    setSelectedToOptions([]);
                } else {
                    toast.error(JSON.parse(response.message).errval);
                }
                setCreateMapFormData({
                    mapId: '',
                    from: '',
                    to: '',
                    description: '',
                    isUpdate: false
                });
            } catch (error) {
                toast.error("Something went wrong.");
            }
        }
    };



    const validationSchema = Yup.object().shape({
        mapId: Yup.string().nullable().required('Map ID is required'),
        description: Yup.string().nullable().required('Description is required'),
    });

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
                            <div>
                                {inputFieldColors.mapId && !createMapformData.mapId ? (
                                    <span style={{ color: 'red' }}>Please enter Map ID</span>
                                ) : (
                                    <label>Map ID</label>
                                )}
                                <FloatingLabel>
                                    <Field
                                        required
                                        type="text"
                                        className="form-control"
                                        name="mapId"
                                        as={Form.Control}
                                        style={{ height: '40px',padding:'9px', borderColor: inputFieldColors.mapId }}
                                        value={createMapformData.mapId}
                                        readOnly={EditMap?.mapId || !isAdmin}
                                        onClick={() => setInputFieldColors((prevColors) => ({ ...prevColors, mapId: '' }))}
                                        onChange={handleFormInputChange}
                                        disabled={!isAdmin}
                                    />
                                </FloatingLabel>
                            </div>
                        </Row>
                        <Row>
                            <div>
                                {inputFieldColors.from && !selectedFromOptions.length ? (
                                    <span style={{ color: 'red' }}>Please select Network Port</span>
                                ) : (
                                    <label>Network Port</label>
                                )}
                                <FloatingLabel>
                                    <Select
                                        isMulti
                                        placeholder="Select network ports"
                                        options={toolPortsOptions}
                                        value={selectedFromOptions}
                                        onChange={handleNetworkPortsChange}
                                        required
                                        styles={{
                                            control: (provided) => ({
                                                ...provided,
                                                borderColor: inputFieldColors.from,
                                            }),
                                            option: (provided, state) => ({
                                                ...provided,
                                                color: state.data.color,
                                            }),
                                        }}
                                        onClick={() => setInputFieldColors((prevColors) => ({ ...prevColors, from: '' }))}
                                        isDisabled={!isAdmin}
                                    />
                                </FloatingLabel>
                            </div>
                        </Row>
                        <Row>
                            <div>
                                {inputFieldColors.to && !selectedToOptions.length ? (
                                    <span style={{ color: 'red' }}>Please select Tool Port</span>
                                ) : (
                                    <label>Tool Port</label>
                                )}
                                <FloatingLabel>
                                    <Select
                                        isMulti
                                        placeholder="Select tool ports"
                                        options={networkPortsOptions}
                                        value={selectedToOptions}
                                        onChange={handleToolPortsChange}
                                        required
                                        styles={{
                                            control: (provided) => ({
                                                ...provided,
                                                borderColor: inputFieldColors.to,
                                            }),
                                            option: (provided, state) => ({
                                                ...provided,
                                                color: state.data.color,
                                            }),
                                        }}
                                        onClick={() => setInputFieldColors((prevColors) => ({ ...prevColors, to: '' }))}
                                        isDisabled={!isAdmin}
                                    />
                                </FloatingLabel>
                            </div>
                        </Row>
                        <Row>
                            <div className="mt-2">
                                <FloatingLabel controlId="floatingInput" label="Description">
                                    <Field
                                        as="textarea"
                                        placeholder="description"
                                        name="description"
                                        className="form-control"
                                        value={createMapformData.description}
                                        onClick={() => setInputFieldColors((prevColors) => ({ ...prevColors, description: '' }))}
                                        onChange={handleFormInputChange}
                                        disabled={!isAdmin}
                                    />
                                </FloatingLabel>
                            </div>
                        </Row>
                    </Row>
                    {isAdmin && (
                        <Row style={{float:'right',marginRight:'10px'}}>
                            <Col>
                                <div className="hstack d-flex flex-row gap-2 mt-2 w-100">
                                    <Button className="w-100" variant="primary" onClick={handleCreateMap}>
                                        {EditMap && (EditMap.from || EditMap.to || EditMap.description) ? 'Update' : 'Create'}
                                    </Button>
                                    <Button className="w-100" variant="danger" outline onClick={handleCreateMap}>
                                        {EditMap && (EditMap.from || EditMap.to || EditMap.description) ? 'Delete' : 'Cancel'}
                                    </Button>

                                </div>
                            </Col>
                        </Row>

                    )}
                </Form>
            )}
        </Formik>
    );
};

export default Mapconfig;