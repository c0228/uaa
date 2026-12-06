import React from "react";
import './index.css';

const bgColors = {
    "blue": "#0867b3",
    "green": "#006d05",
    "red": "#c12e00",
    "purple": "#790d8b"
};

export const BoardTag = ({ label, flavour }) =>{ /** label=STORYBOARD flavour=blue */
 return (<>
    <span className="newsfeed-module-board-tag" style={{ backgroundColor: bgColors[flavour] }}><b>{label}</b></span>
 </>);0
};
