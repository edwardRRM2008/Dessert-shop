import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import CardDrawer from '../components/CardDrawer';
import { fetchDesserts, fetchDessertById, updateDessert, deleteDessert } from '../api/routes/desserts';
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

export default function Home() {

  const { data, isPending ,isLoading, isFetching, isError, error } = useQuery({
    queryKey: ['products'],
    queryFn: fetchDesserts
  });
 
  return (
    <div className='mx-auto flex flex-col xl:flex-row xl:items-start gap-8 mt-24 w-9/10'>
      <main className='flex flex-col min-w-0 xl:flex-1'>
        {
        isError ? (
            <p>Error: {error.message}</p>
        ) : ( isPending ? (
            <div className='bg-rose-300 w-1/2 h-16 rounded-2xl mb-8 animate-pulse'></div>
          ) : (
            <Header />
          )
        )

        }

        {/* List rendering of products */}
        <div className='grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 mb-24 gap-7'>

          {isError ? (
            <p className='text-3xl text-red font-bold text-center'>❌ Error: {error.message}</p>
          ) : ( isPending ? (
              Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="animate-pulse rounded-xl bg-rose-300 h-96 w-full flex flex-col p-8 justify-between" >
                <div className='bg-rose-400 w-full rounded-2xl h-3/4 animate-pulse'></div>
                <section className='flex flex-col gap-2'>
                  <div className='bg-rose-400 w-full rounded-2xl h-4 animate-pulse'></div>
                  <div className='bg-rose-400 w-full rounded-2xl h-4 animate-pulse'></div>
                  <div className='bg-rose-400 w-full rounded-2xl h-4 animate-pulse'></div>
                </section>
              </div>
              ))

            ) : (
              data.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isInCart={false}
                />
              ))
            )
          )
          }

        </div>

      </main>

      {
        isError ? (
          <p>Error: {error.message}</p>
        ) : (
          isPending ? (
            <div className='w-full xl:w-[clamp(16rem,27vw,32rem)] p-8 bg-rose-300 rounded-2xl flex flex-col mb-8 gap-8 animate-pulse'>
              <div className='bg-rose-400 animate-pulse rounded-2xl w-1/2 h-16'></div>

              <div className='bg-rose-400 animate-pulse rounded-2xl w-full h-48 flex justify-center items-center'>
                <div className='bg-rose-500 rounded-3xl animate-pulse w-1/2 h-28'></div>
              </div>

              <div className='bg-rose-400 animate-pulse rounded-4xl w-full h-16'></div>
            </div>
          ) : (
            <CardDrawer quantity={5} />
          )
        )
      }

    </div>
  )
}
