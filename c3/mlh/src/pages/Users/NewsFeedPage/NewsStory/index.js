import React, { useEffect } from "react";
import { useParams } from "react-router";
import { ContainerFluid, Row, Col, Card } from "e-ui-react";
import Header1 from "@Templates/Header1/index.js";
import Breadcrumb from "./components/Breadcrumb/index.js";
import NewsFeedTag from "@Components/NewsFeedModule/NewsFeedTag/index.js";
import StoryKPIs from "./components/StoryKPIs/index.js";
import CoveredCategories from "./components/CoveredCategories/index.js";
import StoryContributors from "./components/StoryContributors/index.js";

import SearchNews from "./components/SearchNews/index.js";

const NewsStory = () =>{
 const { storyId } = useParams();
 useEffect(()=>{
    document.body.style.backgroundColor='#f9f9f9';
 },[]);
 const data = {
  breadcrumb: [{ url: process.env.PROJECT_URL+'newsfeed', label: 'News Feed' },
            { url: '#', label: 'Hyderabad City metro Expansion' }],
  title: 'Hyderabad City Metro Expansion',
  desc: 'Updates on Phase 03 corridor developments, including the new Airport Line and extensions to major residential hubs across Hyderabad.',
  img: 'https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg',
  tags:["LocalIssues","Elections","Voting","Candidates","Polling","Result"],
  kpis: [{
      "icon": "fa-newspaper-o",
      "label": "Total Articles",
      "value": 50
  },{
      "icon": "fa-binoculars",
      "label": "Story Watchers",
      "value": 1250
  }],
    coveredCategories:[{ category:"Local Community", 
        subcategory: "Neighborhood Updates" 
    },{ category:"Local Community", 
        subcategory: "Public Issues" 
    },{
        category:"Food & Dinning", 
        subcategory: "Street Food" 
    },{
        category:"Shopping & Services", 
        subcategory: "Salons & Spas" 
    },{
        category:"Education & Learning", 
        subcategory: "Colleges" 
    },{
        category:"Education & Learning", 
        subcategory: "Coaching Centers" 
    },{
        category:"Education & Learning", 
        subcategory: "Educational Events" 
    }],
  storyContributors:[{ 
          name: 'Meera Nair', 
          img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80',
          role: 'Storyboard Creator' 
        },
        { name: 'Rohan Kulkarni',
          img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80', 
          role: 'News Contributor', 
          articles: 14 
        }],
  records:{
    total_records: 50,
    page_size: 10,
    total_pages: 5,
    current_page: 1,
    news:[{
        id: "news-01",
        img: "https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062",
        activities: ["article", "poll", "ideas", "social_movements"],
        url: "#",
        category: "Community & Society",
        subcategory: "Local Events",
        title: "The Future of Local Businesses: Building Stronger Communities",
        desc: "Discover how local businesses are transforming neighborhoods through innovation, community participation and sustainable growth.",
        tags: ["LocalIssues","Elections","Voting","Candidates","Polling","Result"],
        isBookmarked: false,
        credits: {
            likes: "3.5K",
            dislikes: 0,
            shares: 0,
            voices: "214"
        },  
        createdBy: {
            profilePic: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80",
            name: "Dr. Aris Thorne",
            date: "April 16, 2026"
        },
    },
    {
        id: "news-01",
        img: "https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062",
        activities: ["article", "poll", "ideas", "social_movements"],
        url: "#",
        category: "Community & Society",
        subcategory: "Local Events",
        title: "The Future of Local Businesses: Building Stronger Communities",
        desc: "Discover how local businesses are transforming neighborhoods through innovation, community participation and sustainable growth.",
        tags: ["LocalIssues","Elections","Voting","Candidates","Polling","Result"],
        isBookmarked: false,
        credits: {
            likes: "3.5K",
            dislikes: 0,
            shares: 0,
            voices: "214"
        },
        
        createdBy: {
            profilePic: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80",
            name: "Dr. Aris Thorne",
            date: "April 16, 2026"
        },
    },
    {
        id: "news-01",
        img: "https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062",
        activities: ["article", "poll", "ideas", "social_movements"],
        url: "#",
        category: "Community & Society",
        subcategory: "Local Events",
        title: "The Future of Local Businesses: Building Stronger Communities",
        desc: "Discover how local businesses are transforming neighborhoods through innovation, community participation and sustainable growth.",
        tags: ["LocalIssues","Elections","Voting","Candidates","Polling","Result"],
        isBookmarked: false,
        credits: {
            likes: "3.5K",
            dislikes: 0,
            shares: 0,
            voices: "214"
        },
        
        createdBy: {
            profilePic: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80",
            name: "Dr. Aris Thorne",
            date: "April 16, 2026"
        },
    },
    {
        id: "news-01",
        img: "https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062",
        activities: ["article", "poll", "ideas", "social_movements"],
        url: "#",
        category: "Community & Society",
        subcategory: "Local Events",
        title: "The Future of Local Businesses: Building Stronger Communities",
        desc: "Discover how local businesses are transforming neighborhoods through innovation, community participation and sustainable growth.",
        tags: ["LocalIssues","Elections","Voting","Candidates","Polling","Result"],
        isBookmarked: false,
        credits: {
            likes: "3.5K",
            dislikes: 0,
            shares: 0,
            voices: "214"
        },
        
        createdBy: {
            profilePic: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80",
            name: "Dr. Aris Thorne",
            date: "April 16, 2026"
        },
    },
    {
        id: "news-01",
        img: "https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062",
        activities: ["article", "poll", "ideas", "social_movements"],
        url: "#",
        category: "Community & Society",
        subcategory: "Local Events",
        title: "The Future of Local Businesses: Building Stronger Communities",
        desc: "Discover how local businesses are transforming neighborhoods through innovation, community participation and sustainable growth.",
        tags: ["LocalIssues","Elections","Voting","Candidates","Polling","Result"],
        isBookmarked: false,
        credits: {
            likes: "3.5K",
            dislikes: 0,
            shares: 0,
            voices: "214"
        },
        
        createdBy: {
            profilePic: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80",
            name: "Dr. Aris Thorne",
            date: "April 16, 2026"
        },
    },
    {
        id: "news-01",
        img: "https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg?itok=4KnS3zD_&v=1795162062",
        activities: ["article", "poll", "ideas", "social_movements"],
        url: "#",
        category: "Community & Society",
        subcategory: "Local Events",
        title: "The Future of Local Businesses: Building Stronger Communities",
        desc: "Discover how local businesses are transforming neighborhoods through innovation, community participation and sustainable growth.",
        tags: ["LocalIssues","Elections","Voting","Candidates","Polling","Result"],
        isBookmarked: false,
        credits: {
            likes: "3.5K",
            dislikes: 0,
            shares: 0,
            voices: "214"
        },
        
        createdBy: {
            profilePic: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80",
            name: "Dr. Aris Thorne",
            date: "April 16, 2026"
        },
    }]
  }
 };
 return (<>
  <Header1 activeId="newsFeed" />
  <ContainerFluid className="mtop15p">
    <Row>
      <Col md={12}><Breadcrumb data={data?.breadcrumb} /></Col>
    </Row>
    <Row className="mtop15p">
      <Col md={4}>
        {/** */}
        <div>
          <div><img src={data?.img} style={{ width:'100%', borderRadius:'8px' }} /></div>
          <div style={{ padding:'6px' }}>
            {/* */}
            <div style={{ marginTop:'8px' }}><span className="text-uppercase fw-semibold text-primary small">Story Board</span></div>
            <h3 className="fw-bold mb-0 text-dark" style={{ marginTop:'8px' }}>{data?.title}</h3>
            <div style={{ color:'#555', fontSize:'14px', marginTop:'8px' }}>{data?.desc}</div>
            <div style={{ marginTop:'8px' }}>
              <NewsFeedTag tags={data?.tags} />
            </div>

            <StoryKPIs kpis={data?.kpis} />


            <CoveredCategories data={data?.coveredCategories} />
            <StoryContributors data={data?.storyContributors} />
            {/* */}
          </div>
        </div>
        {/** */}
      </Col>
      <Col md={8}>
        <SearchNews data={data?.records} />
      </Col>
    </Row>
    <Row>
        <Col md={4}>
        
        </Col>
        <Col md={8}>
        
        </Col>
    </Row>
  </ContainerFluid>
 </>);
};

export default NewsStory;