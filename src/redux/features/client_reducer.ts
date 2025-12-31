import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import ClientState from "../../interfaces/states/ClientState";
import axios, { AxiosError } from "axios";
import { baseUrl } from "../../configs/constants";
import ApiError from "../../interfaces/ApiError";
import Client from "../../interfaces/Client";

const initialState: ClientState = {
    client: null,
    error: null,
    status_code: null,
    loading: false,
    token: null
}

interface LoginClientResponse {
    client: Client,
    token: string
}

export const loginClient = createAsyncThunk(
    "client/loginClient",
    async (phone_number: string): Promise<LoginClientResponse> => {
        try{
            const response = await axios.post(`${baseUrl}/clients/login`,{phone_number});
            console.log(response.data);
            
            return response.data;
        }catch(error){
            throw ApiError.parseError(error as AxiosError) as string
        }
    }
)

const ClientReducer = createSlice({
    name: "ClientReducer",
    initialState: initialState,
    reducers: {
        logoutClient: (state) => {
            state.client = null
            state.token = null
        }
    },
    extraReducers: (builder) => {
        builder.addCase(loginClient.fulfilled,(state, action) => {
                state.loading = false
                state.error = null
                state.client = action.payload.client
                state.token = action.payload.token
            }
        )

        builder.addCase(loginClient.rejected,(state, action) => {
                state.client = null
                state.error = action.error.message as string
                state.loading = false
            }
        )

        builder.addCase(loginClient.pending,(state) => {
                state.error = null
                state.loading = true
            }
        )
    }
})

export default ClientReducer.reducer

export const { logoutClient } = ClientReducer.actions