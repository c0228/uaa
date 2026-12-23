import React, { useState } from "react";
import { Icon, Modal } from "e-ui-react";

const WhyStoryBoard = () =>{
 const [ showModel, setShowModal ] = useState(false);
 const ViewModal = () =>{
    const data = [{
        title: 'Become a Curator',
        desc: (<>Someone interested in education can collect the best education-related News from across MyLocalHook.
            They don't need to write every News item themselves.</>)
    },{
        title: 'Build Their Own Audience',
        desc: (<>People follow their StoryBoard because they trust its content selection. 
            Every relevant News addition gives followers a reason to return.</>)
    },{
        title: 'Establish Subject Expertise',
        desc: (<>A person can become known for consistently tracking a particular subject.
        <i><u>Example</u></i>: Telangana Education, Agriculture, Employment or Public Infrastructure.</>)
    },{
        title: 'Bring People Together',
        desc: (<>People interested in the same subject can follow one StoryBoard and discover relevant News, Ideas and Social Movements.</>)
    },{
        title: 'Grow Their Reputation',
        desc: (<>StoryBoard followers, engagement, quality of curation and contribution activity can help build a public reputation.</>)
    },{
        title: 'Promote a Cause',
        desc: (<>Someone passionate about a particular issue can use a StoryBoard to collect News, Ideas and Social Movements related to that cause.</>)
    }];
    const Display = ({ index, title, desc }) =>{
        return (<div className={index%2===0?"list-group-item bg-light":"list-group-item"}>
            <div><h5><b>{index+1}. {title}</b></h5></div>
            <div>{desc}</div>
        </div>);
    };
    return (<>
         <Modal title="Why would someone create a Storyboard?" show={showModel} onClose={setShowModal}>
            <div style={{ maxHeight:'300px', overflowY:'scroll', padding:'15px' }}>
            <div className="list-group">
                {data?.map((d,i)=>{
                    return (<Display key={i} index={i} title={d?.title} desc={d?.desc} />);
                })}
            </div>
            </div>
        </Modal>
    </>);
 };
 return (<>
  <ViewModal />
  <div align="right" style={{ fontSize:'12px', cursor:'pointer', paddingTop:'5px' }} onClick={()=>setShowModal(true)}>
        <u>
        <Icon type="FontAwesome" name="fa-info-circle" size={12} style={{ marginRight:'5px' }} />
        Why would someone create a Storyboard?</u>
  </div>
 </>);
};

export default WhyStoryBoard;