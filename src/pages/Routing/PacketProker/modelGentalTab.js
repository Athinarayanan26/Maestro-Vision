import React, { useEffect, useState } from 'react';
import { Row, Col, Button } from 'react-bootstrap';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import Select from 'react-select';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import * as Yup from 'yup'; // Import Yup for validation
import { getInterfaceData } from "../../../store/Interfaces/action";
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setMapData } from '../../../store/actions';

const GeneralTab = (props) => {

    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const [createMapformData, setCreateMapFormData] = useState({
        deviceId: deviceIpAddress,
        mapId: '',
        to: [],
        from: [],
        description: '',
        pushVlan: '',
        isUpdate: false,
    });
    console.log("createMapformData", createMapformData)

    useEffect(() => {
        if (props.EditMapData) {
            // Convert comma-separated strings to arrays
            const toArr = props.EditMapData.to ? props.EditMapData.to.split(",") : [];
            const fromArr = props.EditMapData.from ? props.EditMapData.from.split(",") : [];

            setCreateMapFormData((prevState) => ({
                ...prevState,
                deviceId: props?.deviceID || "",
                mapId: props?.EditMapData?.mapId || "",
                to: toArr,
                from: fromArr,
                description: props?.EditMapData?.description || "",
                pushVlan: props?.EditMapData?.pushVlan || "",
                isUpdate: true
            }));
        }
    }, [props.EditMapData]);


    const interfaceList = useSelector((state) => state.Interface_reducer?.interfaceData?.interfaceList);

    const interfaceNamesArray = interfaceList ? interfaceList.map((interfaceItem) => interfaceItem.name) : [];
    const fromOptions = createMapformData.from.map(item => ({ label: item, value: item }));

    useEffect(() => {
        dispatch(getInterfaceData(deviceIpAddress));
    }, []);

    const networkPortsOptions = interfaceNamesArray.filter((name) => !createMapformData?.from?.includes(name)).map((name) => ({ value: name, label: name }));

    const toolPortsOptions = interfaceNamesArray.filter((name) => !createMapformData?.to?.includes(name)).map((name) => ({ value: name, label: name }));


    const handleFormInputChange = (event) => {
        const { name, value } = event.target;
        setCreateMapFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleNetworkPortsChange = (selectedOptions) => {
        const selectedValues = selectedOptions.map((option) => option.value).join(',');
        setCreateMapFormData((prevData) => ({
            ...prevData,
            from: selectedValues,
        }));
    };


    const handleToolPortsChange = (selectedOptions) => {
        const selectedValues = selectedOptions.map((option) => option.value).join(',');
        setCreateMapFormData((prevData) => ({
            ...prevData,
            to: selectedValues
        }));
    };
    const handleCreateMap = () => {
        dispatch(setMapData(createMapformData));
        setCreateMapFormData({
            mapid: '',
            from: "",
            to: "",
            description: '',
            pushVlan: '',
        });
        props.onCloseModal();
    };

    const validationSchema = Yup.object().shape({
        mapId: Yup.string().nullable().required('Map ID is required'),
        pushVlan: Yup.number().nullable().required('Push Vlan is required').integer('Vlan must be an integer'),
        description: Yup.string().nullable().required('Description is required'),
    });

    return (
        <Formik
            initialValues={{
                mapId: "",
                networkPorts: [],
                toolPorts: [],
                description: "",
                pushVlan: "",
            }}
            validationSchema={validationSchema}
            onSubmit={handleCreateMap}

        >
            {({ isSubmitting }) => (
                <><Form >
                    <Row className="d-flex flex-column justify-content-between">
                        <Row>
                            <div className="col-2">
                                <label>Map ID</label>
                                <FloatingLabel>
                                    <Field
                                        type="text"
                                        className="form-control"
                                        name="mapId"
                                        as={Form.Control}
                                        style={{ height: '40px' }} // Adjust the height value as needed
                                        value={createMapformData.mapId}
                                        onChange={handleFormInputChange} />

                                    {/* <ErrorMessage name="mapId" component="div" className="text-danger" /> */}
                                </FloatingLabel>
                            </div>
                            <div className="col-5">
                                <label>Network Port</label>
                                <FloatingLabel>
                                    <Select
                                        isMulti
                                        placeholder="Select network ports"
                                        options={toolPortsOptions}
                                        onChange={handleNetworkPortsChange}
                                    />
                                </FloatingLabel>
                            </div>
                            <div className="col-5">
                                <label>Tool Port</label>
                                <FloatingLabel>
                                    <Select
                                        isMulti
                                        placeholder="Select tool ports"
                                        options={networkPortsOptions}
                                        onChange={handleToolPortsChange} />
                                </FloatingLabel>
                            </div>
                        </Row>
                        <Row>
                            <div className="col-12 mt-2">
                                <FloatingLabel controlId="floatingInput" label="Description">
                                    <Field
                                        as="textarea"
                                        placeholder="description"
                                        name="description"
                                        className="form-control"
                                        value={createMapformData.description}
                                        onChange={handleFormInputChange} />
                                    {/* <ErrorMessage name="description" component="div" className="text-danger" /> */}
                                </FloatingLabel>
                            </div>
                            <div className="col-12 mt-2">
                                <FloatingLabel controlId="floatingInput" label="Push Vlan">
                                    <Field type="number"
                                        placeholder="push-vlan"
                                        name="pushVlan"
                                        className="form-control"
                                        value={createMapformData.pushVlan}
                                        onChange={handleFormInputChange} as={Form.Control} />
                                    {/* <ErrorMessage name="pushVlan" component="div" className="text-danger" /> */}
                                </FloatingLabel>
                            </div>
                        </Row>
                    </Row>
                    <Row>
                        <Col>
                            <div className="d-grid gap-2 mt-2">
                                <Button variant="primary" type="submit" disabled={isSubmitting} onClick={handleCreateMap} >
                                    Create
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Form></>
            )}
        </Formik>
    );
};

export default GeneralTab;
