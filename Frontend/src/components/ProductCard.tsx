import type { Product } from '../ProductType'
import { QuantityStepper } from './QuantityStepper'

interface CardProps {
  product: Product
  isInCart: boolean
}

export default function ProductCard({ product, isInCart }: CardProps) {
  return (
    <article className="flex flex-col w-80 relative">
      <img
        src={product.image.desktop}
        alt={product.name}
        className="rounded-lg mb-6"
      />
      
      <QuantityStepper isInCart={isInCart} />

      <p className="mt-4 text-rose-400 font-normal">{product.category}</p>
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="font-bold text-red">${product.price.toFixed(2)}</p>
    </article>
  )
}