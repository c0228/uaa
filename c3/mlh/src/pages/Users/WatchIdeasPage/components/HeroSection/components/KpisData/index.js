import React from "react";
import { Row, Col, Card } from "e-ui-react";

const KpisData = ({ data }) =>{
    return (<>
        {Object.keys(data)?.map((d,i)=>{
            let colors=["text-primary", "text-success", "text-secondary"];
            return (<div key={i} style={{ padding:'5px' }}>
                <Card padding={8}>
                    <Row>
                        <Col md={6} style={{ marginTop:'5px' }}><b>{d}</b></Col>
                        <Col md={6}><h4 className={colors?.[i]}><b>{data?.[d]}</b></h4></Col>
                    </Row>
                </Card>
            </div>);
        })}
    </>);
};

export default KpisData;