import type { ProductType } from '../types/ProductType'
import { QuantityStepper } from './QuantityStepper'

interface CardProps {
  product: ProductType
  isInCart: boolean
}

export default function ProductCard({ product, isInCart }: CardProps) {
  return (
    <article className="flex flex-col w-full relative animate-fade-in cursor-pointer p-4 rounded-2xl hover:bg-rose-300">
      
    {/* The <picture> tag automatically replaces the image file based on the width of the user's screen */}
    <picture className='block'>
      <source media='(min-width: 1280px)' srcSet={product.image.desktop} />
      <source media='(min-width: 768px)' srcSet={product.image.tablet} />
      <img
        src={product.image.mobile}
        alt={product.name}
        className='block w-full rounded-lg mb-6'
      />
    </picture>

      <QuantityStepper isInCart={isInCart} />

      <p className="mt-4 text-rose-400 font-normal">{product.category}</p>
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="font-bold text-red">${product.price.toFixed(2)}</p>
    </article>
  )
}