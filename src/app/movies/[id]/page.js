import Image from "next/image";

import {
  getMovieDetails,
  getMovieCredits,
  getSimilarMovies
} from "@/services/movieApi";

import Cast from "@/components/movie/Cast";
import SimilarMovies from "@/components/movie/SimilarMovies";
import MovieInfo from "@/components/movie/MovieInfo";
import MovieTrailer from "@/components/movie/MovieTrailer";




export async function generateMetadata({ params }) {


  const { id } = await params;


  const movie = await getMovieDetails(id);



  return {

    title: `${movie.title} | Movie App`,

    description: movie.overview,

  };


}






export default async function MovieDetails({ params }) {


  const { id } = await params;


  const movie = await getMovieDetails(id);


  const credits = await getMovieCredits(id);


  const similar = await getSimilarMovies(id);




  const backdropImage =
  `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;



  const posterImage =
  `https://image.tmdb.org/t/p/w500${movie.poster_path}`;



  return (

    <main className="bg-black min-h-screen text-white">





      {/* Background Hero */}

      <div
        className="
        relative
        h-[70vh]
        "
      >


        <Image

          src={backdropImage}

          alt={movie.title}

          fill

          priority

          className="
          object-cover
          opacity-40
          "

        />


        <div

          className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black
          "

        />


      </div>








      <section

        className="
        max-w-6xl
        mx-auto
        px-6
        -mt-40
        relative
        "

      >






        <div

          className="
          grid
          md:grid-cols-3
          gap-10
          "

        >






          {/* Movie Poster */}


          <Image

            src={posterImage}

            alt={movie.title}

            width={500}

            height={750}

            className="
            rounded-2xl
            shadow-2xl
            "

          />








          <div className="md:col-span-2">





            {/* Movie Title */}

            <MovieInfo

              movie={movie}

            />







            {/* Movie Stats */}

            <div

              className="
              flex
              gap-5
              mt-5
              text-gray-300
              flex-wrap
              "

            >


              <span>

                ⭐ {movie.vote_average}

              </span>



              <span>

                📅 {movie.release_date}

              </span>



              <span>

                ⏱ {movie.runtime} min

              </span>


            </div>








            {/* Trailer Button */}

            <div className="mt-6">


              <MovieTrailer

                movieId={movie.id}

              />


            </div>









            {/* Genres */}


            <div className="flex gap-3 mt-6 flex-wrap">


              {
                movie.genres?.map((genre)=>(

                  <span

                    key={genre.id}

                    className="
                    bg-gray-800
                    px-4
                    py-2
                    rounded-full
                    "

                  >

                    {genre.name}

                  </span>


                ))
              }


            </div>









            {/* Overview */}


            <p

              className="
              mt-8
              text-gray-300
              leading-relaxed
              text-lg
              "

            >

              {movie.overview}

            </p>






          </div>





        </div>









        {/* Cast Section */}


        <Cast

          cast={credits.cast}

        />









        {/* Similar Movies Section */}


        <SimilarMovies

          movies={similar.results}

        />







      </section>





    </main>

  );


}