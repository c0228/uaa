import React from "react";

const NewsFeedTag = ({ tags }) =>{
 return (<>
  {tags?.map((d,i)=>{
    return (<span key={i} style={{ marginRight:'5px', marginBottom:'5px', fontSize:'12px', 
        padding:'5px', border:'1px solid #555', color:'#555', borderRadius:'5px' }}>#{d}</span>);
  })}
 </>);  
};

export default NewsFeedTag;