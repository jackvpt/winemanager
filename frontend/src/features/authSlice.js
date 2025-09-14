import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new Error("Connection error");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

let initialState = {
  firstName: null,
  lastName: null,
  privileges: null,
  isLoggedIn: false,
  token: null,
  loading: false,
  error: null,
}

const authData = JSON.parse(localStorage.getItem("authorizationData"))

if (authData) {
  initialState.firstName = authData.firstName
  initialState.lastName = authData.lastName
  initialState.privileges = authData.privileges
  initialState.isLoggedIn = authData.isLoggedIn
  initialState.token = authData.token || null
}

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    logout: (state) => {
      localStorage.removeItem("authorizationData");
      state.isLoggedIn = false;
      state.token = null;
      state.firstName = null,
        state.lastName = null,
        state.privileges = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true
        state.token = action.payload.token
        state.firstName = action.payload.firstName
        state.lastName = action.payload.lastName
        state.privileges = action.payload.privileges
        const authData = {
          "token": state.token,
          "firstName": state.firstName,
          "lastName": state.lastName,
          "isLoggedIn": state.isLoggedIn,
          "privileges": state.privileges
        }
        localStorage.setItem("authorizationData", JSON.stringify(authData));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
