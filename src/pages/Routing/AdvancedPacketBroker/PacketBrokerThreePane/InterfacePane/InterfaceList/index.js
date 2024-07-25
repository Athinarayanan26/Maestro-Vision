import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import SimpleBar from "simplebar-react";
import { getInterfaceData } from "../../../../../../store/actions";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { ReactComponent as InterfaceSVG } from "../../../../../../assets/images/packetbroker/interfaces.svg";
import { ReactComponent as FilterSVG } from "../../../../../../assets/images/packetbroker/filter.svg";
const InterfaceList = React.memo(function InterfaceList({ searchTerm, deviceId }) {
    const { allNodes ,setDeviceId} = useAdvancedPacketBroker();
    const [selectedItem, setSelectedItem] = useState(null);
    const dispatch = useDispatch();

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
        dispatch(getInterfaceData(deviceId));
    }, [deviceId, dispatch]);


    const handleSelect = useCallback((item) => {
        setSelectedItem(item);
    }, []);

    const filteredInterfaces = useMemo(() => {
        const licensedInterfaces = interfaceData?.filter(iface => iface.isLicensed) || [];
        const unlicensedInterfaces = interfaceData?.filter(iface => !iface.isLicensed) || [];
        const portChannels = portChannelData || [];
        return [...licensedInterfaces, ...portChannels, ...unlicensedInterfaces].filter(iface =>
            iface?.name?.toLowerCase().includes(searchTerm?.toLowerCase()) 
        );
    }, [interfaceData, portChannelData, searchTerm]);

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
            ? `bg-white border p-1 px-2 rounded`
            : isLicensed
                ? `bg-white border p-1 px-2 rounded ${selectedItem === name ? 'border-primary' : ''}`
                : `bg-light border p-1 px-2 rounded`;
        const draggable = name.toLowerCase().startsWith('port') || isLicensed;
        return (
            <div
                key={name}
                className={className}
                draggable={draggable}
                onClick={draggable ? () => handleSelect(name) : undefined}
                onDragStart={draggable ? (event) => onDragStart(event, { name }) : undefined}
            >
                <div className="row">
                    <div className="col d-flex justify-content-center">
                        <InterfaceSVG style={{ height: '40px', width: '40px' }} />
                    </div>
                    <div className="col d-flex align-items-center justify-content-center">
                        <span className="text-center" htmlFor="text">{displayName}</span>
                    </div>
                </div>
            </div>
        );
    }, [selectedItem, handleSelect, onDragStart]);

    return useMemo(() => (
        <SimpleBar style={{ height: '94vh' }}>
            <div className="vstack gap-1">
                <div >
                    <div
                        draggable
                        onDragStart={(event) => onDragStart(event, { name: "newFilter" })}
                        className="bg-white border p-1 rounded border"
                    >
                            
                                <span className="text-center">Filter</span>
                            
                            <FilterSVG style={{ height: "40px", width: "40px", padding: "0", marginBottom: "-15", marginTop: "-15px" }} />
                       
                    </div>
                </div>
                <hr className="p-0 m-0" />
                {filteredInterfaces.map(renderInterface)}
            </div>
        </SimpleBar>
    ), [filteredInterfaces, renderInterface]);
});

export default InterfaceList;