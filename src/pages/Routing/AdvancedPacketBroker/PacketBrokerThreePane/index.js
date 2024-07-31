import React, { useState, useMemo, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Input } from 'reactstrap';
import { Card } from 'reactstrap';
import { isEmpty } from 'lodash';
import InterfaceIndex from './InterfacePane/index';
import CanvasIndex from './CanvasPane/index';
import ConfigPane from './ConfigPane/index';
import { Button } from 'reactstrap';
import { ToastContainer } from 'react-toastify';
import { TbLayoutSidebarRightCollapseFilled } from "react-icons/tb";
import { TbLayoutSidebarLeftCollapseFilled } from "react-icons/tb";
import 'react-toastify/dist/ReactToastify.css';
import { useAdvancedPacketBroker } from './Context/Context';
const AdvancedPacketBroker = () => {
    const { deviceId, setIsAdmin, EditMap, collapseConfigPane, setCollapseConfigPane } = useAdvancedPacketBroker();
    const mapList = useSelector((state) => state.PacketProker_reducer?.mapList);
    const mapInfo = useMemo(() => {
        if (!Array.isArray(mapList)) {
            console.error('mapList is not an array:', mapList);
            return [];
        }
        return mapList.map(map => ({
            mapId: map.mapId,
            from: map.from,
            to: map.to
        }));
    }, [mapList]);
    const mapCount = mapList?.length || 0;
    const fromCount = mapList?.reduce((acc, map) => acc + (map.from ? map.from.split(',').length : 0), 0) || 0;
    const toCount = mapList?.reduce((acc, map) => acc + (map.to ? map.to.split(',').length : 0), 0) || 0;
    const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);
    useEffect(() => {
        const handleResize = () => {
            setIsSmallScreen(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    const { user } = useSelector((state) => ({
        user: state.Profile.user,
        success: state.Profile.success,
        error: state.Profile.error,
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
    const sessionUsername = sessionstoragedata.username;
    const currentUser = usersDataList.find(
        (user) => user.username === sessionUsername
    );
    const Admin = currentUser && currentUser.roles.includes("ROLE_ADMIN");
    return (
        <React.Fragment>
            <div className='page-content gap-1 ' style={{ marginTop: '-10px' }}>
                <div className="hstack bg-light mb-2  rounded">
                    <div className='text-center' style={{ width: '10vw', userSelect: 'none' }}>
                        <div className="text-muted fs-6">IP : {deviceId}</div>
                    </div>
                    <div className=" p-1 px-2" style={{ flex: 1, userSelect: 'none' }}>
                        <div className="d-flex justify-content-between headerpanelmap">
                            <div className="text-left d-none d-md-block" style={{ flex: 1 }}>
                                <strong className='toolheadingconfig'>Network Ports : {fromCount}</strong>
                            </div>
                            <div className="text-center d-none d-md-block" style={{ flex: 1 }}>
                                <strong className='toolheadingconfig'>Dynamic Filter : {mapCount}</strong>
                            </div>
                            <div className="text-right d-none d-md-block" style={{ flex: 1, textAlign: 'right' }}>
                                <strong className='toolheadingconfig' style={{ flex: 1, textAlign: 'right' }}>Tool Ports : {toCount}</strong>
                            </div>
                        </div>
                        {/* <h5>
                            Total Maps: {mapCount}
                        </h5> */}

                    </div>

                    <div style={{ userSelect: 'none' }}>
                        <div className='text-end gap-2 p-1' >
                            <Button outline className="btn-icon" onClick={() => setCollapseConfigPane(!collapseConfigPane)}> {collapseConfigPane ? <TbLayoutSidebarRightCollapseFilled /> : <TbLayoutSidebarLeftCollapseFilled />} </Button>
                        </div>
                    </div>
                </div>
                <div className='gap-1 panelcontroller' style={{ display: 'flex', marginBottom: '5px', marginTop: '-10px', flexDirection: isSmallScreen ? 'column' : 'row' }}>
                    {Admin && (
                        <div style={{ width: isSmallScreen ? '100%' : '10vw', userSelect: 'none' }}>
                            <Card className='h-100 interfacelistpanel'>
                                <InterfaceIndex />
                            </Card>
                        </div>
                    )}
                    <div style={{ flex: 1, userSelect: 'none' }}>
                        <Card className='h-100'>
                            <CanvasIndex />
                        </Card>
                    </div>

                    {collapseConfigPane ? (<>
                        {/* <i class="ri-close-circle-line"></i> */}
                        <div className=''>
                            {/* mapconfigpanel */}
                            <Card className='h-100 '>
                                {/* mapconfigpanelinner */}
                                <ConfigPane />
                            </Card>
                        </div></>
                    ) : (
                        <div style={{ display: 'block', width: '25vw' }}>
                            <ConfigPane />
                        </div>
                    )}
                </div>
                {isSmallScreen && <div style={{ marginTop: '10px' }}></div>}
            </div>
        </React.Fragment>

    );
};

export default AdvancedPacketBroker;