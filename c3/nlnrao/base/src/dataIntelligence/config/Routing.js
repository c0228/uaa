import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from "@MainComponents/scroll-to-top/index.js";
import Home from "@DIPages/Home/index.js";
import Download from "@DIPages/Customer/Download/index.js";

export const AppRouting = ()=>{

    return (<BrowserRouter basename="/">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/download/:data" element={<Download />} />
        {/*<Route path=":industry" element={<RouteLoader />} />
        <Route path=":industry/:module" element={<RouteLoader />} />
        <Route path=":industry/:module/:input1" element={<RouteLoader />} />
        <Route path=":industry/:module/:input1/:input2" element={<RouteLoader />} />*/}
      </Routes>
    </BrowserRouter>);
   };