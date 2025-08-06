import React from 'react'
import Natijalarr from '../public/Natijalarr.png'
import Natijalar2 from '../public/Natijalar2.png'
import Natijalar3 from '../public/Natijalar3.png'
import Natijalar4 from '../public/Natijalar4.png'
import Natijalar5 from '../public/Natijalar5.png'
import Natijalar7 from '../public/Natijalar7.png'
import Natijalar8 from '../public/Natijalar8.png'
import Otzif from '../public/Otzif.jpg'
import Otzif2 from '../public/Otzif2.jpg'
import Otzif3 from '../public/Otzif3.jpg'
import Otzif4 from '../public/Otzif4.jpg'
import Otzif5 from '../public/Otzif5.jpg'
import Otzif6 from '../public/Otzif6.jpg'
import Otzif7 from '../public/Otzif7.jpg'
import Otzif8 from '../public/Otzif8.jpg'
import Otzif9 from '../public/Otzif9.jpg'
import Otzif10 from '../public/Otzif10.jpg'

const Natijalar = () => {
    return (
        <div className='bg-[#efb9ac]'>
            <div className='flex justify-center gap-10 pt-[5rem]'>
                <img className='w-[18rem] h-[18rem] rounded-lg hover:scale-105' src={Natijalar2} alt="" />
                <div className='flex gap-10'>
                    <img className='w-[18rem] h-[18rem] rounded-lg hover:scale-105' src={Natijalar3} alt="" />
                    <img className='w-[18rem] h-[18rem] rounded-lg hover:scale-105' src={Natijalar4} alt="" />
                </div>
                <img className='w-[18rem] h-[18rem] rounded-lg hover:scale-105' src={Natijalar5} alt="" />
            </div>



            <div>
                <div className='flex justify-center gap-[5rem] pt-[5rem]'>
                    <img className='w-[22rem] h-[18rem] rounded-lg hover:scale-105' src={Otzif3} alt="" />
                    <img className='w-[22rem] h-[18rem] rounded-lg hover:scale-105' src={Otzif2} alt="" />
                    <img className='w-[22rem] h-[18rem] rounded-lg hover:scale-105' src={Otzif3} alt="" />
                </div>
                <div className='flex justify-center gap-[5rem] pt-[3rem]'>
                    <img className='w-[22rem] h-[18rem] rounded-lg hover:scale-105' src={Otzif6} alt="" />
                    <img className='w-[22rem] h-[18rem] rounded-lg hover:scale-105' src={Otzif4} alt="" />
                    <img className='w-[22rem] h-[18rem] rounded-lg hover:scale-105' src={Otzif5} alt="" />
                </div>
                <div className='flex justify-center gap-[5rem] pt-[3rem]'>
                    <img className='w-[22rem] h-[18rem] rounded-lg hover:scale-105' src={Otzif7} alt="" />
                    <img className='w-[22rem] h-[18rem] rounded-lg hover:scale-105' src={Otzif} alt="" />
                    <img className='w-[22rem] h-[18rem] rounded-lg hover:scale-105' src={Otzif8} alt="" />
                </div>
            </div>




            <div className='flex justify-center gap-10 mt-[4rem]'>
                <img className='w-[30rem] h-[20rem] rounded-lg hover:scale-105' src={Natijalar7} alt="" />
                <img className='w-[30rem] h-[20rem] rounded-lg hover:scale-105' src={Natijalar8} alt="" />
                <img className='w-[20rem] h-[20rem] rounded-lg hover:scale-105' src={Natijalarr} alt="" />

            </div>
        </div>
    )
}

export default Natijalar