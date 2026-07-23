"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";


export default function SimilarMovies({ movies = [] }) {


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

You May Also Like

</h2>




<div

className="
grid
grid-cols-2
md:grid-cols-4
lg:grid-cols-6
gap-6
"

>


{

movies.slice(0,12).map((movie,index)=>(


<Link

href={`/movie/${movie.id}`}

key={movie.id}

>


<motion.div


initial={{

opacity:0,

y:40

}}


animate={{

opacity:1,

y:0

}}


transition={{

delay:index*0.05

}}



whileHover={{

scale:1.08

}}



className="
bg-zinc-900
rounded-xl
overflow-hidden
cursor-pointer
border
border-white/10
"

>



<div

className="
relative
h-72
"

>


<Image


src={

movie.poster_path

?

`https://image.tmdb.org/t/p/w500${movie.poster_path}`

:

"/no-image.png"

}


alt={movie.title}


fill


className="
object-cover
"




/>


</div>







<div className="p-3">


<h3

className="
text-white
font-semibold
truncate
"

>

{movie.title}

</h3>



<p

className="
text-yellow-400
text-sm
mt-2
"

>

⭐ {movie.vote_average}

</p>



</div>




</motion.div>


</Link>


))


}



</div>


</section>


);


}