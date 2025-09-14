/** Import 'thingSlice' and add 'thing: thingSlice' to store */
/** Import '{getThing}' to component */


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

const initialState = {
  data: [],
  isLoading: false,
  error: null,
}

/** GET - Get all categories */
export const getCategories = createAsyncThunk("categories/getCategories", async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wines/categories`)
    console.log('response :>> ', response);

    if (!response.ok) {
      throw new Error("Network error when getting categories")
    }

    console.log("Get categories successful")
    return response.json()

  } catch (error) {
    alert(error)
    throw error // Rethrow to ensure the rejected state in Redux
  }
})

/** POST - Add one category */
export const postCategory = createAsyncThunk("categories/postCatgory", async (newCategory) => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wines/categories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newCategory),
    })

    if (!response.ok) {
      throw new Error("Network error when posting category")
    }

    return response.json()
  } catch (error) {
    alert(error)
    throw error // Rethrow to ensure the rejected state in Redux
  }
})


const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  extraReducers: (builder) => {
    builder
      /** Get Thing */
      .addCase(getCategories.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getCategories.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = action.payload
      })
      .addCase(getCategories.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
      /** Post Thing */
      .addCase(postCategory.pending, (state) => {
        state.isLoading = true
      })
      .addCase(postCategory.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = [...state.data, action.payload] // Add new item to data
      })
      .addCase(postCategory.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
  },
})

export default categoriesSlice.reducer