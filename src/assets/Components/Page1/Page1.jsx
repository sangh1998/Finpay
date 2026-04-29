import React from 'react'
import Headers from '../Header/Headers'
import LeftSide from './LeftSide'
import RightSide from './RightSide'
import { Link } from 'lucide-react'
import Links from '../Links'

const Page1 = () => {
  return (
    <div className='bg-blue-50 w-full px-20 text-cyan-800 h-[130vh]'>
        <Headers/>
        <div className='flex justify-between py-20 px-5 gap-20'>
          <LeftSide/>
          <RightSide/>
        </div>

    </div>
  )
}

export default Page1