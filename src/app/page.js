import { 
  getTrendingMovies, 
  getPopularMovies 
} from "@/services/movieApi";


import HeroSlider from "@/components/home/HeroSlider";


import MovieSection from "@/components/home/MovieSection";




export default async function Home(){



  const trendingMovies = await getTrendingMovies();


  const popularMovies = await getPopularMovies();




  return (


    <main className="bg-black min-h-screen">


      {/* Hero Slider */}

      <HeroSlider

        movies={trendingMovies.results}

      />




      {/* Trending Movies */}

      <MovieSection

        title="Trending Movies"

        movies={trendingMovies.results}

      />





      {/* Popular Movies */}

      <MovieSection

        title="Popular Movies"

        movies={popularMovies.results}

      />



    </main>


  );


}