import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "./FavoriteButton";


export default function MovieCard({ movie }) {


  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;



  return (

    <Link href={`/movies/${movie.id}`}>


      <div

        className="
        bg-gray-900
        rounded-xl
        overflow-hidden
        border
        border-gray-800
        hover:border-blue-500
        hover:scale-105
        transition
        duration-300
        cursor-pointer
        "

      >



        {/* Poster Image */}


        <div

          className="
          relative
          "

        >


          <Image

            src={imageUrl}

            alt={movie.title}

            width={500}

            height={750}

            className="
            w-full
            h-72
            object-cover
            "

          />



          <FavoriteButton movie={movie}/>



        </div>






        <div className="p-4">



          <h2

            className="
            text-xl
            font-bold
            text-white
            "

          >

            {movie.title}

          </h2>





          <p

            className="
            text-yellow-400
            mt-2
            "

          >

            ⭐ {movie.vote_average}

          </p>





          <p

            className="
            text-gray-400
            text-sm
            mt-2
            "

          >

            {movie.release_date}

          </p>



        </div>



      </div>


    </Link>

  );

}