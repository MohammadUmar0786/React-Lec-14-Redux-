import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Counter'
import { Provider } from 'react-redux'
import store from './Store'
import { reactSlicer } from './Slicer1' // Just to check this in console.
import CustomCounter from './CustomCounter'

//console.log(store);

function App() {

  console.log(reactSlicer);

  return (
  
    <Provider store={store}>
     <Counter/>
     <CustomCounter/>
    </Provider>
  
  )
}

export default App
