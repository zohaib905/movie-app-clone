"use client";


import { useState } from "react";
import { Play } from "lucide-react";

import { getMovieTrailer } from "@/services/movieApi";

import TrailerModal from "@/components/home/TrailerModal";




export default function MovieTrailer({ movieId }) {



const [trailer,setTrailer] = useState(null);

const [loading,setLoading] = useState(false);





async function handleTrailer(){


try{


setLoading(true);



const data = await getMovieTrailer(movieId);



const trailerVideo = data.results?.find(

(video)=>

video.type === "Trailer" &&

video.site === "YouTube"

);





if(trailerVideo){

setTrailer(trailerVideo.key);

}

else{

alert("Trailer not available");

}



}

catch(error){

console.log(error);

alert("Failed to load trailer");

}

finally{

setLoading(false);

}


}





return (

<>



<button


onClick={handleTrailer}


disabled={loading}


className="
flex
items-center
gap-3
bg-red-600
hover:bg-red-700
px-8
py-4
rounded-full
font-bold
transition
disabled:opacity-50
"


>


<Play size={22}/>


{

loading

?

"Loading..."

:

"Watch Trailer"

}


</button>








{

trailer &&

(

<TrailerModal


videoId={trailer}


onClose={()=>setTrailer(null)}


/>

)

}



</>


)



}