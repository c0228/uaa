import React from "react";
import SectionTitleHeader from "@Components/UIElements/SectionTitleHeader/index.js";
import './index.css';

const StoryContributors = ({ data }) =>{
 const UserContributor = ({ data }) =>{
    return (<div className="mt-3 mb-3 p-3 rounded-3 border d-flex align-items-center gap-3 h-100"  style={{ backgroundColor:'#fff' }}>
     <img src={data?.img} alt={data?.name} className="mlh-story-contributors-avatar" />
     <div>
        <div className="fw-bold">{data?.name}</div>
        <div className="text-secondary small">{data?.role}</div>
        {data?.articles && (<div style={{ marginTop:'3px' }}>
            <span className="text-primary" style={{ border:'1px solid #065fc5', padding:'3px 8px', 
                    backgroundColor:'#daeafd', fontSize:'12px', borderRadius:'6px' }}><b>{data?.articles} Articles</b></span>
        </div>)}
     </div>
    </div>);
 };
 return (<div>
    {/** */}
    <SectionTitleHeader icon="fa-users" label="Story Contributors" />
    {data?.map((d,i)=>{
        return <UserContributor key={i} data={d} />
    })}
    {/** */}
</div>);
};

export default StoryContributors;