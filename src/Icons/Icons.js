import Alarm from "./Alarm";
import BookUp from "./BookUp";
import Blocks from "./Blocks";
import Bell from "./Bell";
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
    }
  
]


export default ICON_LIST;