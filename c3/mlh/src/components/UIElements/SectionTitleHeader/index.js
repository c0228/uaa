import React from "react";
import { Icon } from "e-ui-react";

const SectionTitleHeader = ({ icon, label }) =>{
    return (<div className="mtop15p">
        <h5 style={{ marginTop:'5px' }}>
            <Icon type="FontAwesome" name={icon} style={{ marginRight:'8px' }} />
            <b>{label}</b><hr/>
        </h5>
    </div>);
 };

 export default SectionTitleHeader;