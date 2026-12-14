// NOTE: THIS SLICE IS STRICTLY FOR LEARNING PURPOSES. IT IS THEREFORE NOT LINKED TO ANY FILE OR FEATURE IN THIS PROJECT.

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  client: "",
  status: "loading",
};

const fetchClient = createAsyncThunk("client/fetchClient", async function () {
  console.log("Fetch client data");

  return fetchClient;
});

const clientSlice = createSlice({
  name: "",
  initialState,
  reducers: {
    updateClientInfo(state, action) {
      state.client = action.payload;
    },
  },
  extraReducers: (builder) =>
    builder.addCase(
      fetchClient.pending,
      (state, _action) => (state.status = "loading"),
    ),
});

export const { updateClientInfo } = clientSlice.actions;

export default clientSlice.reducer;

/*
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const fetchClientInfo = createAsyncThunk(
  "clent/fetchClientInfo",
  async function () {
    console.log("Get client information..");

    return fetchClientInfo;
  },
);

const initialState = {
  client: "",
};

const clientSlice = createSlice({
  name: "",
  initialState,
  reducers: {
    updateClientInfo(state, action) {
      state.client = action.payload;
    },
  },
  extraReducers: (builder) =>
    builder.addCase(
      fetchClientInfo.pending,
      (state, action) => (state.status = "loading"),
    ),
});

export const { updateClientInfo } = clientSlice.actions;

export default clientSlice.reducer;

*/
