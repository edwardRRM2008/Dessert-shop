import TiramisuThumbnail from '../../assets/images/image-tiramisu-thumbnail.jpg'
import PannaCottaThumbnail from '../../assets/images/image-panna-cotta-thumbnail.jpg'
import iconCheck from '../../assets/images/icon-order-confirmed.svg'

interface ConfirmOrderModalProps {
  onClose: () => void;
}

export const ConfirmOrderModal = ({ onClose }: ConfirmOrderModalProps) => {

  return (
  <div className='fixed inset-0 z-50 bg-black/50 flex items-end md:items-center md:justify-center'>
    
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='order-title'
      className='bg-white w-full md:max-w-[540px] rounded-t-2xl md:rounded-2xl p-6 md:p-9 max-h-[88vh] overflow-y-auto flex flex-col'
    >

      <img src={iconCheck} alt='Icon check' className='size-12' />
      <h2 id='order-title' className='text-4xl font-bold text-rose-900 mt-6'>Order Confirmed</h2>
      <p className='text-rose-500 mt-2'>We hope you enjoy your food!</p>



      <section aria-label='Order summary' className='bg-rose-50 rounded-2xl mt-8 p-8'>

        <ul>
              <li className='flex justify-between border-b border-rose-100 pb-4 items-center'>
                <div className='flex gap-2'>
                <img src={TiramisuThumbnail} alt="mazamorra" className='size-18 mr-2 rounded-xl' />

                <section className='flex flex-col justify-evenly'>

                <p className='text-rose-900 font-semibold'>Mazamorra Morada</p>

                <div className='flex gap-4'>
                  <p className='text-red font-semibold'>4x</p>
                  <p className='text-rose-400'>@ $3.50</p>
                </div>


                </section>
                </div>

                <span className='font-semibold text-rose-900'>$14.00</span>
              </li>



              <li className='flex justify-between border-b border-rose-100 pb-4 mt-4 items-center'>
                <div className='flex gap-2'>
                <img src={PannaCottaThumbnail} alt="mazamorra" className='size-18 mr-2 rounded-xl' />

                <section className='flex flex-col justify-evenly'>

                <p className='text-rose-900 font-semibold'>Picarones</p>

                <div className='flex gap-4'>
                  <p className='text-red font-semibold'>1x</p>
                  <p className='text-rose-400'>@ $4.00</p>
                </div>


                </section>
                </div>

                <span className='font-semibold text-rose-900'>$4.00</span>
              </li>

        </ul>

        <dl className='flex justify-between pt-8'>
          <dt>Order Total</dt>
          <dd className='font-bold text-rose-900 text-3xl'>$18.00</dd>
        </dl>

      </section>

      {/* This button adds the onClose property to onClick to disable the modal confirmation. */}
      <button
        type='button'
        className='bg-red text-white rounded-4xl p-4 mt-4 cursor-pointer'
        onClick={onClose}
      >
        Start New Order
      </button>
      
    </div>
  </div>
  )
}
