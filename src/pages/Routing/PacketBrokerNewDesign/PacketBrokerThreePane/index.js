import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { Modal, ModalBody, Button, ModalHeader } from 'reactstrap';
import { isEmpty } from 'lodash';
import { Link } from 'react-router-dom';
import CanvasIndex from './CanvasPane/index';
import CanvasIndexOcteontx from './CanvasPane/indexig';
import 'react-toastify/dist/ReactToastify.css';
import { useAdvancedPacketBroker } from './Context/Context';
import InterfaceList from './InterfacePane/index';
import DashboardOverview from './DashboardOverview/index';
import MapConfiguration from './ConfigPane/MapConfig/mapTab';
import MapSearch from './MapSearch/index';
import './Error/errorHandler';
import { MdFitScreen } from "react-icons/md";

const MIN_WIDTH = 1200;
const MIN_HEIGHT = 500;

const AdvancedPacketBroker = () => {
    document.title = "MV-NMS | Dashboard";
    const { selectedDeviceOSVersion, deviceId, ConfigModal, setConfigModal, setEditMap, setEditRuleData } = useAdvancedPacketBroker();
    const [isSmallScreen, setIsSmallScreen] = useState(false);
    const [shouldFitView, setShouldFitView] = useState(false);
    const [shouldIncreaseWidth, setShouldIncreaseWidth] = useState(false);
    const [shouldDecreaseWidth, setShouldDecreaseWidth] = useState(false);
    const [refreshDND, setRefreshDND] = useState(false);
    const user = useSelector(state => state.Profile.user);
    const usersDataList = useSelector(state => state.Users.usersDataList);
    const handleResize = useCallback(() => {
        const width = Math.max(window.innerWidth, MIN_WIDTH);
        const height = Math.max(window.innerHeight, MIN_HEIGHT);
        document.body.style.minWidth = `${MIN_WIDTH}px`;
        document.body.style.minHeight = `${MIN_HEIGHT}px`;
        setIsSmallScreen(width < MIN_WIDTH || height < MIN_HEIGHT);
    }, []);

    useEffect(() => {
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [handleResize]);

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

    const RefreshDND = useCallback(() => {
        setRefreshDND(true);
    }, [deviceId]);

    return (
        <React.Fragment>
            <div className='page-content' >
                <div className="hstack bg-light mb-2  rounded">
                    <div className='text-center' style={{ width: '12vw', userSelect: 'none' }}>
                        {/* <div className="text-muted fs-6">IP : {deviceId}</div> */}
                    </div>
                    <div className=" p-1 px-2" style={{ flex: 1, userSelect: 'none' }}>
                        <MapSearch />
                    </div>
                    <div className='hstack gap-2 justify-content-center align-items-center' style={{ width: '25vw' }}>
                        <Button color="primary" className="btn-icon" onClick={triggerFitView} style={{
                            borderRadius: '25px',
                            height: '32px',
                            width: '40px',
                            border: 'none',
                            padding: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: '#e6f3ff',
                            border: '1px solid #0d6efd',
                            color: '#0d6efd'
                        }}>
                            <MdFitScreen style={{ color: '#0d6efd' }} />
                        </Button>
                        <Button color="primary" className="btn-icon" onClick={RefreshDND} style={{
                            borderRadius: '25px',
                            height: '32px',
                            width: '40px',
                            border: 'none',
                            padding: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: '#e6f3ff',
                            border: '1px solid #0d6efd',
                            color: '#0d6efd'
                        }}>
                            <i className="ri-refresh-line" style={{ color: '#0d6efd' }}></i>
                        </Button>
                    </div>
                </div>
                <div >
                    <div style={{ display: 'flex', flexDirection: 'row' }}>
                        {Admin && (
                            <div style={{ width: '12vw', userSelect: 'none' }}>
                                <div className=' interfacelistpanel'>
                                    <InterfaceList />
                                </div>
                            </div>
                        )}
                        <div style={{ flex: 1 }}>

                            {(selectedDeviceOSVersion === "OCTEONTX") ? <>
                                <CanvasIndexOcteontx
                                    shouldFitView={shouldFitView}
                                    onFitViewComplete={() => setShouldFitView(false)}
                                    shouldIncreaseWidth={shouldIncreaseWidth}
                                    onIncreaseWidthComplete={() => setShouldIncreaseWidth(false)}
                                    shouldDecreaseWidth={shouldDecreaseWidth}
                                    onDecreaseWidthComplete={() => setShouldDecreaseWidth(false)}
                                    refreshDND={refreshDND}
                                    onRefreshDND={() => setRefreshDND(false)}
                                />
                            </>
                                :
                                <CanvasIndex
                                    shouldFitView={shouldFitView}
                                    onFitViewComplete={() => setShouldFitView(false)}
                                    shouldIncreaseWidth={shouldIncreaseWidth}
                                    onIncreaseWidthComplete={() => setShouldIncreaseWidth(false)}
                                    shouldDecreaseWidth={shouldDecreaseWidth}
                                    onDecreaseWidthComplete={() => setShouldDecreaseWidth(false)}
                                    refreshDND={refreshDND}
                                    onRefreshDND={() => setRefreshDND(false)}
                                />}
                        </div>
                        <div style={{ width: '25vw' }}>
                            <DashboardOverview />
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
            </div>
        </React.Fragment>
    );
};

export default AdvancedPacketBroker;