import React from "react";
import Header1 from "@Templates/Header1/index.js";
import HeroSection from "./components/HeroSection/index.js";
import Categories from "./components/Categories/index.js";

const data = {
    kpis:{
    "Total Ideas": "14,820",
    "Total Supporters": "612,450",
    "Active Ideas": "3,194"
 }
};

const WatchIdeas = () =>{
 return (<>
  <Header1 activeId="watchIdeas" />
  <HeroSection data={data?.kpis} />
  <Categories />
 </>);
};

export default WatchIdeas;