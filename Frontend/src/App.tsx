import data from '../data.json';
import ProductCard from './components/ProductCard';
import Header from './components/Header';
import CardDrawer from './components/CardDrawer';
import { isProductInCart, getTotalQuantity } from './utils/cart';
import type { CartItem } from './utils/cart';

const cart: CartItem[] = [];

export const App = () => {
  return (
    <div className='mx-auto flex items-start gap-16 mt-24 w-9/10'>
      <main className='flex flex-col'>
        <Header />

        <div className="flex-1 grid grid-cols-3 mb-24 gap-7">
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