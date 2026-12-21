import React from "react";
import { Card, Icon } from "e-ui-react";

const data = [{
    "icon": "fa-newspaper-o",
    "label": "Total Articles",
    "value": 50
},{
    "icon": "fa-binoculars",
    "label": "Story Watchers",
    "value": 1250
}];

const StoryKPIs = () =>{
 return (<div className="d-flex mtop15p">
    {data?.map((d,i)=>{
        return (<div style={(i%2===0)?{ width:'50%', paddingRight:'15px' }:{ width:'50%' }}>
            <Card padding={15}>
                <div className="d-flex" style={{ alignItems:'center',  justifyContent:'center'  }}>
                    <div style={{ width:'30%' }}>
                        <Icon type="FontAwesome" name={d?.icon} style={{ backgroundColor:'#eee', borderRadius:'50%', padding:'8px', border:'1px solid #ccc', marginRight:'5px' }} />
                    </div>
                    <div style={{ width:'70%'}}>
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