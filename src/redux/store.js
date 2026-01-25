import { configureStore } from '@reduxjs/toolkit'
import selectedMovieReducer from "./selectedMovie/selectedMovieSlice"

export const store = configureStore({
  reducer: {
    selectedMovie: selectedMovieReducer,
  },
})