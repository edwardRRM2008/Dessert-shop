import CartEmpty from '../../assets/images/illustration-empty-cart.svg'
import RemoveIcon from '../../assets/images/icon-remove-item.svg'
import CarbonNeutralDelivery from '../../assets/images/icon-carbon-neutral.svg'
import { ConfirmOrderModal } from './ConfirmOrderModal';
import { useState } from 'react';
interface CardDrawerProp {
  quantity: number
}

export default function CardDrawer({ quantity }: CardDrawerProp) {

  const [openModal, setOpenModal] = useState<boolean>(false);

  return (
  <aside className="w-full xl:w-[clamp(16rem,27vw,32rem)] p-8 bg-white rounded-2xl flex flex-col mb-8 animate-fade-in">
    <h2 className="text-3xl text-red font-bold">Your cart ({quantity})</h2>
        {
          quantity 
            ? 
            <>
            <ul className='mt-6'>

              {/* First product invented */}
              <li className='flex justify-between mt-2 items-center border-b border-rose-100 pb-4'>
                <section className='flex flex-col gap-2'>

                <p className='text-rose-900 font-semibold'>Mazamorra Morada</p>

                <div className='flex gap-4'>
                  <p className='text-red font-semibold'>4x</p>
                  <p className='text-rose-400'>@ $3.50 <span className='font-semibold'>$14.00</span></p>
                </div>

                </section>

                <button className='bg-rose-50 p-1 rounded-full border-2 border-rose-400 hover:border-rose-900 cursor-pointer'>
                  <img src={RemoveIcon} className='size-4' />
                </button>

              </li>

              {/* Second product invented */}
              <li className='flex justify-between items-center mt-4 border-b border-rose-100 pb-4'>
                <section className='flex flex-col gap-2'>

                <p className='text-rose-900 font-semibold'>Picarones</p>

                <div className='flex gap-4'>
                  <p className='text-red font-semibold'>1x</p>
                  <p className='text-rose-400'>@ $4.00</p>
                </div>

                </section>

                <button className='bg-rose-50 p-1 rounded-full border-2 border-rose-400 hover:border-rose-900 cursor-pointer'>
                  <img src={RemoveIcon} className='size-4' />
                </button>

              </li>
            </ul>

            <div className='flex justify-between mt-8'>
              <p className='text-rose-900 font-normal'>Order Total</p>
              <span className='text-3xl font-bold'>$18.00</span>
            </div>

            <div className='flex bg-rose-100 rounded-2xl w-full justify-center gap-2 py-4 mt-6'>
              <img src={CarbonNeutralDelivery} alt="Carbon Neutral Delivery" />
              <p>This is a <span className='font-semibold'>carbon-neutral</span> delivery</p>
            </div>

            {/* This button apply a function passed as a prop that disables the confirmation modal window */}
            <button onClick={() => setOpenModal(!openModal)} className='bg-red rounded-4xl py-5 text-white text-xl mt-8 cursor-pointer hover:brightness-90'>
              Confirm Order
            </button>

            </>
            :
            <>
              {/* It's message indicating that no products have been added to the cart */}
              <img src={CartEmpty} className='size-40 m-auto mt-6' />
              <p className='text-center text-rose-500 font-semibold'>Your added items appear here</p>
            </>
        }

        {openModal && (
          <ConfirmOrderModal onClose={() => setOpenModal(false)} />
        )}    
    </aside>
  )
}
