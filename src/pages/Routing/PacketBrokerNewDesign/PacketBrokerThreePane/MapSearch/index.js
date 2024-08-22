import React, { useState, useRef, useEffect } from "react";
import { Input, Button, UncontrolledTooltip } from "reactstrap";
import { useAdvancedPacketBroker } from "../Context/Context";
import "../styles/MapSearch.css";
import { sampleData2 } from "../ConfigPane/MapConfig/sample-data";

const MapSearch = () => {
    const [search, setSearch] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [searchResults, setSearchResults] = useState(sampleData2);
    const [selectedBadges, setSelectedBadges] = useState([]);
    const { setCollapseConfigPane, setCollapseInterface } = useAdvancedPacketBroker();
    const dropdownRef = useRef(null);
    const [tooltipOpen, setTooltipOpen] = useState(false);

    const handleRefresh = () => {
        setCollapseConfigPane(false);
        setCollapseInterface(false);
    }

    const handleSearch = () => {
        const filteredResults = sampleData2.filter(device =>
            (device.deviceName.toLowerCase().includes(search.toLowerCase()) ||
                device.deviceIp.includes(search)) &&
            (selectedBadges.length === 0 || selectedBadges.includes(device.deviceType))
        );
        setSearchResults(filteredResults);
        setDropdownOpen(true);
    }

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setDropdownOpen(false);
        }
    }

    const toggleTooltip = () => setTooltipOpen(!tooltipOpen);

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <React.Fragment>
            <div className="hstack gap-1" ref={dropdownRef}>
                <Input
                    className="form-control me-auto d-flex"
                    type="text"
                    placeholder="Search Map..."
                    id="search-allDevice__maps"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onClick={() => setDropdownOpen(true)}
                />
                {/* <UncontrolledTooltip placement="bottom" target="search-allDevice__maps" className="search-allDevice__maps-tooltip">
                    Search
                </UncontrolledTooltip> */}
                <Button color="primary" onClick={handleSearch} id="searchTooltip">
                    <i className="ri-search-line"></i>
                </Button>
                <div className="vr"></div>
                <Button color="secondary" outline onClick={handleRefresh} id="refreshTooltip">
                    <i className="ri-refresh-line"></i>
                </Button>
            </div>
            {dropdownOpen && (
                <div className="custom-dropdown" style={{ height: '400px', overflowY: 'auto' }}>


                </div>
            )}
        </React.Fragment>
    )
}

export default MapSearch;