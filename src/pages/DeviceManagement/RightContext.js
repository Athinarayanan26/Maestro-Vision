import React from "react";
import Dropdown from "react-bootstrap/Dropdown";
import { GoChevronRight } from "react-icons/go";

function RightContext({
  context,
  setContext,
  xYPosistion,
  setXyPosistion,
  handleClick,
  contextMenuOption,
}) {
  console.log(xYPosistion);
  const hideContext = (event) => {
    setContext(false);
  };
  const [chosen, setChosen] = React.useState();
  const initMenu = (chosen) => {
    setChosen(chosen);
  };
  return (
    <>
      {context && (
        <Dropdown.Menu
          show
          style={{
            top: `${xYPosistion.y - 100}px`,
            left: `${xYPosistion.x - 200}px`,
            minWidth: "10%",
          }}
          onClick={(event) => handleClick(event)}
        >
          {contextMenuOption.map((opt) => (
            <Dropdown.Item key={opt} className="fw-bold fs-6">
              <GoChevronRight />
              {opt}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      )}
    </>
  );
}
export default RightContext;
