import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userSlice'
import feedReducer from './feedSlice'

const apptStore = configureStore({
  reducer:  {
    user: userReducer,
    feed: feedReducer,
   },
})

export default apptStore