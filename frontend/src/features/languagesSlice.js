import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    data: "FR"
}

export const languagesSlice = createSlice({
    name: "language",
    initialState,
    reducers: {
        change: (state, action) => {
            state.data = action.payload
        }
    }
})

export const { change } = languagesSlice.actions
export default languagesSlice.reducer
