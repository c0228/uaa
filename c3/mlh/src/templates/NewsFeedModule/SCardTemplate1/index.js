import React from "react";
import { Row, Col, Button, Icon } from "e-ui-react";

const SCardTemplate1 = () =>{
 const data = {
    id: 'str-01',
    type: 'story',
    img: 'https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062',
    title: 'Hyderabad metro Expansion',
    desc: 'Updates on Phase 2 corridor developments, including the new Airport Line and extensions to major residential hibs.',
    news:[{
        id: 'ade-01',
        img: 'https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062',
        title: 'The Future of Local Businesses: Building Stronger Communities',
        desc: 'Discover how local businesses are transforming neighborhoods through ...'
    },{
        id: 'ade-02',
        img: 'https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062',
        title: 'The Future of Local Businesses: Building Stronger Communities',
        desc: 'Discover how local businesses are transforming neighborhoods through ...'
    },{
        id: 'ade-03',
        img: 'https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062',
        title: 'The Future of Local Businesses: Building Stronger Communities',
        desc: 'Discover how local businesses are transforming neighborhoods through ...'
    },{
        id: 'ade-04',
        img: 'https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062',
        title: 'The Future of Local Businesses: Building Stronger Communities',
        desc: 'Discover how local businesses are transforming neighborhoods through ...'
    },{
        id: 'ade-05',
        img: 'https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062',
        title: 'The Future of Local Businesses: Building Stronger Communities',
        desc: 'Discover how local businesses are transforming neighborhoods through ...'
    },{
        id: 'ade-06',
        img: 'https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062',
        title: 'The Future of Local Businesses: Building Stronger Communities',
        desc: 'Discover how local businesses are transforming neighborhoods through ...'
    }]
};
const NFCard = ({ index, data }) => {
    return (
        <div style={{ display: 'flex', marginTop: '10px' }}>
            <div style={{ width: '13%' }}>
                <span style={{ fontSize: '38px', color:'#0d6efd' }}>
                    <b>{index}</b>
                </span>
            </div>

            <div style={{ width: '87%' }}>
                <div style={{ display: 'flex' }}>
                    <img
                        style={{ width: '30%', height: 'auto', borderRadius: '8px' }}
                        src={data?.img}
                        alt={data?.title}
                    />

                    <div style={{ width: '70%', paddingLeft: '15px' }}>
                        <div><h4><b>{data?.title}</b></h4></div>
                        <div style={{ color: '#555' }}>{data?.desc}</div>
                    </div>
                </div>
            </div>
        </div>);
 };
 return (<div>
    <div  className="list-group">
        <div className="list-group-item" style={{ borderLeft:'5px solid #0d6efd', backgroundColor:'#e6f4ff' }}>
            {/**  */}
            <Row style={{ marginTop:'15px' }}>
                <Col md={4}>
                    <img style={{ width:'100%', borderRadius:'8px' }}
                     src={data?.img} />
                    <div className="mtop15p"><h3><b>{data?.title}</b></h3></div>
                    <div style={{ color:'#555'}}>{data?.desc}</div>       
                </Col>
                <Col md={8}>
                <div><h5><b>Related Articles</b></h5></div>
                <Row>
                {Array.from({ length: Math.ceil(data?.news?.length / 3) }, (_, colIndex) => (
                    <Col md={6} key={colIndex}>
                        {data.news.slice(colIndex * 3, colIndex * 3 + 3).map((d, i) => {
                            const index = colIndex * 3 + i + 1;

                            return (
                                <React.Fragment key={d.id || index}>
                                    {i > 0 && <hr />}
                                    <NFCard
                                        index={String(index).padStart(2, '0')}
                                        data={d}
                                    />
                                </React.Fragment>
                            );
                        })}
                    </Col>
                ))}
                </Row>
                <Row>
                    <div align="center" style={{ marginTop:'12px', marginBottom:'8px' }}>
                        <Button type="outline-dark">
                            <Icon type="FontAwesome" name="fa-plus-circle" size={11} style={{ marginRight:'5px' }} />
                            <b>View All Articles</b>
                        </Button>
                    </div>
                </Row>
                </Col>
                {/*<Col md={4}>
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
                </Col>*/}
            </Row>
            {/**  */}
        </div>
    </div>
 </div>);
};

export default SCardTemplate1;