import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";

export const fetchSuppliers = createAsyncThunk("suppliers/fetch", async () => {
  const res = await api.get("/suppliers");
  return res.data;
});

export const addSupplier = createAsyncThunk("suppliers/add", async (newSupplier) => {
  const res = await api.post("/suppliers", newSupplier);
  return res.data;
});

export const updateSupplier = createAsyncThunk("suppliers/update", async (updatedSupplier) => {
  const res = await api.put(`/suppliers/${updatedSupplier.id}`, updatedSupplier);
  return res.data;
});

export const deleteSupplier = createAsyncThunk("suppliers/delete", async (id) => {
  await api.delete(`/suppliers/${id}`);
  return id;
});

const suppliersSlice = createSlice({
  name: "suppliers",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuppliers.pending, (state) => { state.loading = true; })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(addSupplier.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(updateSupplier.fulfilled, (state, action) => {
        const index = state.list.findIndex(s => s.id === action.payload.id);
        state.list[index] = action.payload;
      })
      .addCase(deleteSupplier.fulfilled, (state, action) => {
        state.list = state.list.filter(s => s.id !== action.payload);
      });
  },
});

export default suppliersSlice.reducer;