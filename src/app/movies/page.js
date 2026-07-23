import { getPopularMovies } from "@/services/movieApi";

import MovieCard from "@/components/movie/MovieCard";



export const metadata = {

title:"Movies | MovieVerse",

description:"Browse all popular movies"

};




export default async function MoviesPage(){



const data = await getPopularMovies();



return (


<main

className="
min-h-screen
bg-black
text-white
py-20
px-6
"

>



<div

className="
max-w-7xl
mx-auto
"

>



<h1

className="
text-5xl
font-bold
mb-10 text-center
"

>

All Movies 🎬

</h1>





<div

className="
grid
grid-cols-2
md:grid-cols-4
lg:grid-cols-5
gap-6
"

>


{

data.results.map((movie)=>(


<MovieCard

key={movie.id}

movie={movie}

/>


))

}



</div>



</div>



</main>


)


}