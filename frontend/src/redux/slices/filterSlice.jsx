import { createSlice } from "@reduxjs/toolkit"



const initialState = {
    title: '', 
    author: '', 
    onlyFavorite: false
}

const filterSlice = createSlice({
    name: 'filter', 
    initialState,
    reducers: {
        setTitleFilter: (state, action)=> {
            // you can mutate state thanks to Immer library
            state.title = action.payload;

            // you can also return new satet as usually
            //return {...state, title: action.payload}
        },
        setAuthorFilter: (state, action) => {
            state.author = action.payload;
        },

        setOnlyFavoriteFilter: (state) => {
            state.onlyFavorite = !state.onlyFavorite;
        },
        
        resetFilters: () => {
            return initialState
        }
    }
})//hello


export const {setTitleFilter, setAuthorFilter, setOnlyFavoriteFilter, resetFilters} = filterSlice.actions

export const selectTitleFilter = (state) => state.filter.title

export const selectAuthorFilter = (state) => state.filter.author

export const selectOnlyFavoriteFilter = (state) => state.filter.onlyFavorite

export default filterSlice.reducer;