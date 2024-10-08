import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { Modal, ModalBody, Button , ModalHeader } from 'reactstrap';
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
import { MdFitScreen } from "react-icons/md";
const AdvancedPacketBroker = () => {
    const { deviceId, ConfigModal, setConfigModal, setEditMap, setEditRuleData } = useAdvancedPacketBroker();
    const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 1000 || window.innerHeight < 500);
    const [shouldFitView, setShouldFitView] = useState(false);
    const [shouldIncreaseWidth, setShouldIncreaseWidth] = useState(false);
    const [shouldDecreaseWidth, setShouldDecreaseWidth] = useState(false);
    const [refreshDND, setRefreshDND] = useState(false);
    const user = useSelector(state => state.Profile.user);
    const usersDataList = useSelector(state => state.Users.usersDataList);

    const handleResize = useCallback(() => {
        setIsSmallScreen(window.innerWidth < 768);
    }, []);

    useEffect(() => {
        const handleResize = () => {
            setIsSmallScreen(window.innerWidth < 1200 || window.innerHeight < 500);
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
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
    const triggerFitView = useCallback(() => {
        setShouldFitView(true);
    }, []);
    const triggerIncreaseWidth = useCallback(() => {
        setShouldIncreaseWidth(true);
    }, []);
    const triggerDecreaseWidth = useCallback(() => {
        setShouldDecreaseWidth(true);
    }, []);
    const RefreshDND = useCallback(() => {
        setRefreshDND(true);
    }, [deviceId]);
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
                        <Button outline color="primary" className="btn-icon" onClick={triggerFitView}>
                           <MdFitScreen/>
                        </Button>
                        {/* <Button color="light" className="btn-icon" onClick={triggerIncreaseWidth}>
                            <i className="ri-add-line"></i>
                        </Button>
                        <Button color="light" className="btn-icon" onClick={triggerDecreaseWidth}>
                            <i className="ri-subtract-line"></i>
                        </Button> */}
                        <Button outline color="primary" className="btn-icon" onClick={RefreshDND}>
                            <i className="ri-refresh-line"></i>
                        </Button>

                    </div>
                </div>


                <div className='gap-1 panelcontroller' style={{ display: 'flex', flexDirection: 'row' }}>
                    {Admin && (
                        <div style={{ width: '10vw', userSelect: 'none' }}>
                            <div className=' interfacelistpanel'>
                                <InterfaceList />
                            </div>
                        </div>
                    )}
                    <div style={{ flex: 1, userSelect: 'none' }}>
                        <div style={{ display: 'flex', flexDirection: 'row' }}>
                            <div style={{ flex: 1 }}>
                                <CanvasIndex
                                    shouldFitView={shouldFitView}
                                    onFitViewComplete={() => setShouldFitView(false)}
                                    shouldIncreaseWidth={shouldIncreaseWidth}
                                    onIncreaseWidthComplete={() => setShouldIncreaseWidth(false)}
                                    shouldDecreaseWidth={shouldDecreaseWidth}
                                    onDecreaseWidthComplete={() => setShouldDecreaseWidth(false)}
                                    refreshDND={refreshDND}
                                    onRefreshDND={() => setRefreshDND(false)}
                                />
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
                        setEditMap(null);
                        setEditRuleData(null);
                    }}
                >
                    <ModalHeader
                        toggle={() => {
                            setConfigModal(false);
                            setEditMap(null);
                            setEditRuleData(null);
                        }}
                        className="d-flex justify-content-between align-items-center"
                    >
                        <div></div>
                    </ModalHeader>
                    <ModalBody>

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