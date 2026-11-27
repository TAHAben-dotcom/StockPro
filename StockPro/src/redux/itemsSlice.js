import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";

export const fetchItems = createAsyncThunk("items/fetch", async () => {
  const res = await api.get("/items");
  return res.data;
});

export const addItem = createAsyncThunk("items/add", async (newItem) => {
  const res = await api.post("/items", newItem);
  return res.data;
});

export const updateItem = createAsyncThunk("items/update", async (updatedItem) => {
  const res = await api.put(`/items/${updatedItem.id}`, updatedItem);
  return res.data;
});

export const deleteItem = createAsyncThunk("items/delete", async (id) => {
  await api.delete(`/items/${id}`);
  return id;
});

const itemsSlice = createSlice({
  name: "items",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => { state.loading = true; })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(addItem.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(updateItem.fulfilled, (state, action) => {
        const index = state.list.findIndex(i => i.id === action.payload.id);
        state.list[index] = action.payload;
      })
      .addCase(deleteItem.fulfilled, (state, action) => {
        state.list = state.list.filter(i => i.id !== action.payload);
      });
  },
});

export default itemsSlice.reducer;