import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Welcome from "@Pages/Welcome/index.js";
import AuthPage from "@Pages/AuthPage/index.js";
import SetProfile from "@Pages/OnBoarding/SetProfile/index.js";
import SetPostalCode from "@Pages/OnBoarding/SetPostalCode/index.js";
import SetCategories from "@Pages/OnBoarding/SetCategories/index.js";
import NewsList from "@Pages/Users/NewsFeedPage/NewsList/index.js";
import NewsCreate from "@Pages/Users/NewsFeedPage/NewsCreate/index.js";
import NewsStory from "@Pages/Users/NewsFeedPage/NewsStory/index.js";
import WatchIdeas from "@Pages/Users/WatchIdeasPage/index.js";
import MyLocal from "@Pages/Users/MyLocalPage/index.js";
import BrandCommunity from "@Pages/Users/BrandCommunityPage/index.js";
import Explore from "@Pages/Users/ExplorePage/index.js";

import HomePage from "@Pages/HomePage/index.js";
import Menu from "@Pages/Menu/index.js";
import Authentication from "@Pages/Authentication/index.js";
import { AuthProvider } from "@Provider/AuthProvider.js";
import PERMISSIONS from "@Permissions/index.js";
import Authorization from "./Authorization.js";

{/* Declarations */}
import ChildSafetyStandards from "@Pages/Declarations/ChildSafetyStandards/index.js";
import PrivacyPolicy from "@Pages/Declarations/PrivacyPolicy/index.js";

export const AppRouting = ()=>{
    return (<BrowserRouter basename="/">
      <AuthProvider>
       <Routes>
         <Route exact path="/" element={<AuthPage/>} />
         <Route exact path="/onboarding/set-profile" element={<SetProfile />} />
         <Route exact path="/onboarding/set-postal-code" element={<SetPostalCode />} />
         <Route exact path="/onboarding/choose-niches" element={<SetCategories />} />
         <Route exact path="/home" element={<HomePage />} />
         {/** NewsFeed */}
         <Route exact path="/newsfeed" element={<NewsList />} />
         <Route exact path="/create-news" element={<NewsCreate />} />
         <Route path="/story/:storyId" element={<NewsStory />} />
          {/** Watch Ideas */}
         <Route exact path="/watch-ideas" element={<WatchIdeas />} />
         <Route exact path="/my-local" element={<MyLocal />} />
         <Route exact path="/brand-community" element={<BrandCommunity />} />
         <Route exact path="/explore" element={<Explore />} />


         <Route path='/Customer' element={<Authorization permissions={[PERMISSIONS.CUSTOMER]} />}>
            <Route path='MyDashboard' element={<AuthPage />} />
          </Route>
         <Route exact path="/app/authentication" element={<Authentication />} />
         <Route exact path="/App/ChangePassword/:id" element={<Authentication />} />
         <Route exact path="/App/Home" element={<AuthPage/>} />
         <Route exact path="/App/Menu" element={<Menu />} />

         {/* */}
         <Route exact path="/declarations/child-safety-standards-policy" element={<ChildSafetyStandards />} />
         <Route exact path="/declarations/privacy-policy" element={<PrivacyPolicy />} />
       </Routes>
      </AuthProvider>
    </BrowserRouter>);
   };