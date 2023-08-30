import React, { useEffect, useState } from 'react';
import { Row, Col, Button } from 'react-bootstrap';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import Select from 'react-select';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import * as Yup from 'yup'; // Import Yup for validation
import { getInterfaceData } from "../../../store/Interfaces/action";
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getInterfacesData, setMapData } from '../../../store/actions';
import { isEmpty } from "lodash";
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';

const GeneralTab = (props) => {

    const dispatch = useDispatch();
    const fromArr = props.EditMapData && props.EditMapData.from ? props.EditMapData.from.split(",") : [];
    const toArr = props.EditMapData && props.EditMapData.to ? props.EditMapData.to.split(",") : [];
    const fromArrWithLabels = fromArr.map((value) => ({ value, label: value }));
    const toArrWithLabels = toArr.map((value) => ({ value, label: value }));
    const [selectedFromOptions, setSelectedFromOptions] = useState(fromArrWithLabels);
    const [selectedToOptions, setSelectedToOptions] = useState(toArrWithLabels);
    const deviceIpAddress = useParams().id;

    const [createMapformData, setCreateMapFormData] = useState({
        deviceId: deviceIpAddress,
        mapId: '',
        description: '',
        isUpdate: false,
    });



    useEffect(() => {
        if (props?.EditMapData) {
            setCreateMapFormData((prevState) => ({
                ...prevState,
                mapId: props?.EditMapData?.mapId || "",
                from: props?.EditMapData?.from || "",
                to: props?.EditMapData?.to || "",
                description: props?.EditMapData?.description || "",
                isUpdate: props?.EditMapData?.mapId ? true : false
            }));
        }
    }, [props.EditMapData]);

    let interfaceList = useSelector((state) => {
        const interfaceData = state?.Interface_reducer?.interfaceData;
        const combinedList = [
            ...(interfaceData?.interfaceList || []),
            ...(interfaceData?.portChannelDTOList || [])
        ];
        return combinedList;
    });

    // let interfaceList = useSelector((state) => state?.Interface_reducer?.interfaceData?.interfaceList);

    //    interfaceList = interfaceList?.concat(useSelector((state) => state.Interface_reducer?.interfaceData?.portChannelDTOList));

    const interfaceNamesArray = interfaceList
        ? interfaceList.map((interfaceItem) => ({
            name: interfaceItem?.name,
            operationStatus: interfaceItem?.operationStatus,
        }))
        : [];

    const { user } = useSelector(state => ({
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
        }
    }, [user]);

    useEffect(() => {
        dispatch(getInterfaceData(deviceIpAddress));
    }, [deviceIpAddress]);
    console.log(interfaceNamesArray)
    const networkPortsOptions = interfaceNamesArray
        .filter(({ name }) => !createMapformData?.from?.includes(name))
        .map(({ name, operationStatus }) => ({
            value: name,
            label: (
                <>
                    {name}{' '}
                    {operationStatus?.toLowerCase() === 'up' ? (
                        <FaArrowUp style={{ color: 'green' }} />
                    ) : operationStatus?.toLowerCase() === 'down' ? (
                        <FaArrowDown style={{ color: 'red' }} />
                    ) : null}
                </>
            ),
        }));

    const toolPortsOptions = interfaceNamesArray
        .filter(({ name }) => !createMapformData?.to?.includes(name))
        .map(({ name, operationStatus }) => ({
            value: name,
            label: (
                <>
                    {name}{' '}
                    {operationStatus?.toLowerCase() === 'up' ? (
                        <FaArrowUp style={{ color: 'green' }} />
                    ) : operationStatus?.toLowerCase() === 'down' ? (
                        <FaArrowDown style={{ color: 'red' }} />
                    ) : null}
                </>
            ),
        }));


    const handleFormInputChange = (event) => {
        const { name, value } = event.target;
        setCreateMapFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };



    const handleNetworkPortsChange = (selectedOptions) => {
        setSelectedFromOptions(selectedOptions)
        const selectedValues = selectedOptions?.map((option) => option.value).join(',');
        setCreateMapFormData((prevData) => ({
            ...prevData,
            from: selectedValues,
        }));
    };


    const handleToolPortsChange = (selectedOptions) => {
        setSelectedToOptions(selectedOptions)
        const selectedValues = selectedOptions.map((option) => option.value).join(',');
        setCreateMapFormData((prevData) => ({
            ...prevData,
            to: selectedValues
        }));
    };
    const mapIdValidationData = useSelector((state) => state?.PacketProker_reducer?.coOrdinateDataSet.map((mapid) => (mapid.mapId)));
    const InputMapId = createMapformData?.mapId
    const isMapIdValid = mapIdValidationData.includes(InputMapId);

    const handleCreateMap = (event) => {

        dispatch(setMapData(createMapformData));
        setCreateMapFormData({
            mapId: '',
            from: '',
            to: '',
            description: '',
            isUpdate: false
        });
        props.onCloseModal();

    };
    const validationSchema = Yup.object().shape({
        mapId: Yup.string().nullable().required('Map ID is required'),
        description: Yup.string().nullable().required('Description is required'),
    });
    const { usersDataList } = useSelector((state) => ({
        usersDataList: state.Users.usersDataList,
    }));


    const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
    const sessionUsername = sessionstoragedata.username
    const currentUser = usersDataList.find((user) => user.username === sessionUsername);
    const isAdmin = currentUser && currentUser.roles.includes("ROLE_ADMIN");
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
                                        value={selectedFromOptions}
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
                                        value={selectedToOptions}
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

                        </Row>
                    </Row>
                    <Row>
                        <Col>
                            <>
                                {isAdmin && (
                                    <div className="d-grid gap-2 mt-2">
                                        <Button variant="primary" type="submit" disabled={isSubmitting} onClick={handleCreateMap} >
                                            {props.EditMapData ? 'Update' : 'Create'}
                                        </Button>
                                    </div>
                                )}
                            </>
                        </Col>
                    </Row>
                </Form></>
            )}
        </Formik>
    );
};

export default GeneralTab;