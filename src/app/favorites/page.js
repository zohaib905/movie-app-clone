"use client";


import { useSelector } from "react-redux";
import MovieCard from "@/components/movie/MovieCard";



export default function FavoritesPage(){



const favorites = useSelector(

(state)=>state.movies.favorites

);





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
mb-10
"

>

❤️ My Favorites

</h1>






{

favorites.length === 0 ? (



<div

className="
text-center
text-gray-400
text-xl
py-20
"

>

No favorite movies yet 🎬

</div>



) : (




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

favorites.map((movie)=>(


<MovieCard

key={movie.id}

movie={movie}

/>


))


}



</div>



)

}




</div>


</main>


)



}