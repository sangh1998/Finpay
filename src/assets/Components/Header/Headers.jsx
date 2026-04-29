import React from 'react'
import Links from '../Links'
import Buttons from '../Buttons'
import {Usb } from 'lucide-react'
const Headers = () => {
  return (
    <div className='flex justify-between items-center py-5 text-cyan-800'>
      <h1 className='text-3xl flex items-center font-bold'><Usb size={32} />Finpay</h1>
      <Links/>
      <div className="flex gap-5">
        <Buttons label="Login"/>
        <Buttons label="SignUp"/>
      </div>
      
    </div>
  )
}

export default Headers