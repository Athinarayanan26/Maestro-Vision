import React, { useState, useRef, useEffect } from "react";
import { Input, Button } from "reactstrap";
import { useAdvancedPacketBroker } from "../Context/Context";
import "../styles/MapSearch.css";
import { sampleData2 } from "../ConfigPane/MapConfig/sample-data";

const MapSearch = () => {
    const [search, setSearch] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [searchResults, setSearchResults] = useState(sampleData2);
    const { setCollapseConfigPane, setCollapseInterface } = useAdvancedPacketBroker();
    const dropdownRef = useRef(null);

    const handleRefresh = () => {
        setCollapseConfigPane(false);
        setCollapseInterface(false);
    }

    const handleSearch = () => {
        // Filter search results based on the search term
        const filteredResults = sampleData2.filter(device =>
            device.deviceName.toLowerCase().includes(search.toLowerCase()) ||
            device.deviceIp.includes(search)
        );
        setSearchResults(filteredResults);
        setDropdownOpen(true);
    }

    const toggleDropdown = () => setDropdownOpen(prevState => !prevState);

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setDropdownOpen(false);
        }
    }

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
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onClick={() => setDropdownOpen(true)}
                />
                
                <Button color="primary" onClick={handleSearch}><i className="ri-search-line"></i></Button>
                <div className="vr"></div>
                <Button color="secondary" outline onClick={handleRefresh}><i className="ri-refresh-line"></i></Button>
            </div>
            {dropdownOpen && (
                    <div className="custom-dropdown">
                    {searchResults.map(result => (
                        <li key={result.deviceId} className="dropdown-item">
                            <strong>{result.deviceName}</strong>
                            <p>{result.deviceIp}</p>
                        </li>
                    ))}
                </div>
            )}
        </React.Fragment>
    )
}

export default MapSearch;