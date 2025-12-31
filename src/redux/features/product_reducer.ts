import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { baseUrl } from "../../configs/constants";
import axios, { AxiosError } from "axios";
import ApiError from "../../interfaces/ApiError";
import ProductState from "../../interfaces/states/ProductState";

const initialState: ProductState = {
    products: [],
    currentProduct: null,
    loading: false,
    error: null,
    status_code: null
}

export const getAllProducts = createAsyncThunk(
    "product/getAllProducts",
    async () => {
        try{
            const response = await axios.get(`${baseUrl}/products`);

            return response.data;
        }catch(error){
            throw ApiError.parseError(error as AxiosError) as string
        }
    }
)

export const getProductsByCategory = createAsyncThunk(
    "product/getProductsByCategory",
    async (id: number) => {
        try{
            const response = await axios.get(`${baseUrl}/products/category/${id}`);

            return response.data;
        }catch(error){
            throw ApiError.parseError(error as AxiosError) as string
        }
    }
)

export const createProduct = createAsyncThunk(
    "product/createProduct",
    async (data: FormData) => {
        try{
            const response = await axios.post(`${baseUrl}/products`, data);

            return response.data
        }catch(error){
            throw ApiError.parseError(error as AxiosError) as string
        }
    }
)

export const deleteProduct = createAsyncThunk(
    "product/deleteProduct",
    async (id: number) => {
        try{
            const response = await axios.delete(`${baseUrl}/products/${id}`);

            return response.data
        }catch(error){
            throw ApiError.parseError(error as AxiosError) as string
        }
    }
)

export const deleteAllProducts = createAsyncThunk(
    "product/deleteAllProducts",
    async () => {
        try{
            const response = await axios.delete(`${baseUrl}/products`);

            return response.data
        }catch(error){
            throw ApiError.parseError(error as AxiosError) as string
        }
    }
)

const ProductReducer = createSlice({
    name: "ProductReducer",
    initialState: initialState,
    reducers: {
        setCurrentProduct: (state, action) => {
            state.currentProduct = action.payload
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getAllProducts.fulfilled,(state, action) => {
                state.loading = false
                state.error = null
                state.products = action.payload
            }
        )

        builder.addCase(getAllProducts.rejected,(state, action) => {
                state.error = action.error.message as string
            }
        )

        builder.addCase(getAllProducts.pending,(state) => {
                state.error = null
                state.loading = true
            }
        )

        builder.addCase(getProductsByCategory.fulfilled,(state, action) => {
                state.loading = false
                state.error = null
                state.products = action.payload
            }
        )

        builder.addCase(getProductsByCategory.rejected,(state, action) => {
                state.error = action.error.message as string
            }
        )

        builder.addCase(getProductsByCategory.pending,(state) => {
                state.error = null
                state.loading = true
            }
        )

        builder.addCase(createProduct.fulfilled,(state, action) => {
                state.currentProduct = action.payload
            }
        )

        builder.addCase(createProduct.rejected,(state, action) => {
                state.error = action.error.message as string
            }
        )

        builder.addCase(createProduct.pending,(state) => {
                state.error = null
                state.loading = true
            }
        )

        builder.addCase(deleteProduct.fulfilled,(state, action) => {
                state.error = null
                state.loading = false
                state.currentProduct = null
                state.products = state.products.filter(product => product.id != action.payload.id)
            }
        )

        builder.addCase(deleteProduct.rejected,(state, action) => {
                state.loading = false
                state.error = action.error.message as string
            }
        )

        builder.addCase(deleteProduct.pending,(state) => {
                state.error = null
            }
        )

        builder.addCase(deleteAllProducts.fulfilled,(state) => {
                state.error = null
                state.loading = false
                state.currentProduct = null
                state.products = []
            }
        )

        builder.addCase(deleteAllProducts.rejected,(state, action) => {
                state.error = action.error.message as string
                state.loading = false
            }
        )

        builder.addCase(deleteAllProducts.pending,(state) => {
                state.error = null
                state.loading = true
            }
        )
    }
})

export default ProductReducer.reducer

export const { setCurrentProduct } = ProductReducer.actions