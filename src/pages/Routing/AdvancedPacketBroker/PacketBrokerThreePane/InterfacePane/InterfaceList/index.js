import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import SimpleBar from "simplebar-react";
import { getInterfaceData } from "../../../../../../store/Interfaces/action";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { ReactComponent as InterfaceSVG } from "../../../../../../assets/images/packetbroker/interfaces.svg";
import { ReactComponent as FilterSVG } from "../../../../../../assets/images/packetbroker/filter.svg";
import { ReactComponent as SFPSVG } from "../../../../../../assets/images/packetbroker/sfp.svg";
import { ReactComponent as Blue } from '../../../../../../assets/images/packetbroker/blue.svg';
import Port from '../../../../../../assets/images/packetbroker/ethernet.png';
import { Input, Button } from "reactstrap";

const InterfaceList = React.memo(function InterfaceList({ searchTerm, handleBackClick }) {
    const { allNodes, deviceId , removeInterfaceDuplicates} = useAdvancedPacketBroker();
    const [selectedItem, setSelectedItem] = useState(null);
    const [search, setSearch] = useState(searchTerm);
    const dispatch = useDispatch();
    const deviceID = useMemo(() => deviceId, []);

    const { interfaceData, portChannelData } = useSelector((state) => ({
        interfaceData: state.Interface_reducer.interfaceData?.interfaceList,
        portChannelData: state.Interface_reducer.interfaceData?.portChannelDTOList,
    }), shallowEqual);

    const nodeLabels = useMemo(() => {
        const labels = [];
        if (!Array.isArray(allNodes)) {
            return labels; 
        }
        const stack = [...allNodes];
        while (stack.length) {
            const current = stack.pop();
            if (current && typeof current === 'object') {
                if (current.label) {
                    labels.push(current.label);
                }
                Object.values(current).forEach(value => {
                    if (typeof value === 'object') {
                        stack.push(value);
                    }
                });
            }
        }
        return labels;
    }, [allNodes]);

    const onDragStart = useCallback((event, iface) => {
        const interfaceData = JSON.stringify(iface);
        event.dataTransfer.setData('application/reactflow', interfaceData);
        event.dataTransfer.effectAllowed = 'move';
    }, []);

    useEffect(() => {
        dispatch(getInterfaceData(deviceID));
    }, [deviceID, dispatch]);


    const handleSelect = useCallback((item) => {
        setSelectedItem(item);
    }, []);

    const filteredInterfaces = useMemo(() => {
        const licensedInterfaces = interfaceData?.filter(iface => iface.isLicensed) || [];
        const unlicensedInterfaces = interfaceData?.filter(iface => !iface.isLicensed) || [];
        const portChannels = portChannelData || [];
        let interfaces = [...licensedInterfaces, ...portChannels, ...unlicensedInterfaces].filter(iface =>
            iface?.name?.toLowerCase().includes(search?.toLowerCase())
        );
        if (removeInterfaceDuplicates) {
            interfaces = interfaces.filter(iface => !nodeLabels.includes(iface.name));
        }
        return interfaces;
    }, [interfaceData, portChannelData, search, removeInterfaceDuplicates, nodeLabels]);

    const renderInterface = useCallback((iface) => {
        const { name, isLicensed } = iface;
        const isSmallScreen = window.innerWidth < 768;
        const displayName = isSmallScreen
            ? name.toLowerCase().includes('ethernet')
                ? `eth${name.match(/\d+/)}`
                : name.toLowerCase().includes('portchannel')
                    ? `port${name.match(/\d+/)}`
                    : name
            : name;
        const className = name.toLowerCase().startsWith('port')
            ? `interfacepanellist bg-white border p-1 px-2 rounded`
            : isLicensed
                ? `interfacepanellist bg-white border p-1 px-2 rounded ${selectedItem === name ? 'border-primary' : ''}`
                : `interfacepanellist bg-light border p-1 px-2 rounded`;
        const draggable = name.toLowerCase().startsWith('port') || isLicensed;
        const cursorStyle = draggable ? 'move' : 'not-allowed';
        return (
            <div
                key={name}
                className={className}
                draggable={draggable}
                onClick={draggable ? () => handleSelect(name) : undefined}
                onDragStart={draggable ? (event) => onDragStart(event, { name }) : undefined}
                style={{ cursor: cursorStyle }}
            >
                <div className="row">
                    {/* <div className="col d-flex justify-content-center">
                        <InterfaceSVG style={{ height: '40px', width: '40px' }} />
                    </div> */}
                    <div className="col d-flex align-items-center justify-content-center">
                        <span className="text-center" htmlFor="text">{displayName}</span>
                    </div>
                </div>
            </div>
        );
    }, [selectedItem, handleSelect, onDragStart]);

    return useMemo(() => (
        <SimpleBar style={{ height: '94vh' }}>
            <div className="vstack ">
                <div className="hstack ">
                    <div className="p-2">
                        <Input
                            type="text"
                            placeholder="Search Interfaces..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div>
                        <button color="secondary" style={{ border: "none" }} onClick={handleBackClick}>
                            <i className="ri-arrow-left-s-line"></i>
                        </button>
                    </div>
                </div>
                <div>
                    <div
                        draggable
                        onDragStart={(event) => onDragStart(event, { name: "newFilter" })}
                        className="bg-white border text-center p-1 rounded border filtermapbtn"
                    >
                        <span className="text-center" >Filter</span>
                        <Blue className="filterconnector" />
                    </div>
                </div>
                <hr className="p-0 m-0" />
                {filteredInterfaces.map(renderInterface)}
            </div>
        </SimpleBar>
    ), [filteredInterfaces, renderInterface, search]);
});

export default InterfaceList;