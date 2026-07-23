import { NextResponse } from "next/server";


export async function GET(request,{params}){


const {id}=await params;


const url =
`${process.env.TMDB_BASE_URL}/movie/${id}/videos?api_key=${process.env.TMDB_API_KEY}`;



const res = await fetch(url);



if(!res.ok){

return NextResponse.json(
{
error:"Trailer fetch failed"
},
{
status:500
}
)

}



const data = await res.json();



const trailer = data.results.find(

(video)=>

video.type==="Trailer" &&
video.site==="YouTube"

);



return NextResponse.json(trailer || null);



}