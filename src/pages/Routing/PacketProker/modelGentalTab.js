import React, { useEffect, useState } from 'react';
import { Row, Col, Button } from 'react-bootstrap';
import { Formik, Form, Field } from 'formik';
import Select from 'react-select';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import * as Yup from 'yup'; // Import Yup for validation
import { getInterfaceData} from "../../../store/Interfaces/action";
import { setMapData } from '../../../store/actions';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { DOMAIN, PORT_8081, PROTOCOL } from '../../../helpers/url_helper';
import axios from 'axios';
import { toast } from 'react-toastify';
const GeneralTab = (props) => {

    const dispatch = useDispatch();
    const fromArr = props.EditMapData && props.EditMapData.from ? props.EditMapData.from.split(",") : [];
    const toArr = props.EditMapData && props.EditMapData.to ? props.EditMapData.to.split(",") : [];
    const fromArrWithLabels = fromArr.map((value) => ({ value, label: value }));
    const toArrWithLabels = toArr.map((value) => ({ value, label: value }));
    const [selectedFromOptions, setSelectedFromOptions] = useState(fromArrWithLabels);
    const [selectedToOptions, setSelectedToOptions] = useState(toArrWithLabels);
    const deviceIpAddress = useParams().id;
    const isAdmin = props?.isAdmin
    const [createMapformData, setCreateMapFormData] = useState({
        deviceId: deviceIpAddress,
        mapId: '',
        description: '',
        isUpdate: false,
    });
    console.log(fromArrWithLabels)
    const [hasOtherFieldsModified, setHasOtherFieldsModified] = useState(false);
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
    var interfaceNamesArray = interfaceList ? interfaceList.map((interfaceItem) => interfaceItem?.isLicensed == true ? interfaceItem?.name : null) : [];
    interfaceNamesArray = interfaceNamesArray.filter(function (el) {
        return el != null;
    });
    var interfaceNamesArraytool = interfaceList ? interfaceList.map((interfaceItem) => (interfaceItem?.isLicensed == true || interfaceItem?.memberPorts) ? interfaceItem?.name : null) : [];
    interfaceNamesArraytool = interfaceNamesArraytool.filter(function (el) {
        return el != null;
    });
    useEffect(() => {
        dispatch(getInterfaceData(deviceIpAddress));
    }, [deviceIpAddress]);
    const networkPortsOptions = interfaceNamesArraytool?.filter((name) => !createMapformData?.from?.includes(name)).map((name) => ({ value: name, label: name }));

    const toolPortsOptions = interfaceNamesArray?.filter((name) => !createMapformData?.to?.includes(name)).map((name) => ({ value: name, label: name }));

    const handleFormInputChange = (event) => {
        const { name, value } = event.target;

        // const hasMissingField = !createMapformData.mapId || !createMapformData.from || !createMapformData.to;

        // if (hasMissingField) {
        //     setHasOtherFieldsModified(true);
        //     const missingFields = [];

        //     if (!createMapformData.mapId) {
        //         missingFields.push('Map ID');
        //     }
        //     console.log(missingFields, hasMissingField)
        //     if (missingFields.length > 0) {
        //         const errorMessage = `Please add Mandatory field${missingFields.length > 1 ? 's' : ''}: (${missingFields.join(', ')})`;
        //         toast.error(`${errorMessage}`, {
        //             autoClose: 3000,
        //         });
        //     }
        // }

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
    const handleCreateMap = () => {
        if(createMapformData.from != undefined || createMapformData.to != undefined || createMapformData.from != "" || createMapformData.to != "" || createMapformData.mapId !=""){        
            dispatch(setMapData(createMapformData))
        }
    };
    // const handleCreateMap = async (event) => {
    //     const apiUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`;
    //     if (createMapformData.from == undefined || createMapformData.to == undefined || createMapformData.from == "" || createMapformData.to == "" || createMapformData.mapId == "") {
    //         return;
    //     } else {
    //         try {
    //             const response = await axios.post(apiUrl, createMapformData);
    //             if (response.statusCode === 200) {
    //                 setTimeout(() => {
    //                     props.onCloseModal();
    //                 }, 700);
    //                 toast.success(response.message, {
    //                     autoClose: 3000,
    //                     toastId: "createMap",
    //                 });
    //             } else {
    //                 toast.error(JSON.parse(response.message).errval , {
    //                     position: toast.POSITION.TOP_RIGHT,
    //                     autoClose: 3000,
    //                     toastId: "createMapError",
    //                 });
    //             }
    //             setCreateMapFormData({
    //                 mapId: '',
    //                 from: '',
    //                 to: '',
    //                 description: '',
    //                 isUpdate: false
    //             });


    //         } catch (error) {
    //             toast.error("Something went wrong.", {
    //                 position: toast.POSITION.TOP_RIGHT,
    //                 autoClose: 3000,
    //                 toastId: "createMapError",
    //             });
    //         }
    //     }


    // };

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
                <><Form >
                    <Row className="d-flex flex-column justify-content-between">
                        <Row>
                            <div className="col-2">
                                <label>Map ID</label>
                                <FloatingLabel>
                                    <Field
                                        required
                                        type="text"
                                        className="form-control"
                                        name="mapId"
                                        as={Form.Control}
                                        style={{ height: '40px' }} // Adjust the height value as needed
                                        value={createMapformData.mapId}
                                        readOnly={props?.EditMapData !== null}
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
                                        required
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
                                        onChange={handleToolPortsChange}
                                        required
                                    />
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
                                    <div className="mt-2 float-right" style={{ float: "right", right: "24px" }}>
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
