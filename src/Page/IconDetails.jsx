import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import ICON_LIST from "../Icons/Icons";
import ArrowLeft from "../assets/ArrowLeft";
import useZustand from "../libs/useZustand";
import Installation from "../components/IconDetails/Installation";
const IconDetails = () => {
  const { animateArrow, setAnimateArrow } = useZustand();
  const { iconName } = useParams();
  const navigate = useNavigate();
  const currIcon = ICON_LIST.find(
    (icon) => icon.name.toLowerCase() === iconName.toLowerCase(),
  );
  const IconComp = currIcon ? currIcon.component : null;
  return (
    <div className="px-15 py-10">
      <div
        onMouseEnter={() => setAnimateArrow(true)}
        onMouseLeave={() => setAnimateArrow(false)}
        onClick={() => navigate("/icons")}
        className="flex items-center text-[12px] gap-2 cursor-pointer"
      >
        <ArrowLeft animateArrow={animateArrow} size={12} /> Back to icon
      </div>
      <div className="mt-5 w-fullmin-h-90 ">
        {currIcon ? (
          <div className="flex items-start gap-10">
            <div className="flex flex-col items-center justify-center w-50">
              <div className="px-5 py-13 w-40  items-center flex justify-center rounded-xl border border-gray-300/20">
                <IconComp size={55} />
              </div>
              <div className="text-[15px] mt-5 mb-0.5 leading-none tracking-tight ">
                {currIcon.name.toLocaleLowerCase()}
              </div>
              <div>
                {currIcon.label.map((tag, index) => (
                  <span
                    key={index}
                    className="text-[10px] bg-gray-300/20 px-2 py-1 rounded-full mr-2"
                  >
                    {tag.toLowerCase()}
                  </span>
                ))}
              </div>
            </div>
            <div className="w-full  min-h-90">
              <h3>Installation</h3>
             <Installation currIcon={currIcon} />
              
            </div>
          </div>
        ) : (
          <div>Icon not found</div>
        )}
      </div>
    </div>
  );
};

export default IconDetails;
