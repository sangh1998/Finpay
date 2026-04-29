import React from 'react'
import Buttons from '../Buttons'
import { ArrowDownToDot } from 'lucide-react';

const LeftSide = () => {
  return (
    <div className=' w-1/2 text-cyan-800 '>
        <h1 className='text-cyan-900 font-semibold text-7xl py-2'>Get paid earily </h1>
        <p className='text-cyan-900 font-display text-6xl py-3'>Save automatically <br /> all your pay.</p>
        <div className='py-5 w-3/4 text-gray-500'>
            Support small bussiness with simple invoicing,
            powerfull integrations, and cash flow management tools. 
        </div>
        <div className="inputs flex border-0 py-2">
            <input type="search" name="" id="" placeholder='Search' className='bg-white px-5 rounded-bl-sm rounded-tl-sm py-2 w-1/2' />
            <Buttons label="search"/>
        </div>
        <div className="links flex gap-10 text-3xl py-5 font-bold">
            <h1>Klarna</h1>
            <h1>coinbase</h1>
            <h1 className='flex items-center'><ArrowDownToDot size={30} />instacart</h1>
        </div>
    </div>
  )
}

export default LeftSide