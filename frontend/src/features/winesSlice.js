/** Import 'thingSlice' and add 'thing: thingSlice' to store */
/** Import '{getThing}' to component */

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

const initialState = {
  data: [],
  isLoading: false,
  error: null,
  selectedWine: null,
}

/** GET - Get all wines */
export const getWines = createAsyncThunk("wines/getWines", async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wines`)
    console.log("response :>> ", response)

    if (!response.ok) {
      throw new Error("Network error when getting wines")
    }

    console.log("Get wines successful")
    return response.json()
  } catch (error) {
    alert(error)
    throw error // Rethrow to ensure the rejected state in Redux
  }
})

/** POST - Add one wine */
export const postWine = createAsyncThunk("wines/postWine", async (newWine) => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wines`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newWine),
    })

    if (!response.ok) {
      throw new Error("Network error when posting wine")
    }
    console.log("Post wine successful")

    return response.json()
  } catch (error) {
    alert(error)
    throw error // Rethrow to ensure the rejected state in Redux
  }
})

/** PUT - Update one wine */
export const updateWine = createAsyncThunk(
  "wines/updateWine",
  async ({ id, updatedWine }) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wines/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedWine),
      })

      if (!response.ok) {
        throw new Error("Network error when updating wine")
      }

      console.log("Update wine successful")

      return response.json()
    } catch (error) {
      alert(error)
      throw error // Rethrow pour gérer l'état rejeté dans Redux
    }
  }
)

/** DELETE - Delete a Wine */
export const deleteWine = createAsyncThunk("wines/deleteWine", async (id) => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wines/${id}`, {
      method: "DELETE",
    })
    if (!response.ok) {
      throw new Error("Network error when deleting Thing")
    }
    console.log("Delete wine successful")

    return id // Returning the ID of the deleted item
  } catch (error) {
    alert(error)
    throw error // Rethrow to ensure the rejected state in Redux
  }
})

const wineSlice = createSlice({
  name: "wine",
  initialState,
  reducers: {
    selectWine: (state, action) => {
      state.selectedWine = action.payload /** Set selected Wine */
    },
  },
  extraReducers: (builder) => {
    builder
      /** Get Wines */
      .addCase(getWines.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getWines.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = action.payload
      })
      .addCase(getWines.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })

      /** Post Wine */
      .addCase(postWine.pending, () => {
        // state.isLoading = true
      })
      .addCase(postWine.fulfilled, (state, action) => {
        state.isLoading = false
        state.data.push(action.payload)
      })
      .addCase(postWine.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })

      /** Update Wine */
      .addCase(updateWine.fulfilled, (state, action) => {
        const index = state.data.findIndex(
          (wine) => wine._id === action.payload._id
        )
        if (index !== -1) {
          state.data[index] = action.payload
        }
      })
      .addCase(updateWine.rejected, (state, action) => {
        state.error = action.error.message
      })

      /** Delete Wine */
      .addCase(deleteWine.pending, (state) => {
        state.isLoading = false
      })
      .addCase(deleteWine.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = state.data.filter((item) => item._id !== action.payload)
      })
      .addCase(deleteWine.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
  },
})

export const { selectWine } = wineSlice.actions
export const selectWines = (state) => state.wine.wines
export const selectedWine = (state) => state.wine.selectedWine
export default wineSlice.reducer
