"use client";

import Image from "next/image";
import { motion } from "framer-motion";


export default function Cast({ cast = [] }) {


return (

<section className="mt-16">


<h2

className="
text-3xl
md:text-4xl
font-bold
text-white
mb-8
"

>

Top Cast

</h2>




<div

className="
flex
gap-6
overflow-x-auto
pb-5
scrollbar-hide
"

>



{

cast.slice(0,12).map((actor,index)=>(


<motion.div


key={actor.id}


initial={{

opacity:0,

y:40

}}


animate={{

opacity:1,

y:0

}}


transition={{

delay:index * 0.08

}}



whileHover={{

scale:1.08

}}



className="
min-w-[160px]
bg-zinc-900
rounded-2xl
overflow-hidden
border
border-white/10
cursor-pointer
"

>



<div

className="
relative
h-56
overflow-hidden
"

>


<Image


src={

actor.profile_path

?

`https://image.tmdb.org/t/p/w300${actor.profile_path}`

:

"/no-image.png"

}


alt={actor.name}


fill


className="
object-cover
transition
duration-500
hover:scale-110
"


/>



<div

className="
absolute
inset-0
bg-gradient-to-t
from-black
via-transparent
"

></div>


</div>







<div

className="
p-4
"

>


<h3

className="
font-bold
text-white
truncate
"

>

{actor.name}

</h3>




<p

className="
text-gray-400
text-sm
mt-2
truncate
"

>

{actor.character}

</p>



</div>





</motion.div>


))


}



</div>


</section>


);


}