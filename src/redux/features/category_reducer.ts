import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { baseUrl } from "../../configs/constants";
import axios, { AxiosError } from "axios";
import CategoryState from "../../interfaces/states/CategoryState";
import ApiError from "../../interfaces/ApiError";

const initialState: CategoryState = {
    categories: [],
    currentCategory: null,
    loading: false,
    error: null,
    status_code: null
}

export const getAllCategories = createAsyncThunk(
    "category/getAllCategories",
    async () => {
        try{
            const response = await axios.get(`${baseUrl}/categories`);

            return response.data;
        }catch(error){
            throw ApiError.parseError(error as AxiosError) as string
        }
    }
)



const CategoryReducer = createSlice({
    name: "CategoryReducer",
    initialState: initialState,
    reducers: {
        setCurrentCategory: (state, action) => {
            state.currentCategory = action.payload
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getAllCategories.fulfilled,(state, action) => {
                state.loading = false
                state.error = null
                state.categories = action.payload
            }
        )

        builder.addCase(getAllCategories.rejected,(state, action) => {
                state.error = action.error.message as string
            }
        )

        builder.addCase(getAllCategories.pending,(state) => {
                state.error = null
                state.loading = true
            }
        )
    }
})

export default CategoryReducer.reducer

export const { setCurrentCategory } = CategoryReducer.actions