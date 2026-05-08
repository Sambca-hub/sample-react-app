import React from 'react'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Review from './components/Review'
import Products from './components/Products'
import Counter from './components/Counter'

const App = () => {
  return (
    <div><center>
       <Home/>
       <About/>
       <Contact/>
       <Review/>
       <Products/>
       <Counter/>
    </center></div>
  )
}

export default App