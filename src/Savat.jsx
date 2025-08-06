import React from 'react'
import Coffee from '../public/Coffee.png'
const Savat = () => {
  return (
    <div className='bg-[#efb9ac] w-full h-[40rem]'>
      <div>
        <div className='flex justify-center'>
          <img className='w-[15rem] mt-[5rem]' src={Coffee} alt="" />
        </div>
        <div className='flex justify-center mt-[1rem]'>
          <h1 className='text-[1.5rem] font-thin'>Karzinkada hali hech narsa yoq!</h1>
        </div>
        <div className='mt-[2rem]'>
          <h1 className='text-[3rem] font-bold flex justify-center text-[#f39279]'>HARIDINGIZNI QILISHINGIZNI</h1>
          <h1 className='text-[3rem] font-bold pl-[35rem] text-[#f39279]'>KUTIB QOLAMIZ!!!</h1>
        </div>
      </div>
    </div>
  )
}

export default Savat