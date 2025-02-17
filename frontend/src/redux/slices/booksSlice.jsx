import { createSlice } from "@reduxjs/toolkit"
import  axios  from 'axios'
import createBookWithID from "../../utils/createBookWithID"

const initialState = []

const booksSlice = createSlice({
    name: 'books',
    initialState,
    reducers: {
        addBook: (state, action) => {
            state.push(action.payload)
        },
        deleteBook: (state, action) => {
            // один вариант решения 
//            const index = state.findIndex((book) => book.id === action.payload)
//            if (index !== -1){
//                state.splice(index, 1)
            return state.filter((book) => book.id !== action.payload)
        
        },
        toggleFavorite: (state, action) => {
            //book.id === action.payload ? {...book, isFavorite: !book.isFavorite} : book
            state.forEach((book) => {
                if(book.id === action.payload){
                    book.isFavorite = !book.isaFavorite
                }
            })
        }
        
    }
})




export const { addBook, deleteBook, toggleFavorite } = booksSlice.actions

export const thunkFunction = async(dispatch, getState) => {
    try {
        const res = await axios.get('http://localhost:5000/random-book')
    if(res.data && res.data.title && res.data.author){ // or if(res?.data?.title && res?.data?.author)
        dispatch(addBook(createBookWithID(res.data, "API")))
    }
    } catch (error) {
        console.log('Error fetching random book')
    }
}

export const selectBooks = (state) => state.books;

export default booksSlice.reducer;