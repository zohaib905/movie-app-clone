"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import {
  ChevronLeft,
  ChevronRight,
  Play
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import {
  addFavorite,
  removeFavorite
} from "@/redux/movieSlice";

import { getMovieTrailer } from "@/services/movieApi";


export default function Hero({

  movie,

  openTrailer,

  previousMovie,

  nextMovie

}) {



  const dispatch = useDispatch();



  const favorites = useSelector(

    (state)=>state.movies.favorites

  );



  const isFavorite = favorites.some(

    (item)=>item.id === movie.id

  );




  const imageUrl =

  `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;





  async function handleTrailer(){

  try{

    const data = await getMovieTrailer(movie.id);


    console.log("TRAILER DATA:", data);


    const trailerVideo = data.results?.find(

      (video)=>
        video.type === "Trailer" &&
        video.site === "YouTube"

    );


    console.log("FOUND TRAILER:", trailerVideo);



    if(trailerVideo){

      openTrailer(trailerVideo.key);

    }
    else{

      console.log("No YouTube Trailer Found");

    }


  }

  catch(error){

    console.log(error);

  }

}






  function handleFavorite(){


    if(isFavorite){


      dispatch(removeFavorite(movie.id));


    }

    else{


      dispatch(addFavorite(movie));


    }


  }







  return (


    <section

      className="
      relative
      min-h-[90vh]
      overflow-hidden
      "

    >





      {/* Background */}



      <motion.div


        key={movie.id}


        initial={{
          scale:1.1
        }}


        animate={{
          scale:1
        }}


        transition={{

          duration:6

        }}


        className="
        absolute
        inset-0
        "

      >



        <Image


          src={imageUrl}


          alt={movie.title}


          fill


          priority


          className="
          object-cover
          "

        />


      </motion.div>








      {/* Overlay */}



      <div

        className="
        absolute
        inset-0
        bg-gradient-to-r
        from-black
        via-black/80
        to-transparent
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

      />









      {/* Navigation */}



      <button


        onClick={previousMovie}


        className="
        absolute
        left-5
        top-1/2
        z-20
        -translate-y-1/2
        bg-black/50
        backdrop-blur-md
        text-white
        p-3
        rounded-full
        hover:scale-110
        transition
        "

      >

        <ChevronLeft size={35}/>


      </button>





      <button


        onClick={nextMovie}


        className="
        absolute
        right-5
        top-1/2
        z-20
        -translate-y-1/2
        bg-black/50
        backdrop-blur-md
        text-white
        p-3
        rounded-full
        hover:scale-110
        transition
        "

      >

        <ChevronRight size={35}/>


      </button>









      {/* Content */}



      <div

        className="
        relative
        z-10
        min-h-[90vh]
        flex
        items-end
        pb-24
        px-6
        md:px-20
        "

      >



        <motion.div


          key={movie.id}


          initial={{

            opacity:0,

            x:-80

          }}


          animate={{

            opacity:1,

            x:0

          }}


          transition={{

            duration:0.8

          }}



          className="
          max-w-3xl
          "

        >






          <span

            className="
            inline-block
            mb-5
            px-4
            py-2
            rounded-full
            bg-white/10
            backdrop-blur-md
            text-white
            border
            border-white/20
            "

          >

            🎬 Trending Movie

          </span>








          <h1

            className="
            text-5xl
            md:text-7xl
            font-black
            text-white
            leading-tight
            line-clamp-2
            "

          >

            {movie.title}

          </h1>







          <div

            className="
            flex
            gap-4
            mt-5
            "

          >


            <span

            className="
            bg-yellow-500/20
            text-yellow-400
            px-4
            py-2
            rounded-full
            "

            >

              ⭐ {movie.vote_average}

            </span>



            <span

            className="
            bg-white/10
            text-gray-300
            px-4
            py-2
            rounded-full
            "

            >

              {movie.release_date}

            </span>


          </div>







          <p

          className="
          mt-6
          text-gray-300
          text-lg
          line-clamp-3
          "

          >

            {movie.overview}

          </p>







          <div

          className="
          flex
          gap-5
          mt-8
          "

          >





            <button


            onClick={handleTrailer}


            className="
            flex
            items-center
            gap-3
            bg-white
            text-black
            px-8
            py-4
            rounded-full
            font-bold
            hover:scale-105
            transition
            "

            >

              <Play size={22}/>

              Watch Trailer

            </button>







            <button


            onClick={handleFavorite}


            className="
            bg-white/10
            backdrop-blur-md
            border
            border-white/20
            text-white
            px-8
            py-4
            rounded-full
            font-semibold
            hover:scale-105
            transition
            "

            >


              {

                isFavorite

                ?

                "❤️ Added"

                :

                "🤍 Favorite"

              }


            </button>






          </div>






        </motion.div>





      </div>






    </section>


  );


}