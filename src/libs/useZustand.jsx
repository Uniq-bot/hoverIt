import { create } from "zustand";

const useZustand = create((set) => ({
 animateArrow:false,
 setAnimateArrow: (value)=>set({animateArrow:value})
}));

export default useZustand;