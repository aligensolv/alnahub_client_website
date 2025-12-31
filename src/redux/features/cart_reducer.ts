import {  createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import CartState from "../../interfaces/states/CartState";
import axios, { AxiosError } from "axios";
import { baseUrl } from "../../configs/constants";
import ApiError from "../../interfaces/ApiError";
import CreateOrderPayload from "../../interfaces/payloads/CreateOrderPayload";

const initialState: CartState = {
    cart: {
        items: [],
        total_price: 0,
    },   
    error: null,
    status_code: null,
    loading: false
}

export const createOrder = createAsyncThunk(
    "cart/completeOrder",
    async (payload: CreateOrderPayload) => {
        try{
            const response = await axios.post(`${baseUrl}/orders`, payload);
            return response.data;
        }catch(error){
            throw ApiError.parseError(error as AxiosError) as string
        }
    }
)

const CartReducer = createSlice({
    name: "CartReducer",
    initialState: initialState,
    reducers: {
        pushToCart(state, action){
            state.cart.items.push({
                id: Math.floor((Math.random() * 100000000)).toString(),
                product: action.payload.product,
                category: action.payload.category,
                quantity: 1
            })
            state.cart.total_price += action.payload.product.price
        },
        clearCart(state){
            state.cart = {
                items: [],
                total_price: 0
            }
        },
        increaseQuantity(state, action){
            const itemIndex = state.cart.items.findIndex(item => item.id === action.payload)
            state.cart.items[itemIndex].quantity += 1
            // state.cart.total_price += state.cart.items[itemIndex].product.price
        },
        decreaseQuantity(state, action){
            const itemIndex = state.cart.items.findIndex(item => item.id === action.payload)
            state.cart.items[itemIndex].quantity -= 1
            // state.cart.total_price -= state.cart.items[itemIndex].product.price
        },

        removeFromCart(state, action){
            state.cart.items = state.cart.items.filter(item => item.id != action.payload)
        }
    },
    extraReducers: (builder) => {
        builder.addCase(createOrder.fulfilled, (state) => {
            state.loading = false
            state.error = null
            // state.cart = {
            //     items: [],
            //     total_price: 0
            // }
        })

        builder.addCase(createOrder.rejected, (state, action) => {
            state.error = action.error.message as string
            state.loading = false
        })

        builder.addCase(createOrder.pending, (state) => {
            state.error = null
            state.loading = true
        })
    }
})

export default CartReducer.reducer

export const { pushToCart, clearCart, increaseQuantity, decreaseQuantity, removeFromCart } = CartReducer.actions