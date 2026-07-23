"use client";


import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";

import { addFavorite, removeFavorite } from "@/redux/movieSlice";



export default function FavoriteButton({movie}){


const dispatch = useDispatch();



const favorites = useSelector(

(state)=>state.movies.favorites

);





const isFavorite = favorites.some(

(item)=>item.id === movie.id

);






function handleFavorite(e){


e.preventDefault();

e.stopPropagation();



if(isFavorite){


dispatch(removeFavorite(movie.id));


}
else{


dispatch(addFavorite(movie));


}


}






return (


<motion.button


whileTap={{
scale:0.8
}}


whileHover={{
scale:1.15
}}



onClick={handleFavorite}



className="
absolute
top-3
right-3
z-10
bg-black/70
backdrop-blur-md
rounded-full
w-11
h-11
flex
items-center
justify-center
text-xl
border
border-white/20
transition
"


>


{

isFavorite ? "❤️" : "🤍"

}



</motion.button>



)


}