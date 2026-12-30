import ProductCard from './components/ProductCard';
import data from '../data.json'
import Header from './components/Header';
import CardDrawer from './components/CardDrawer';
import { Routes } from 'react-router'

export const App = () => {
  
  return (
    <div className='mx-auto flex flex-col xl:flex-row xl:items-start gap-8 mt-24 w-9/10'>
      <main className='flex flex-col min-w-0 xl:flex-1'>
        <Header />

        {/* List rendering of products */}
        <div className='grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 mb-24 gap-7'>
          {data.desserts.map((product) => (
            <ProductCard
              key={product.name}
              product={product}
              isInCart={false}
            />
          ))}
        </div>

      </main>

      <CardDrawer quantity={5} />

    </div>
  )
}