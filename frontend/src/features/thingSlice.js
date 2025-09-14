/** Import 'thingSlice' and add 'thing: thingSlice' to store */
/** Import '{getThing}' to component */


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

const initialState = {
  data: [],
  isLoading: false,
  error: null,
}

/** GET - Get all Thing */
export const getThing = createAsyncThunk("thing/getThing", async () => {
  try {
    const response = await fetch("http://localhost:4000/wines/categories")
    console.log('response :>> ', response);

    if (!response.ok) {
      throw new Error("Network error when getting Thing")
    }

    console.log("getThing successful")
    return response.json()

  } catch (error) {
    alert(error)
    throw error // Rethrow to ensure the rejected state in Redux
  }
})

/** POST - Add one Thing */
export const postThing = createAsyncThunk("thing/postThing", async (newThing) => {
  try {
    const response = await fetch("http://localhost:4000/wines/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newThing),
    })
    console.log('response :>> ', response);

    if (!response.ok) {
      throw new Error("Network error when posting Thing")
    }
    console.log("postThing successful")

    return response.json()
  } catch (error) {
    alert(error)
    throw error // Rethrow to ensure the rejected state in Redux
  }
})

/** DELETE - Delete a Thing */
export const deleteThing = createAsyncThunk("thing/deleteThing", async (id) => {
  try {
    const response = await fetch(`http://localhost:4000/wines/${id}`, {
      method: "DELETE",
    })
    if (!response.ok) {
      throw new Error("Network error when deleting Thing")
    }
    console.log("deleteThing successful")

    return id // Returning the ID of the deleted item
  } catch (error) {
    alert(error)
    throw error // Rethrow to ensure the rejected state in Redux
  }
})


const thingSlice = createSlice({
  name: "thing",
  initialState,
  extraReducers: (builder) => {
    builder
      /** Get Thing */
      .addCase(getThing.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getThing.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = action.payload
      })
      .addCase(getThing.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })

      /** Post Thing */
      .addCase(postThing.pending, (state) => {
        state.isLoading = false /** Don't write isLoading=true to avoid page display change */
      })
      .addCase(postThing.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = [...state.data, action.payload] // Add new item to data
      })
      .addCase(postThing.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })

      /** Delete Thing */
      .addCase(deleteThing.pending, (state) => {
        state.isLoading = false /** Don't write isLoading=true to avoid page display change */
      })
      .addCase(deleteThing.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = state.data.filter((item) => item._id !== action.payload) // Remove the deleted item from the list
      })
      .addCase(deleteThing.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
  },
})

export default thingSlice.reducer