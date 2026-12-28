import data from '../data.json';
import ProductCard from './components/ProductCard';
import Header from './components/Header';
import CardDrawer from './components/CardDrawer';
import { useState } from 'react';

export const App = () => {
  const [cart, setCart] = useState([]);

  return (
    <div className='mx-auto flex gap-16 mt-24 w-9/10 items-start'>

    <main className='flex flex-col'>
    <Header />

    <div className="flex-1 grid grid-cols-3 mb-24 gap-7">

      {data.map((product) => (
        <ProductCard key={product.name} product={product}/>
      ))}

    </div>

    </main>

    <CardDrawer quantity={0}/>

    </div>
  )
}
