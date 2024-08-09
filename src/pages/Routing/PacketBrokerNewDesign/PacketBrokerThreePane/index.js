import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { Input, Button, TabContent, TabPane, Card, CardBody} from 'reactstrap';
import { isEmpty } from 'lodash';
import CanvasIndex from './CanvasPane/index';
import 'react-toastify/dist/ReactToastify.css';
import { useAdvancedPacketBroker } from './Context/Context';
import InterfaceList from './InterfacePane/index';
import MapsnRuleOverview from './MapsnRuleOverview/index';
import MapConfiguration from './ConfigPane/MapConfig/mapTab';
import './Error/errorHandler';
const AdvancedPacketBroker = () => {
    const { deviceId ,IndexTab , setIndexTab } = useAdvancedPacketBroker();
    const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);
    const IndexToggle = (tab) => {
        if (IndexTab !== tab) {
            setIndexTab(tab);
        }
    };
    const mapList = useSelector(state => state.PacketProker_reducer?.mapList);
    const user = useSelector(state => state.Profile.user);
    const usersDataList = useSelector(state => state.Users.usersDataList);
    const { mapCount, fromCount, toCount } = useMemo(() => {
        const mapCount = mapList?.length || 0;
        const fromCount = mapList?.reduce((acc, map) => acc + (map.from ? map.from.split(',').length : 0), 0) || 0;
        const toCount = mapList?.reduce((acc, map) => acc + (map.to ? map.to.split(',').length : 0), 0) || 0;
        return { mapCount, fromCount, toCount };
    }, [mapList]);

    useEffect(() => {
        const handleResize = () => {
            setIsSmallScreen(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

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
                    </div>
                    <div className='hstack gap-2 justify-content-center align-items-center' style={{width: '25vw'}}>
                        <span className='text-start'><strong>Total Map : {mapCount}</strong></span>
                        <Button
                            color="primary"
                            size="sm"
                            onClick={() => IndexToggle(IndexTab === "1" ? "2" : "1")}
                        >
                            {IndexTab === "1" ? "Config" : "Maps"}
                        </Button>
                    </div>
                </div>


                <div className='gap-1 panelcontroller' style={{ display: 'flex', flexDirection: 'row' }}>
                    {Admin && IndexTab !== "2" && (
                        <div style={{ width: '10vw', userSelect: 'none' }}>
                            <div className=' interfacelistpanel'>
                                <InterfaceList />
                            </div>
                        </div>
                    )}
                    <div style={{ flex: 1, userSelect: 'none' }}>
                        <TabContent activeTab={IndexTab}>
                            <TabPane tabId="1" id="developers">
                                
                                    <div style={{ display: 'flex', flexDirection: 'row' }}>
                                        <div style={{flex: 1}}>
                                            <CanvasIndex />
                                        </div>
                                        <div style={{ width: '25vw'}}>
                                            <MapsnRuleOverview />
                                        </div>
                                    </div>
                               
                            </TabPane>
                            <TabPane tabId="2" id="designers">
                                <Card>
                                    <CardBody className='p-1'>
                                        <div className="card border shadow-none mb-lg-0">
                                            <MapConfiguration />
                                        </div>
                                    </CardBody>
                                </Card>
                            </TabPane>
                        </TabContent>
                    </div>
                </div>
                
                {isSmallScreen && <div style={{ marginTop: '10px' }}></div>}
            </div>
        </React.Fragment>
    );
};

export default AdvancedPacketBroker;