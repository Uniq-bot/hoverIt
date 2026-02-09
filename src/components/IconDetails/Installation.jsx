import React from "react";
import Copy from "../../assets/Copy";
import Check from "../../assets/Check";

const Installation = ({ currIcon }) => {
    const [isHovered, setIsHovered]=React.useState(false)
    const [isCopied, setIsCopied]=React.useState(false)
    const copyHandler=(code)=>{
        navigator.clipboard.writeText(code)
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    }
  return (
    <div>
      <div className="mt-2 flex flex-col">
        <span className="px-1 w-20 text-center hover:cursor-pointer bg-gray-300/40 ">
          manual
        </span>
        <h3 className="text-[15px] mt-3">
          <span className="bg-orange-300 px-1 text-[13px] text-black rounded-full">
            1
          </span>{" "}
          Install dependency.
        </h3>
        <div className="w-1/2 h-15 border mt-2 border-gray-500/40 rounded-xl flex flex-col">
          <div className="border-b border-gray-500/40 px-5 flex justify-between items-center">
            <h4 className=" text-[13px] font-thin">Terminal</h4>
          </div>
          <div className="px-5 flex items-center h-full">
            <p>
              <span className="text-orange-300">$</span> npm install
              framer-motion
            </p>
          </div>
        </div>
        <h3 className="text-[15px] mt-3">
          <span className="bg-orange-300 px-1 text-[13px] text-black rounded-full">
            2
          </span>{" "}
          Copy the code.
        </h3>
        <div className="w-1/2 min-h-15 border mt-2 border-gray-500/40 rounded-xl flex flex-col">
          <div className="border-b border-gray-500/40 px-5 py-1 flex justify-between items-center">
            <h4 className=" text-[13px] font-thin">Terminal</h4>
            <span onMouseEnter={()=>setIsHovered(true)} onMouseLeave={()=>setIsHovered(false)} onClick={()=>copyHandler(currIcon.code)} className="hover:cursor-pointer">
                {
                    isCopied?<Check size={15} />:<Copy size={15} isHovered={isHovered} />
                }
            </span>
          </div>
          <div className="px-5 flex items-center min-h-10 ">
            <p>
                {currIcon.code}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Installation;
