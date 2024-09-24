import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import {  Modal, ModalBody } from 'reactstrap';
import { isEmpty } from 'lodash';
import { Link } from 'react-router-dom';
import CanvasIndex from './CanvasPane/index';
import 'react-toastify/dist/ReactToastify.css';
import { useAdvancedPacketBroker } from './Context/Context';
import InterfaceList from './InterfacePane/index';
import DashboardOverview from './DashboardOverview/index';
import MapConfiguration from './ConfigPane/MapConfig/mapTab';
import MapSearch from './MapSearch/index';
import './Error/errorHandler';

const AdvancedPacketBroker = () => {
    const { deviceId, ConfigModal, setConfigModal, setConfTab } = useAdvancedPacketBroker();
    const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);
    const user = useSelector(state => state.Profile.user);
    const usersDataList = useSelector(state => state.Users.usersDataList);

    const handleResize = useCallback(() => {
        setIsSmallScreen(window.innerWidth < 768);
    }, []);

    useEffect(() => {
        const observerCallback = (entries) => {
            window.requestAnimationFrame(() => {
                if (!Array.isArray(entries) || !entries.length) {
                    return;
                }
                handleResize();
            });
        };
        const resizeObserver = new ResizeObserver(observerCallback);
        resizeObserver.observe(document.body);

        return () => {
            resizeObserver.disconnect();
        };
    }, [handleResize]);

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

    const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
    const sessionUsername = sessionstoragedata.username;
    const currentUser = usersDataList.find(
        (user) => user.username === sessionUsername
    );
    const Admin = currentUser && currentUser.roles.includes("ROLE_ADMIN");

    return (
        <React.Fragment>
            <div className='page-content' >
                <div className="hstack bg-light mb-2  rounded">
                    <div className='text-center' style={{ width: '10vw', userSelect: 'none' }}>
                        <div className="text-muted fs-6">IP : {deviceId}</div>
                    </div>
                    <div className=" p-1 px-2" style={{ flex: 1, userSelect: 'none' }}>
                        <MapSearch />
                    </div>
                    <div className='hstack gap-2 justify-content-center align-items-center' style={{ width: '25vw' }}>
                    </div>
                </div>


                <div className='gap-1 panelcontroller' style={{ display: 'flex', flexDirection: 'row' }}>
                    {Admin  && (
                        <div style={{ width: '10vw', userSelect: 'none' }}>
                            <div className=' interfacelistpanel'>
                                <InterfaceList />
                            </div>
                        </div>
                    )}
                    <div style={{ flex: 1, userSelect: 'none' }}>
                        <div style={{ display: 'flex', flexDirection: 'row' }}>
                            <div style={{ flex: 1 }}>
                                <CanvasIndex />
                            </div>
                            <div style={{ width: '25vw' }}>
                                <DashboardOverview />
                            </div>
                        </div>
                    </div>
                </div>
                <Modal
                    size="xl"
                    isOpen={ConfigModal}
                    toggle={() => {
                        setConfigModal(!ConfigModal);
                    }}
                >
                    <ModalBody>
                        <Link to='#'
                            color="light"
                            onClick={() => {
                                setConfigModal(false);
                                setConfTab("MapConfig");
                            }}
                            className="btn btn-link link-success fw-medium"
                        ><i className="ri-close-line me-1 align-middle" />
                            Close
                        </Link>
                        <div className="card border shadow-none mb-lg-0">
                         <MapConfiguration />
                        </div>
                    </ModalBody>

                </Modal>
                {isSmallScreen && <div style={{ marginTop: '10px' }}></div>}
            </div>
        </React.Fragment>
    );
};

export default AdvancedPacketBroker;