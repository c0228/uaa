import React, { useState,  useEffect } from "react";
import { ContainerFluid, Row, Col, Icon, Card, Select, TextBox, Autocomplete, Button  } from "e-ui-react";
import { AppColors } from "@Utils/AppColors.js";
import ScrollToTop from "./components/scroll-to-top/index.js";
import NewsCard from "@Components/NewsFeedModule/NewsCard/index.js";
import TitleTopSection from "./components/title-top-section/index.js";
import SCardTemplate1 from "@Templates/NewsFeedModule/SCardTemplate1/index.js";
import NCardTemplate1 from "@Templates/NewsFeedModule/NCardTemplate1/index.js";
import NCardTemplate2 from "@Templates/NewsFeedModule/NCardTemplate2/index.js";
import Header1 from "@Templates/Header1/index.js";
import CreateNewsArticle from "./components/create-news-article/index.js";
import { NewsListContextProvider, getNewsListContext } from "./context.js";
import { initVariables } from "./context-data.js";
import { data } from "./data.js";
import './index.css';

const NewsList = () =>{
 const newsListContext = getNewsListContext();
 useEffect(()=>{
   document.body.style.backgroundColor='#f9f9f9';
 },[]);
 return (<NewsListContextProvider variables={initVariables}>
   <CreateNewsArticle />
   <ScrollToTop />
   <Header1 activeId="newsFeed" />
   {/*<TitleTopSection />*/}
   <ContainerFluid>
   {data?.map((d,i1)=>{
    if(d?.type==='STORY'){
      return (<Row key={i1} className="mtop15p">
        <Col md={12}>
          <SCardTemplate1 data={d} />
        </Col>
      </Row>);
    } else if(d?.type==='NEWS'){
      return (<Row key={i1} className="mtop15p">
        {d?.news?.map((n,i2)=>{
          return (<Col key={i2} md={4}>
            <NCardTemplate1 data={n} />
          </Col>);
        })}
      </Row>);
    } else if(d?.type==='SPECIAL_NEWS'){
      return (<Row key={i1} className="mtop15p">
        {d?.news?.map((n,i2)=>{
          return (<Col key={i2} md={6}>
            <NCardTemplate2 data={n} />
          </Col>);
        })}
      </Row>);
    }
   })}
   </ContainerFluid>
 </NewsListContextProvider>);
};

export default NewsList;