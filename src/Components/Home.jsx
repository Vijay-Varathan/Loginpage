import Signin from "./Signin";
import Signup from "./Signup";
import bgImage from '../assets/bgwal2.png';
import { useState } from "react";

function Home() {
    
  return (
    <div className="flex justify-center w-full h-screen flex-col items-center"
    style={{ backgroundImage: `url(${bgImage})` }}>
       
        <div className="w-[1200px] h-[600px]  flex ">
        <div className="w-1/2 bg-gradient-to-br from-violet-100  to-purple-900 rounded-l-xl">
          <Signin />
        </div>
        <div className="w-1/2 bg-gradient-to-br from-violet-100 to-purple-900 rounded-r-xl">
          <Signup />
        </div>
      </div>
    </div>

  )
}
export default Home;
