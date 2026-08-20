"use client";

import { motion, AnimatePresence } from "framer-motion";

import { useHyperJump } from "@/store/useHyperJump";
export default function HyperJumpOverlay(){

const active=
useHyperJump(
s=>s.active
);

return(

<AnimatePresence>

{active&&(

<motion.div

initial={{
opacity:0
}}

animate={{
opacity:1
}}

exit={{
opacity:0
}}

transition={{
duration:0.25
}}

className="
fixed
inset-0
pointer-events-none
z-[999]
bg-gradient-to-b
from-blue-500/10
via-white/10
to-blue-500/10
backdrop-blur-sm
"

/>

)}

</AnimatePresence>

);

}