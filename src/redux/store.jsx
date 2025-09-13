import { configureStore } from '@reduxjs/toolkit'
import productReducer from '../reducers/ProductSlice'
import listReducer from '../reducers/listSlice'

export default configureStore({
  reducer: {
    redProd : productReducer,
    list:listReducer
  }
})