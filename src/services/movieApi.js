const BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = "0b1e26bc3d022f9d7cbaa0978df27c8c";



// Trending Movies

export async function getTrendingMovies() {

  const res = await fetch(
    `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`,
    {
      cache:"no-store"
    }
  );


  if(!res.ok){

    throw new Error("Failed to fetch trending movies");

  }


  return res.json();

}





// Popular Movies

export async function getPopularMovies() {


  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`,
    {
      cache:"no-store"
    }
  );


  if(!res.ok){

    throw new Error("Failed to fetch popular movies");

  }


  return res.json();

}





// Movie Details

export async function getMovieDetails(id){


  const res = await fetch(

    `${BASE_URL}/movie/${id}?api_key=${API_KEY}`,

    {
      cache:"no-store"
    }

  );


  if(!res.ok){

    throw new Error("Failed to fetch movie details");

  }


  return res.json();


}





// Search Movies

export async function searchMovies(query){


  const res = await fetch(

    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`,

    {
      cache:"no-store"
    }

  );


  if(!res.ok){

    throw new Error("Failed to search movies");

  }


  return res.json();


}





// Movie Trailer

export async function getMovieTrailer(id){


  const res = await fetch(

    `${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`,

    {
      cache:"no-store"
    }

  );


  if(!res.ok){

    throw new Error("Failed to fetch trailer");

  }


  return res.json();


}





// Movie Cast

export async function getMovieCredits(id){


  const res = await fetch(

    `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`,

    {
      cache:"no-store"
    }

  );


  if(!res.ok){

    throw new Error("Failed to fetch credits");

  }


  return res.json();


}





// Similar Movies

export async function getSimilarMovies(id){


  const res = await fetch(

    `${BASE_URL}/movie/${id}/similar?api_key=${API_KEY}`,

    {
      cache:"no-store"
    }

  );


  if(!res.ok){

    throw new Error("Failed to fetch similar movies");

  }


  return res.json();


}