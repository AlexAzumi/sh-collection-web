import { configureStore } from '@reduxjs/toolkit'

import collectionsReducer from '@/features/collections/collectionsSlice'

const store = configureStore({
  reducer: {
    collections: collectionsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store
