"use client";


import { motion } from "framer-motion";
import Link from "next/link";



export default function NotFound(){



return (

<main

className="
min-h-screen
bg-black
flex
items-center
justify-center
text-white
"

>


<motion.div


initial={{

opacity:0,
y:50

}}

animate={{

opacity:1,
y:0

}}

transition={{

duration:0.7

}}

className="
text-center
"

>



<motion.h1


animate={{

scale:[1,1.1,1]

}}

transition={{

duration:2,

repeat:Infinity

}}

className="
text-8xl
font-bold
bg-gradient-to-r
from-blue-400
to-purple-600
text-transparent
bg-clip-text
"

>

404

</motion.h1>





<h2

className="
text-3xl
font-bold
mt-6
"

>

Movie Not Found 🎬

</h2>





<p

className="
text-gray-400
mt-4
"

>

The movie you are looking for does not exist.

</p>





<Link

href="/"

className="
inline-block
mt-8
bg-white
text-black
px-8
py-3
rounded-full
font-semibold
hover:scale-105
transition
"

>

Back Home

</Link>



</motion.div>



</main>

)


}