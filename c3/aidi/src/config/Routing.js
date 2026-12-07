import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Welcome from "@Pages/Welcome/index.js";
import Home from "@Pages/Basic/Home/index.js";
import DataSolutions from "@Pages/Basic/DataSolutions/index.js";
import Industries from "@Pages/Basic/Industries/index.js";
import DataQualityCompliance from "@Pages/Basic/DataQualityCompliance/index.js";
import ContactUs from "@Pages/Basic/ContactUs/index.js";
import ToolsBudgetCalculator from "@Pages/Basic/ToolsBudgetCalculator/index.js";
import Download from "@Pages/Customer/Download/index.js";
import Menu from "@Pages/Menu/index.js";

export const AppRouting = ()=>{
    return (<BrowserRouter basename="/">
       <Routes>
         <Route exact path="/" element={<Home />} />
         <Route exact path="/home" element={<Home />} />
         <Route exact path="/data-solutions" element={<DataSolutions />} />
         <Route exact path="/industries" element={<Industries />} />
         <Route exact path="/data-quality-compliance" element={<DataQualityCompliance />} />
         <Route exact path="/contact-us" element={<ContactUs />} />
         <Route exact path="/tools-budget-calculator" element={<ToolsBudgetCalculator/>} />
          <Route path="/user/download/:data" element={<Download />} />
         <Route exact path="/menu" element={<Menu />} />
       </Routes>
    </BrowserRouter>);
   };