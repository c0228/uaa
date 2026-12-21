import React from "react";
import { Card, Icon } from "e-ui-react";
import './index.css';

const StoryKPIs = ({ kpis }) =>{
 return (<div className="d-flex mtop15p">
    {kpis?.map((d,i)=>{
        return (<div className={(i%2===0)?"mlh-section-kpis-left":"mlh-section-kpis-right"}>
            <Card padding={15}>
                <div className="d-flex mlh-section-kpis-kpiCard">
                    <div className="mlh-section-kpis-icon-segment">
                        <Icon type="FontAwesome" name={d?.icon} className="mlh-section-kpis-circular-icon" />
                    </div>
                    <div className="mlh-section-kpis-data-segment">
                        <div className="text-secondary"><b>{d?.label}</b></div>
                        <div><h3><b>{d?.value}</b></h3></div>
                    </div>
                </div>
            </Card>
        </div>);
    })}
 </div>);
};

export default StoryKPIs;