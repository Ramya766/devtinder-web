import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userSlice'
import feedReducer from './feedSlice'
import connectionReducer from './connectionSlice'

const apptStore = configureStore({
  reducer:  {
    user: userReducer,
    feed: feedReducer,
    connections : connectionReducer,
   },
})

export default apptStore