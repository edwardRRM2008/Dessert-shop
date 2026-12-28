import incrementItem from '../../assets/images/icon-increment-quantity.svg'
import decrementItem from '../../assets/images/icon-decrement-quantity.svg'

interface QuantityItemsProps {
  quantityItems: number
}

export const QuantityStepper = ({quantityItems}: QuantityItemsProps) => {
  return (
    <div className='rounded-3xl bg-red p-4'>
      <img src={decrementItem} alt="Decrement item" />
      {quantityItems}
      <img src={incrementItem} alt="Increment item" />
    </div>
  )
}
