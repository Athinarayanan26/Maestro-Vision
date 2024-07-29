import React,{useState } from "react"; 
import { Input, Button } from "reactstrap";
import { useAdvancedPacketBroker } from "../Context/Context";
import axios from "axios";
const MapSearch = () => {
    const [search, setSearch] = useState("");
    const { setCollapseConfigPane, setCollapseInterface } = useAdvancedPacketBroker();
    const handleRefresh = () => {
        setCollapseConfigPane(false);
        setCollapseInterface(false);
    }
    const handleSearch = () => {
        axios.post(`http://localhost:8080/api/v1/device/search`, {
            mapId: mapId,
            search: search
        })
            .then(response => {
                console.log("search", response.data);
            })
            .catch(error => {
                console.log("error", error);
            })
    }
    return (
        <React.Fragment>
            <div className="hstack gap-1">
                <Input className="form-control me-auto" type="text" placeholder="Add your item here..." value={search} onChange={(e) => setSearch(e.target.value)} />
                <Button color="primary" onClick={handleSearch}><i className="ri-search-line"></i></Button>
                <div className="vr"></div>
                <Button color="secondary" outline onClick={handleRefresh}><i className="ri-refresh-line"></i></Button>
            </div>
        </React.Fragment>
    )
}

export default MapSearch;