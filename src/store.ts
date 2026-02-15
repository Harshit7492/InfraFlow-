import { configureStore } from '@reduxjs/toolkit'
import { baseApi } from '@/utils/baseApi'
import layoutReducer from '@/lib/redux/layoutSlice'

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer, //auto generated reducers for RTK Query
    layout:layoutReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
  devTools: process.env.NODE_ENV !== 'production',
})
export type RootState = ReturnType<typeof store.getState>   // Infer the `RootState` type from the store itself
export type AppDispatch = typeof store.dispatch // Infer the `AppDispatch` type from the store itself
