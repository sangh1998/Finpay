import React from 'react'
import Cardss from './Cardss'

const Page2 = () => {
  return (
    <div className='mx-20 bg-white rounded-2xl relative -top-40 p-20 shadow-2xl shadow-black-[100]'>
        <div>
            <div className="head uppercase text-[12px] text-cyan-500">future payment</div>
            <div className="flex gap-50 py-3">
                <h1 className='text-5xl text-cyan-950 w-5/5 font-semibold'>Experience That Grows with your scale</h1>
                <p className='text-gray-400'>Lorem ipsum dolor sit Lorem ipsum dolor sit  amet consectetur adipisicing elit. Nostrum esse ea, molestias ducimus distinctio officiis quo consequuntur 
                    iusto.</p>
            </div>
        </div>
        <Cardss/>
    </div>
  )
}

export default Page2