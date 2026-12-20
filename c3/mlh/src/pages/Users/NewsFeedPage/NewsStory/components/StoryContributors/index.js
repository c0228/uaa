import React from "react";
import { Icon } from "e-ui-react";
import './index.css';

const StoryContributors = ({ data }) =>{
 const UserContributor = ({ data }) =>{
    return (<div className="mt-3 mb-3 p-3 rounded-3 border d-flex align-items-center gap-3 h-100"  style={{ backgroundColor:'#fff' }}>
     <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&amp;fit=crop&amp;w=160&amp;q=80" 
            alt="Meera Nair" className="mlh-story-contributors-avatar" />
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
 return (<div className="list-group">
    <div className="list-group-item mtop15p" style={{ backgroundColor:'#daeafd' }}>
    {/** */}
        <div><h5 style={{ marginTop:'5px' }}>
            <Icon type="FontAwesome" name="fa-users" style={{ marginRight:'8px' }} />
            <b>Story Contributors</b>
            </h5>
        </div>

        {data?.map((d,i)=>{
            return <UserContributor key={i} data={d} />
        })}
    {/** */}
    </div>
 </div>);
};

export default StoryContributors;