import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import ProductNotFound from './pages/ProductNotFound'

export const App = () => {
  
  return (
    <div>
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/product' element={<ProductDetail />} />
            <Route path='/not-found' element={<ProductNotFound />} />
        </Routes>
    </div>
  )
}