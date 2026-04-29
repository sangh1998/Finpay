import React from 'react'
import { CircleArrowOutDownLeft,CreditCard ,Landmark,Wifi } from 'lucide-react';

const Card = () => {
  return (
    <div className='relative'>
        <div className="card bg-white rounded-2xl shadow-2xl shadow-black-[50] p-7">
            <div className="flex gap-5">
                <CircleArrowOutDownLeft   size={46} className='text-white p-1 rounded rotate-90 bg-cyan-800' />
                <div className=''>
                    <p className='text-[18px] text-cyan-900'>Sanghratna Chikate</p>
                    <p className='text-[16px] text-gray-500'>sanghratnchikate@gmail.com</p>
                </div>
            </div>
            <div className='border-2 border-gray-400 rounded-2xl p-3 mt-5'>
                <p className='text-[14px] text-gray-500'> invoice </p>
                <h1 className='text-2xl font-semibold'>$18,234,234</h1>
                <div className='flex justify-between'><span className='text-[14px] text-gray-500'>April 21 2028</span> <p>Download</p></div>
            </div>
            <div className='flex flex-col gap-3'>
            <button type='radio' className='w-full text-cyan-750 mt-4 rounded-2xl  flex ps-10 py-3 border-2 border-gray-400 hover:border-cyan-800 active:border-cyan-800 gap-3'><CreditCard /> Credit Card</button>
            <button className='w-full text-cyan-750 rounded-2xl  flex ps-10 py-3 border-2 border-gray-400 hover:border-cyan-800 active:border-cyan-800 gap-3'><Landmark /> Bank Account</button>
            <button className='w-full text-white py-2 rounded-2xl bg-cyan-800'> Pay</button>
            </div>
        </div>
        <div className="mini-card absolute bg-cyan-600 -top-8 -right-8 w-1/2 h-5/8 rounded-2xl p-5 flex flex-col justify-between">
           <div>
            <p className='text-[12px] text-white'> Credit Card</p>
           <pre className='text-white' >234 **** ****
           </pre>
           </div>
           <div className='text-white flex justify-between text-2xl font-bold '>
                <h1>VISA</h1>  <Wifi />
           </div>
        </div>
    </div>
  )
}

export default Card