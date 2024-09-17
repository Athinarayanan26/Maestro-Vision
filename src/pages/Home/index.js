import React, { useState } from "react";
import { Col, Container, Row } from "reactstrap";
import HomeComponents from "../Home/HomeComponents";

const Home = () => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "PM-NMS" + " | Topology Viewer";

  const [rightColumn, setRightColumn] = useState(true);
  const toggleRightColumn = () => {
    setRightColumn(!rightColumn);
  };

  return (
    <React.Fragment>
      <div className="page-content mb-1 pb-1">
        <HomeComponents />
      </div>
    </React.Fragment>
  );
};

export default Home;
