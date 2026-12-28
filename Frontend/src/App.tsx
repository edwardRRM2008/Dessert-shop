import data from '../data.json';
import ProductCard from './components/ProductCard';
import Header from './components/Header';
import CardDrawer from './components/CardDrawer';
import { isProductInCart, getTotalQuantity } from './utils/cart';
import type { CartItem } from './utils/cart';

const cart: CartItem[] = [];

export const App = () => {
  return (
    <div className='mx-auto flex flex-col xl:flex-row xl:items-start gap-12 mt-24 w-9/10'>
      <main className='flex flex-col min-w-0 xl:flex-1'>
        <Header />

        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 mb-24 gap-7'>
          {data.map((product) => (
            <ProductCard
              key={product.name}
              product={product}
              isInCart={isProductInCart(cart, product.name)}
            />
          ))}
        </div>
      </main>

      <CardDrawer quantity={getTotalQuantity(cart)} />
    </div>
  )
}