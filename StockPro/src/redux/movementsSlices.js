import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";

export const fetchMovements = createAsyncThunk("movements/fetch", async () => {
  const res = await api.get("/movements");
  return res.data;
});

export const addMovement = createAsyncThunk("movements/add", async (newMovement) => {
  const res = await api.post("/movements", newMovement);
  return res.data;
});

export const deleteMovement = createAsyncThunk("movements/delete", async (id) => {
  await api.delete(`/movements/${id}`);
  return id;
});

const movementsSlice = createSlice({
  name: "movements",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovements.pending, (state) => { state.loading = true; })
      .addCase(fetchMovements.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(addMovement.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(deleteMovement.fulfilled, (state, action) => {
        state.list = state.list.filter(m => m.id !== action.payload);
      });
  },
});

export default movementsSlice.reducer;