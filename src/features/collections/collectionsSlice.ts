import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import type { Collection } from '@/types/collections.types'

export const collectionsSlice = createSlice({
  name: 'collections',
  initialState: [] as Collection[],
  reducers: {
    setCollections: (_, action: PayloadAction<Collection[]>) => {
      return action.payload
    },
  },
})

export const { setCollections } = collectionsSlice.actions

export default collectionsSlice.reducer
