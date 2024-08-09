import React, { useState, useRef, useEffect } from "react";
import { Input, Button, Pagination, PaginationItem, PaginationLink } from "reactstrap";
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
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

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
        setCurrentPage(1);
    }

    const toggleDropdown = () => setDropdownOpen(prevState => !prevState);

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setDropdownOpen(false);
        }
    }

    const toggleBadge = (badge) => {
        setSelectedBadges(prevBadges =>
            prevBadges.includes(badge)
                ? prevBadges.filter(b => b !== badge)
                : [...prevBadges, badge]
        );
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = searchResults.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <React.Fragment>
            <div className="hstack gap-1" ref={dropdownRef}>
                <Input
                    className="form-control me-auto d-flex"
                    type="text"
                    placeholder="Search Map..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onClick={() => setDropdownOpen(true)}
                />
                
                <Button color="primary" onClick={handleSearch}><i className="ri-search-line"></i></Button>
                <div className="vr"></div>
                <Button color="secondary" outline onClick={handleRefresh}><i className="ri-refresh-line"></i></Button>
            </div>
            {dropdownOpen && (
                <div className="custom-dropdown" style={{ height: '400px', overflowY: 'auto' }}>
                    <div className="badge-container">
                        {['Type1', 'Type2', 'Type3'].map(badge => (
                            <span
                                key={badge}
                                className={`badge ${selectedBadges.includes(badge) ? 'selected' : ''}`}
                                onClick={() => toggleBadge(badge)}
                            >
                                {badge}
                            </span>
                        ))}
                    </div>
                    <div className="divider"></div>
                    {currentItems.map(device => (
                        <div key={device.deviceId}>
                            <strong>{device.deviceName} ({device.deviceIp})</strong>
                            <ul>
                                {device.mapList.map(map => (
                                    <li key={map.mapId} className="dropdown-item">
                                        <strong>{map.mapId} {'>'} {map.from} {'>'} {map.to}</strong>
                                        <ul>
                                            {map.ruleList.map(rule => (
                                                <li key={rule.ruleId} className="dropdown-item">
                                                    <strong>{rule.ruleId}</strong>
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <Pagination>
                        {[...Array(Math.ceil(searchResults.length / itemsPerPage))].map((_, index) => (
                            <PaginationItem key={index} active={index + 1 === currentPage}>
                                <PaginationLink onClick={() => paginate(index + 1)}>
                                    {index + 1}
                                </PaginationLink>
                            </PaginationItem>
                        ))}
                    </Pagination>
                </div>
            )}
        </React.Fragment>
    )
}

export default MapSearch;