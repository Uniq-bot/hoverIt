import Alarm from "./Alarm";
import BookUp from "./BookUp";
import Blocks from "./Blocks";
import Bell from "./Bell";
import Accessibility from "./Accessibility";
import { label } from "framer-motion/client";
import { AccessibilityCode } from "./Icon.code/Accessibility.code";
const ICON_LIST=[
    {
        name:"Alarm",
        component:Alarm,
        label:["Alarm","Clock","Time"]
    },
    {
        name:"BookUp",
        component:BookUp,
        label:["Book","Read","Education"]
    },
    {
        name:"Blocks",
        component:Blocks,
        label:["Blocks","Building","Construction"]
    },
    {
        name:'Bell',
        component:Bell,
        label:["Bell","Notification","Alert"]
    },
    {
        name: "Accessibility",
        component:Accessibility,
        label:['wheelchair', "accessibility"],
        code:AccessibilityCode
    }
  
]


export default ICON_LIST;