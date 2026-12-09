import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userSlice'

const apptStore = configureStore({
  reducer:  {
    user: userReducer,
   },
})

export default apptStore