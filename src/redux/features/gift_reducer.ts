import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import GiftState from "../../interfaces/states/GiftState";
import { baseUrl } from "../../configs/constants";
import axios, { AxiosError } from "axios";
import ApiError from "../../interfaces/ApiError";
import CreateSystemGiftPayload from "../../interfaces/payloads/CreateSystemGiftPayload";

const initialState: GiftState = {
    available_free_gifts: 0,
    error: null,
    status_code: null,
    loading: false
}

export const checkAvailableFreeCoffee = createAsyncThunk(
    "gift/checkAvailableFreeCoffee",
    async (product_id: string) => {
        try{
            const response = await axios.get(`${baseUrl}/gifts/free/product/${product_id}/check`);
            return response.data;
        }catch(error){  
            throw ApiError.parseError(error as AxiosError) as string
        }
    }
)

export const createSystemGift = createAsyncThunk(
    "gift/createSystemGift",
    async (data: CreateSystemGiftPayload) => {
        try{
            const response = await axios.post(`${baseUrl}/gifts/system`, data);
            return response.data;
        }catch(error){
            throw ApiError.parseError(error as AxiosError) as string
        }
    }
)

const GiftReducer = createSlice({
    name: "GiftReducer",
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(checkAvailableFreeCoffee.fulfilled, (state, action) => {
            state.available_free_gifts = action.payload.quantity
            state.loading = false
            state.error = null
        })

        builder.addCase(checkAvailableFreeCoffee.rejected, (state, action) => {
            state.error = action.error.message as string
            state.loading = false
            state.available_free_gifts = 0
        })

        builder.addCase(checkAvailableFreeCoffee.pending, (state) => {
            state.loading = true
            state.error = null
            state.available_free_gifts = 0
        })

        builder.addCase(createSystemGift.fulfilled, (state) => {
            state.loading = false
            state.error = null
        })

        builder.addCase(createSystemGift.rejected, (state, action) => {
            state.error = action.error.message as string
            state.loading = false
        })

        builder.addCase(createSystemGift.pending, (state) => {
            state.loading = true
            state.error = null
        })
    }
})

export default GiftReducer.reducer