"use client";


import { motion } from "framer-motion";
import MovieCard from "@/components/movie/MovieCard";



export default function MovieSection({ title, movies }) {



return (


<section

className="
bg-black
text-white
px-6
md:px-12
py-10
"

>



<motion.h2

initial={{
opacity:0,
x:-40
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:0.6
}}

viewport={{
once:true
}}

className="
text-3xl
md:text-4xl
font-bold
mb-8
"

>

{title}

</motion.h2>





<div

className="
flex
gap-6
overflow-x-auto
scrollbar-hide
pb-5
"

>


{

movies.map((movie,index)=>(



<motion.div

key={movie.id}


initial={{
opacity:0,
y:50
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
duration:0.4,
delay:index*0.05
}}


viewport={{
once:true
}}


className="
min-w-[200px]
md:min-w-[240px]
"


>


<MovieCard

movie={movie}

/>


</motion.div>



))

}



</div>



</section>


)


}