
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductsDetails from './pages/ProductDetails'
import ProductsList from './pages/ProductList'
import NotFound from './pages/NotFound'

function App() {


  return (
    <div>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />

        <Route path='/products' element={<Products />}>
          <Route index element={<ProductsList />} />
          <Route path=':id' element={<ProductsDetails />} />
        </Route>

        <Route path='*' element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
