"use client";


import { motion } from "framer-motion";



export default function Loading(){


return (

<main

className="
min-h-screen
bg-black
flex
items-center
justify-center
overflow-hidden
"

>


<div

className="
relative
text-center
"

>



{/* Floating circles */}


<motion.div

animate={{
scale:[1,1.3,1],
opacity:[0.3,0.8,0.3]
}}

transition={{
duration:2,
repeat:Infinity
}}

className="
absolute
w-40
h-40
bg-blue-600
rounded-full
blur-3xl
- top-20
left-1/2
"

>



</motion.div>






<motion.h1


initial={{
opacity:0,
y:30
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:0.8
}}


className="
relative
text-5xl
font-bold
text-white
"

>


🎬 MovieVerse


</motion.h1>





<motion.p


animate={{
opacity:[0.5,1,0.5]
}}

transition={{
duration:1.5,
repeat:Infinity
}}

className="
mt-6
text-gray-400
text-lg
"

>

Loading amazing movies...


</motion.p>






<div

className="
flex
gap-3
justify-center
mt-8
"

>


{

[1,2,3].map((item)=>(


<motion.div

key={item}

animate={{

y:[0,-15,0]

}}

transition={{

duration:0.8,

repeat:Infinity,

delay:item*0.2

}}

className="
w-4
h-4
bg-blue-500
rounded-full
"

/>


))

}


</div>




</div>



</main>

)


}