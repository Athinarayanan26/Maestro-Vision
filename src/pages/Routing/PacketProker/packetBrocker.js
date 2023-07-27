import React, { useState, useEffect } from 'react';
import { FaEdit } from 'react-icons/fa';
import { useSelector, useDispatch } from "react-redux";
import { useParams } from 'react-router-dom';
import { deleteMapData, getInterfacesData } from '../../../store/PacketProker/action';
import DynamicFilterModal from './PacketBrockerModal';
import { toast, ToastContainer } from "react-toastify";
import { getUserData } from "../../../store/user/action";
import { isEmpty } from "lodash";

const PocketBrockerMaplist = () => {
    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const [showModal, setShowModal] = useState(false);
    const [editMap, setEditMap] = useState(null);
    const [showFilterCriteria, setShowFilterCriteria] = useState(false);
    const CreateMapMessage = useSelector((state) => state?.PacketProker_reducer?.mapCreationResponse);
    const [userId, setUserId] = useState("");
    const [userName, setUserName] = useState("");
    const [role, setRole] = useState("");
    const openModal = () => {
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
    };
    useEffect(() => {
        dispatch(getUserData());
    }, []);
    useEffect(() => {
        dispatch(getInterfacesData(deviceIpAddress));
    }, [CreateMapMessage]);

    const PacketProkerMapList = useSelector((state) => state?.PacketProker_reducer?.coOrdinateDataSet);

    const handleCreateMap = (data) => {
        setShowFilterCriteria(false);
        setEditMap(null)
        openModal();
    };

    const handleEditMap = (MapData) => {
        setShowFilterCriteria(true);
        setEditMap(MapData)
        openModal();
    };


    const handleDeleteMap = (mapId) => {
        dispatch(deleteMapData({ mapId: mapId, deviceId: deviceIpAddress }));
        let timerId;
        if (!timerId) {
            timerId = setTimeout(() => {
                dispatch(getInterfacesData(deviceIpAddress));
                timerId = null;
            }, 2000);
        }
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
        <><ToastContainer autoClose={false} />
            <div className="">
                <div className='row flex justify-content-end'>
                    {isAdmin && (
                        <button
                            id='create-map'
                            onClick={handleCreateMap}
                            className='btn btn-success create-map-btn '
                            style={{ width: "8%", right: "4%" }}
                        >
                            <i class="ri-pin-distance-fill" style={{ marginRight: '7px' }}></i>Create Map
                        </button>
                    )}
                </div>
                <div className="card-containers">
                    {PacketProkerMapList?.map((cardData, index) => (
                        <div key={index} className='row card card-margin mt-5'>

                            <div className="card-header no-border d-flex justify-content-between">
                                <p className="card-text">Map ID: {cardData.mapId}</p>
                                {isAdmin && (
                                    <div className='d-flex justify-content-end gap-2'>
                                        <button

                                            className="btn btn-primary btn-sm rounded-circle"
                                            onClick={() => handleEditMap(cardData)}
                                        >
                                            <FaEdit />
                                        </button>

                                        <button onClick={(event) => handleDeleteMap(cardData.mapId, event)} className='btn btn-danger btn-sm rounded-circle '>
                                            <i class="ri-delete-bin-3-fill" style={{ marginRight: '1px', }}></i>
                                        </button>
                                    </div>
                                )}
                            </div>
                            <div className="card-body">

                                <p className="card-text">
                                    Network Ports
                                    {cardData.from.split(',').map((item, index) => (
                                        <span key={index} className="from-item">
                                            {index > 0 && ','} {item.trim()} {/* Use .trim() to remove any leading/trailing whitespaces */}
                                        </span>
                                    ))}
                                </p>

                                <p className="card-text">
                                    Tool Ports:
                                    {cardData.to.split(',').map((item, index) => (
                                        <span key={index} className="to-item">
                                            {index > 0 && ','} {item.trim()} {/* Use .trim() to remove any leading/trailing whitespaces */}
                                        </span>
                                    ))}
                                </p>

                                <p className="card-text">Push VLAN: {cardData.pushVlan}</p>
                                <p className="card-text">
                                    Description :{cardData.description}

                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                {showModal && <DynamicFilterModal showModal={showModal} closeModal={closeModal} buttonId="create-map" MapData={editMap} showFilterCriteria={showFilterCriteria} />}
            </div></>
    );
};
export default PocketBrockerMaplist;