import React, { useState, useRef, useEffect } from "react";
import { Input, Button, Dropdown, DropdownToggle, DropdownMenu, DropdownItem } from "reactstrap";
import { useAdvancedPacketBroker } from "../Context/Context";

const MapSearch = () => {
    const [search, setSearch] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [searchResults, setSearchResults] = useState([
        { id: 1, title: "Sisyphus Ventures Logo Design", project: "Project by Frankie Sullivan in Sisyphus Ventures" },
        { id: 2, title: "Sisyphus Ventures Marketing Site", project: "Project by Frankie Sullivan in Sisyphus Ventures" },
        { id: 3, title: "Add tag", project: "Organize projects and files with custom tags." },
        { id: 4, title: "Assign to...", project: "Assign projects, files, and tasks to team members." },
        { id: 5, title: "Send new message", project: "Send a new message to a team member." }
    ]);
    const { setCollapseConfigPane, setCollapseInterface } = useAdvancedPacketBroker();
    const dropdownRef = useRef(null);

    const handleRefresh = () => {
        setCollapseConfigPane(false);
        setCollapseInterface(false);
    }

    const handleSearch = () => {
        // Simulate search results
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
                <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                    <DropdownToggle tag="div" className="w-100">
                        <Input 
                            className="form-control me-auto d-flex" 
                            type="text" 
                            placeholder="Search Map..." 
                            value={search} 
                            onChange={(e) => setSearch(e.target.value)}
                            onClick={() => setDropdownOpen(true)}
                        />
                    </DropdownToggle>
                    <DropdownMenu className="w-100">
                        {searchResults.map((result) => (
                            <DropdownItem key={result.id}>
                                <div>
                                    <div>{result.title}</div>
                                    <div className="text-muted">{result.project}</div>
                                </div>
                            </DropdownItem>
                        ))}
                    </DropdownMenu>
                </Dropdown>
                <Button color="primary" onClick={handleSearch}><i className="ri-search-line"></i></Button>
                <div className="vr"></div>
                <Button color="secondary" outline onClick={handleRefresh}><i className="ri-refresh-line"></i></Button>
            </div>
        </React.Fragment>
    )
}

export default MapSearch;