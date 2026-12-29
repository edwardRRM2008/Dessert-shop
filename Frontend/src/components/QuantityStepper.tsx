import incrementItem from '../../assets/images/icon-increment-quantity.svg'
import decrementItem from '../../assets/images/icon-decrement-quantity.svg'
import AddToCartImage from '../../assets/images/icon-add-to-cart.svg'

interface QuantityItemsProps {
  isInCart: boolean
}

export const QuantityStepper = ({ isInCart }: QuantityItemsProps) => {
  return isInCart ? (
    // This version of the button allows you to increase or decrease the product quantity
    <div className='bg-red rounded-4xl w-6/10 h-12 flex items-center justify-evenly gap-2 absolute bottom-24 inset-x-0 mx-auto hover:text-red hover:border-red'>
      <img src={decrementItem} alt="Decrement item" className='border border-white p-2 py-3 rounded-4xl cursor-pointer hover:bg-rose-500'/>
      <span className='text-white'>0</span>
      <img src={incrementItem} alt="Increment item" className='border border-white p-2 rounded-4xl cursor-pointer hover:bg-rose-500' />
    </div>
  ) : (
    // This version of the button allows you add the product to cart
    <button className='bg-white border border-rose-900 rounded-4xl w-6/10 h-12 flex items-center justify-center gap-2 absolute bottom-24 inset-x-0 mx-auto  cursor-pointer group hover:border-red'>
      <img src={AddToCartImage} alt="Add to Cart image" />
      <p className='font-semibold text-rose-900 text-center group-hover:text-red'>Add to Cart</p>
    </button>
  )
}