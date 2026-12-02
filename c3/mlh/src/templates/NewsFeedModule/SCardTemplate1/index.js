import React from "react";
import { Row, Col } from "e-ui-react";

const SCardTemplate1 = () =>{
 const NFCard = ({ index }) =>{
    return (<div style={{ display:'flex', marginTop:'10px' }}>
        <div style={{ width:'10%' }}><span style={{ fontSize:'38px' }}><b>{index}</b></span></div>
        <div style={{ width:'90%' }}>
            <div style={{ display:'flex' }}>
                <img style={{ width:'30%', height:'auto', borderRadius:'8px' }}
                     src="https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062" />
                <div style={{ width:'70%', paddingLeft:'15px'}}>
                    <div><h4><b>The Future of Local Businesses: Building Stronger Communities</b></h4></div>
                    <div style={{ color:'#555' }}>Discover how local businesses are transforming neighborhoods through ...</div>
                </div>
            </div>
        </div>
    </div>);
 };
 return (<div>
    <div  className="list-group">
        <div className="list-group-item" style={{ borderLeft:'3px solid #000' }}>
            {/**  */}
            <Row>
                <Col md={4}>
                    <img style={{ width:'100%', borderRadius:'8px' }}
                     src="https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062" />
                    <div className="mtop15p"><h3><b>Hyderabad metro Expansion</b></h3></div>
                    <div style={{ color:'#555'}}>Updates on Phase 2 corridor developments, including the new Airport Line and extensions to major residential hibs.</div>
                
                </Col>
                <Col md={4}>
                    <NFCard index="01" />   
                    <div><hr/></div>
                    <NFCard index="02" />   
                    <div><hr/></div>
                    <NFCard index="03" />  
                </Col>
                <Col md={4}>
                     <NFCard index="04" />   
                    <div><hr/></div>
                    <NFCard index="05" />   
                    <div><hr/></div>
                    <NFCard index="06" />  
                </Col>
            </Row>
            {/**  */}
        </div>
    </div>
 </div>);
};

export default SCardTemplate1;