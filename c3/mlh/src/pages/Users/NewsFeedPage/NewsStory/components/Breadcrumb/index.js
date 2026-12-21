import React from "react";

const Breadcrumb = ({ data }) =>{
  return (<>
  <div className="list-group">
    <div className="list-group-item" style={{ backgroundColor:'#f5f5f5' }}>
      <ul className="breadcrumb" style={{ marginBottom:'0px' }}>
        {data?.map((d,i)=>{
          if(i==data.length-1){
            return (<li className="breadcrumb-item"><a href={d?.url} className="text-secondary">{d?.label}</a></li>);
          } else {
             return (<li className="breadcrumb-item"><a href={d?.url}>{d?.label}</a></li>);
          }   
        })}
      </ul>
    </div>
  </div>
  </>);
};

export default Breadcrumb;