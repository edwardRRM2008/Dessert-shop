import CartEmpty from '../../assets/images/illustration-empty-cart.svg'

interface CardDrawerProp {
  quantity: number
}

export default function CardDrawer({ quantity }: CardDrawerProp) {
  return (
  <aside className="w-full xl:w-[clamp(16rem,27vw,32rem)] p-8 bg-white rounded-2xl flex flex-col">        <h2 className="text-3xl text-red font-bold">Your cart ({quantity})</h2>
        {
          quantity 
            ? 
              <h1>Carrito con productos</h1>
            :
            <>
              <img src={CartEmpty} className='size-40 m-auto mt-6' />
              <p className='text-center text-rose-500 font-semibold'>Your added items appear here</p>
            </>
        }
    </aside>
  )
}
