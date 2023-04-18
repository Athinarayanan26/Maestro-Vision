import React from "react";

function RightContext({context, setContext, xYPosistion, setXyPosistion, handleClick, contextMenuOption}) {
    const hideContext = (event) => {
        setContext(false);
    };
    const [chosen, setChosen] = React.useState();
    const initMenu = (chosen) => {
        setChosen(chosen);
    };
    return (
        <>
            {/* <h2 className="mb-3">React Right Click Context Menu Example</h2>
            <div
                className="contextContainer"
                onContextMenu={showNav}
                onClick={hideContext}
            > */}
                {chosen && <h1>"{chosen}" is chosen</h1>}
                {context && (
                    <div
                        style={{ top: xYPosistion.y, left: xYPosistion.x, width:'10%' }}
                        className="rightClick"
                    >
                        <div className="menuElement" onClick={(event) => handleClick(event)}>
                            {contextMenuOption.map(opt =>  <p key={opt}>{opt}</p>) }
                        </div>
                    </div>
                )}
            {/* </div> */}
        </>
    );
}
export default RightContext;