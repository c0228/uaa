import React from "react";
import Articles02 from "./components/2Articles/index.js";
import Articles03 from "./components/3Articles/index.js";
import Articles04 from "./components/4Articles/index.js";
import Articles05 from "./components/5Articles/index.js";
import Articles06 from "./components/6Articles/index.js";
import { data } from './data.js';

const SCardTemplate1 = () =>{
  const count = data?.newsCount || 0;
  if (count <= 2) return <Articles02 data={data} viewBtn={{ required: false }} />;
  if (count === 3) return <Articles03 data={data} viewBtn={{ required: false }} />;
  if (count === 4) return <Articles04 data={data} viewBtn={{ required: false }}  />;
  if (count === 5) return <Articles05 data={data} viewBtn={{ required: false }}  />;
  if (count === 6) return <Articles06 data={data} viewBtn={{ required: false }} />;
  return <Articles06 data={data} viewBtn={{ required: true }} />; // Your original 6-article template
};

export default SCardTemplate1;