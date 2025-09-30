import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../features/counter/counterSlice'
import { Provider } from 'react-redux'

export default configureStore({
  reducer: {
    counter: counterReducer
  }
})

//steps: 
// 1.create store
// 2. wrap app component under Provider
// 3. create SLice
// 4.register reducer in store