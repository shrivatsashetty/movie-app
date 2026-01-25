import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: {},
};

export const selectedMovieSlice = createSlice({
    name: "selectedMovie",
    initialState,
    reducers: {
        setSelectedMovie: (state, action) => {
            state.value = action.payload;
        }
    },
});

// Action creators are generated for each case reducer function
export const {setSelectedMovie } = selectedMovieSlice.actions;

export default selectedMovieSlice.reducer;
