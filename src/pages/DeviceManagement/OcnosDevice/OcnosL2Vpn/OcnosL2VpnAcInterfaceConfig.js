import React, { useState, useEffect } from 'react';
import { useSelector } from "react-redux";
import { isEmpty } from "lodash";
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Loader } from 'feather-icons-react/build/IconComponents';
import { ENVIRONMENT_URL } from '../../../../helpers/url_helper';
import Select from "react-select";
import { Field } from 'formik';

const OcnosL2VpnAcInterfaceConfig = (props) => {

    const deviceIpAddress = useParams().id;

    const [isLoading, setIsLoading] = useState(false);
    const [peerList, setPeerList] = useState([]);
    const [editingIndex, setEditingIndex] = useState(-1);
    const [add, setAdd] = useState(false);



    // const serviceTemplateOptions = serviceTemplates?.map(item => ({ value: item.name, label: item.name }));

    // const interfaceOptions = interfaceDataSet?.map(item => ({ value: item.name, label: item.name }));



    const handleCancel = (index) => {
        if (index === editingIndex) {
           // resetEditing();
            setEditingIndex(-1);

        }
        setAdd(false)
    };

    // useEffect(() => {
    //     const requestBody = {
    //         deviceId: deviceIpAddress
    //     };
    //     axios.post(`http://localhost:8081/device/ocnos/service-template/list`, requestBody
    //     )
    //         .then(response => {
    //             // Update the state with the received service templates
    //             setServiceTemplates(response);
    //         })
    //         .catch(error => {
    //             // Handle errors here
    //             console.error('Error:', error);
    //         });

    //     dispatch(getInterfaceData(deviceIpAddress));
    // }, [deviceIpAddress]);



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
        }
    }, [user]);

    const { usersDataList } = useSelector((state) => ({
        usersDataList: state.Users.usersDataList,
    }));
    const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));

    const sessionUsername = sessionstoragedata.username

    const currentUser = usersDataList.find((user) => user.username === sessionUsername);

    const isAdmin = currentUser && currentUser.roles.includes("ROLE_ADMIN");
  

    return (

        <>
            {/* <table className="table align-middle table-nowrap table-bordered">
                <thead className="table-light table-responsive" style={{ position: "sticky", top: 0, zIndex: 1 }}>
                    <tr className="text-center table-responsive">
                        <th >Interface</th>
                        <th>Service Template</th>
                        <th >Action</th>
                    </tr>
                </thead>
                <tbody className="text-center">
                    {interfaceData.map((rowData, index) => (
                        <tr key={index}>
                            <td>
                                <Select
                                    options={interfaceOptions}
                                    classNamePrefix="select"
                                    className="dropdown-select"
                                    placeholder="Select AC Interfaces"
                                    value={rowData.Interface}
                                    onChange={(selectedOptions) => {
                                        const newData = [...interfaceData];
                                        newData[index].Interface = selectedOptions;
                                        setInterfaceData(newData);
                                    }}
                                />
                            </td>
                            <td>
                                <Select
                                    options={serviceTemplateOptions}
                                    classNamePrefix="select"
                                    className="dropdown-select"
                                    placeholder="Select Service Template"
                                    value={rowData.serviceTemplate}
                                    onChange={(selectedOption) => {
                                        const newData = [...interfaceData];
                                        newData[index].serviceTemplate = selectedOption;
                                        setInterfaceData(newData);
                                    }}
                                />
                            </td>
                            <td>
                                <div className="d-flex justify-content-center">
                                    <button
                                        className='btn btn-danger ms-2'
                                        disabled={isLoading}
                                        onClick={() => handleRemoveRow(index)}
                                    >
                                        {isLoading ? null : <i className="ri-close-circle-line" style={{ fontSize: "15px" }}></i>}
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table> */}


        </>
    );
};

export default OcnosL2VpnAcInterfaceConfig;
