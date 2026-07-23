"use client";


import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";



export default function Navbar(){


const [query,setQuery] = useState("");

const router = useRouter();



function handleSearch(e){


e.preventDefault();



if(query.trim()){


router.push(`/search?query=${query}`);


}


}




return (

<nav

className="
bg-black
text-white
border-b
border-gray-800
px-6
py-5
flex
items-center
justify-between
"

>


<Link

href="/"

className="
text-2xl
font-bold
text-blue-400
"

>

🎬 MovieApp

</Link>





<div

className="
hidden
md:flex
gap-8
"

>


<Link href="/">
Home
</Link>


<Link href="/search">
Search
</Link>


<Link href="/movies">
Movies
</Link>
<Link 
href="/favorites"
className="
text-white
hover:text-red-500
transition
"
>

❤️ Favorites

</Link>


</div>





<form

onSubmit={handleSearch}

className="
flex
gap-2
"

>


<input


value={query}


onChange={(e)=>setQuery(e.target.value)}


placeholder="Search movies..."


className="
bg-gray-900
border
border-gray-700
rounded-full
px-5
py-2
outline-none
"




/>



<button

className="
bg-blue-600
px-5
py-2
rounded-full
"

>

Search

</button>


</form>



</nav>

)


}