import React from 'react'
import { ArrowRightLeft,Landmark,ShieldHalf } from 'lucide-react';

const Cardss = () => {
  return (
    <div className='py-10 flex gap-20'>
        <div>
            <ArrowRightLeft size={38} strokeWidth={1} className='my-5' />
        <h1 className='text-cyan-900'>Free Transfer</h1>
        <p className='text-gray-400 py-5'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorum rerum tempore corporis.</p>
        </div>
        <div>
            <Landmark size={36} strokeWidth={1} className='my-5' />
        <h1 className='text-cyan-900'>Free Transfer</h1>
        <p className='text-gray-400 py-5'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorum rerum tempore corporis.</p>
        </div>
        <div>
            <ShieldHalf size={36} strokeWidth={1} className='my-5'/>
        <h1 className='text-cyan-900'>Free Transfer</h1>
        <p className='text-gray-400 py-5'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorum rerum tempore corporis.</p>
        </div>
    </div>
  )
}

export default Cardss