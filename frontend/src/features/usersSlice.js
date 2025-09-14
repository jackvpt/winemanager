import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

const initialState = {
    data: null,
    isLoading: false,
    error: null
}


export const loginUser = createAsyncThunk("users/loginUser", async (userCredentials) => {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userCredentials),
        })
        console.log("loginUser slice response :>> ", response)

        if (!response.ok) {
            console.log("Network error with login credentials")
        }

        return response.json()
    } catch (error) {
        alert(error)
        throw error // Rethrow to ensure the rejected state in Redux
    }
})

export const usersSlice = createSlice({
    name: "users",
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false
                state.data = action.payload
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false
                console.log(action.error.message)
                if (action.error.message === "Request failed with status code 401") {
                    state.error = "Access denied ! Invalid credentials"
                } else {
                    state.error = action.error.message
                }
            })
    }
})

export default usersSlice.reducer
