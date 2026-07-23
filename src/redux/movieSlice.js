import { createSlice } from "@reduxjs/toolkit";



const initialState = {


  favorites: []


};




const movieSlice = createSlice({


  name:"movies",


  initialState,



  reducers:{



    addFavorite:(state,action)=>{


      const movieExist = state.favorites.find(

        (movie)=>movie.id === action.payload.id

      );



      if(!movieExist){

        state.favorites.push(action.payload);

      }


    },





    removeFavorite:(state,action)=>{


      state.favorites = state.favorites.filter(

        (movie)=>movie.id !== action.payload

      );


    }





  }



});




export const {

addFavorite,

removeFavorite


}=movieSlice.actions;



export default movieSlice.reducer;