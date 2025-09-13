import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
  name: "list",
  initialState: {
   value:[]
  },
  reducers: {
    setter:(state,action)=>{
        state.value = action.payload
    }
  },
});


export const { setter } = counterSlice.actions;

export default counterSlice.reducer;
