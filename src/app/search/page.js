import { searchMovies } from "@/services/movieApi";
import MovieCard from "@/components/movie/MovieCard";



export default async function SearchPage({ searchParams }) {


  const { query } = await searchParams;



  if(!query){

    return (

      <main
      className="
      bg-black
      min-h-screen
      text-white
      p-10
      "
      >

        <h1 className="text-4xl font-bold">

          Search Movies

        </h1>

      </main>

    )

  }





  const data = await searchMovies(query);




  return (

    <main

    className="
    bg-black
    min-h-screen
    text-white
    p-10
    "

    >



      <h1

      className="
      text-4xl
      font-bold
      "

      >

        Search Results For:
        {" "}
        {query}

      </h1>







      <div

      className="
      grid
      grid-cols-2
      md:grid-cols-4
      lg:grid-cols-6
      gap-6
      mt-10
      "

      >



      {

        data.results?.map((movie)=>(


          <MovieCard

          key={movie.id}

          movie={movie}

          />


        ))

      }



      </div>




    </main>

  )


}