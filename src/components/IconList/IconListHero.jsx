import React from "react";
import SearchBar from "../Common/SearchBar";

const IconListHero = () => {
  return (
    <div className="w-full flex  gap-5 justify-between h-50">
     <div className="flex flex-col gap-4">
         <div>
        <h1 className="     text-6xl leading-[45px]">
          static icons? 
          <span className="text-orange-300"> they are <br /> dead now.</span>
        </h1>
        <p className="w-100 px-2">
          A collection of customizable icons with hover animation. High quality,
          copy-paste directly into your projects.
        </p>
      </div>
      <div className="w-100">
        <SearchBar />
      </div>
     </div>
       <div class="bg-[#1e1e1e] h-20 w-100 rounded-lg overflow-hidden shadow-2xl border border-gray-900">
      
      <div class="bg-[#2d2d2d] px-4  flex items-center justify-between border-b border-gray-800">
        <div class="flex gap-2 text-sm">
          <div class="px-3 py-1 text-white/60 bg-gray-300/40 hover:text-gray-200 cursor-pointer">npm</div>
          
        </div>
        
        <div class="flex gap-2">
          <div class="w-3 h-3 rounded-full hover:bg-red-500 cursor-pointer  bg-red-500/50"></div>
          <div class="w-3 h-3 rounded-full hover:bg-yellow-500 cursor-pointer bg-yellow-500/50"></div>
          <div class="w-3 h-3 rounded-full hover:bg-green-500 cursor-pointer bg-green-500/50"></div>
        </div>
      </div>
      
      <div class="p-4 text-sm">
        <div class="flex items-start gap-2">
          <span class="text-green-400">$</span>
          <div class="flex-1">
            <span class="text-purple-400">npm</span>
            <span class="text-blue-400 ml-2">hoverIt</span>
            <span class="text-gray-300 ml-2">add</span>
            <span class="text-gray-300 ml-2">{"<icon name>"}</span>
          </div>
        </div>
      </div>
      </div>

    </div>
  );
};

export default IconListHero;
