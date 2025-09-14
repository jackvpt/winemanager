import { configureStore } from "@reduxjs/toolkit"
import authSlice from "./features/authSlice"
import usersSlice from "./features/usersSlice"
import winesSlice from "./features/winesSlice"
import categoriesSlice from "./features/categoriesSlice"
import languagesSlice from "./features/languagesSlice"

export const store = configureStore({
    reducer: {
        auth:authSlice,
        users: usersSlice,
        wines: winesSlice,
        categories: categoriesSlice,
        language:languagesSlice,
    }
})


