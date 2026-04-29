import React from 'react'
import {ArrowRightLeft ,ShieldCheck, Landmark} from 'lucide-react'
const Page3 = () => {
  return (
    <div className='h-full w-full px-25'>
        <div className='flex flex-col justify-center items-center gap-7 '>
            <p className='text-cyan-600 text-[12px]'>WHY US</p>
            <h1 className='text-4xl text-cyan-950 font-semibold'>Why they prefer Finpay</h1>
        </div>
        <div className='py-10 flex justify-center items-center gap-10 w-full'>
            <div className="card-left h-70 p-10 bg-blue-50 w-1/3 rounded-2xl">
                <h1 className='text-8xl text-cyan-950 py-5 font-semibold'>3k+</h1>
                <p className='py-5 text-2xl'>Bussoness alresdy running on Finpay</p>
            </div>
            <div className="card-right h-70 p-10 bg-blue-50 w-1/3 rounded-2xl">
                <p className='text-cyan-950 text-2xl font-semibold py-5'>Instant withdraw your funds at any time</p>
                <div className='flex justify-center py-5 gap-5'>
                     <ShieldCheck size={60} strokeWidth={2} className='bg-cyan-950 rounded-2xl px-2 text-white' />
                     <ArrowRightLeft size={60} strokeWidth={0.7} className='text-gray-200 ' />
                     <Landmark strokeWidth={1} size={60} className='text-white bg-black rounded-full p-3' />
                </div>
            </div>
        </div>
        <div></div>
    </div>
  )
}

export default Page3