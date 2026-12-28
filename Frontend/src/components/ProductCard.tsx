import type { Product } from '../types'
import { QuantityStepper } from './QuantityStepper'
import AddToCartImage from '../../assets/images/icon-add-to-cart.svg'

interface CardProps {
  product: Product
}

export default function ProductCard({ product }: CardProps) {
  return (
    <article className="flex flex-col w-80 relative">
      <img
        src={product.image.desktop}
        alt={product.name}
        className="rounded-lg mb-6"
      />

      <button className='bg-white border border-rose-900 rounded-4xl w-6/10 h-12 flex items-center justify-center gap-2 absolute bottom-24 inset-x-0 mx-auto'>
        <img src={AddToCartImage} alt="Add to Cart image" />
        <p className='font-semibold text-rose-900 text-center'>Add to Cart</p>
      </button>

      <p className="mt-4 text-rose-400 font-normal">{product.category}</p>
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="font-bold text-red">${product.price.toFixed(2)}</p>
    </article>
  )
}