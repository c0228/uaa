import React, { useState } from "react";
import { Icon, Modal } from "e-ui-react";

const HowItWorks = () =>{
 const [ showModel, setShowModal ] = useState(false);
 const data = [{
    title: "Share Your Idea",
    desc:(<>Anyone can submit an idea independently with clear problem context and expected impact.</>)
 },{
    title: "Get Support",
    desc:(<>Other users can support, vote, and discuss refinements in structured threads.</>)
 },{
    title: "Build Connections",
    desc:(<>Connect relevant News and Social Movements while preserving original creator attribution.</>)
 },{
    title: "Create Impact",
    desc:(<>Develop promising ideas into meaningful initiatives with local teams and partners.</>)
 }];
 const ViewModal = () =>{
    return (<Modal title="How Ideas works on MyLocalHook?" show={showModel} onClose={setShowModal}>
        <div className="p-2"><b>Idea</b> is an independent content entity with its own creator attribution, built for 
        practical problem-solving—whether you care about civic policy or everyday community life.</div>
        <div className="list-group" style={{ padding:'15px' }}>
            {data?.map((d,i)=>{
                return (<div key={i} className={i%2===0?"list-group-item bg-light":"list-group-item"}>
                    <div className="d-flex">
                        <div style={{ width:'25%'}}>
                            <div className="bg-dark text-white" style={{ display: 'flex', alignItems:'center', justifyContent:'center', width:'35px', height:'35px', padding:'5px', 
                                borderRadius:'50%', border:'1px solid #fff' }}><b>{i+1}</b></div>
                        </div>
                        <div style={{ width:'75%'}}>
                            <div className="text-dark"><b>{d?.title}</b></div>
                            <div>{d?.desc}</div>
                        </div>
                    </div>
                </div>);
            })}
        </div>
    </Modal>);
 };
 return (<>
 <ViewModal />
 <div style={{ marginTop:'6px', fontSize:'12px', cursor:'pointer' }} onClick={()=>setShowModal(true)}><u>
    <Icon type="FontAwesome" name="fa-info-circle" size={12} style={{ marginRight:'5px' }} />
    <span>How Ideas works on MyLocalHook?</span></u>
  </div>
 </>);
};

export default HowItWorks;