"use client";


import { motion } from "framer-motion";



export default function ErrorPage({reset}){


return (

<main

className="
min-h-screen
bg-black
text-white
flex
items-center
justify-center
px-6
"

>


<motion.div


initial={{
opacity:0,
scale:0.8
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:0.6
}}

className="
text-center
bg-gray-900/60
backdrop-blur-xl
border
border-gray-800
rounded-3xl
p-10
max-w-lg
"

>



<motion.div

animate={{

rotate:[0,10,-10,0]

}}

transition={{

duration:2,

repeat:Infinity

}}

className="
text-7xl
"

>

🎞️

</motion.div>





<h1

className="
text-4xl
font-bold
mt-6
"

>

Oops! Movie crashed

</h1>





<p

className="
text-gray-400
mt-4
"

>

Something went wrong while loading movies.

Please try again.

</p>




<button

onClick={()=>reset()}

className="
mt-8
px-8
py-3
rounded-full
bg-gradient-to-r
from-blue-500
to-purple-600
font-semibold
hover:scale-105
transition
"

>

Try Again

</button>



</motion.div>



</main>

)


}