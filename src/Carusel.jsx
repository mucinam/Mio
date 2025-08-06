import React, { useEffect } from 'react'
import Acne from '../public/Acne.png'
import Lifting from '../public/Lifting.png'
import { Carousel } from "flowbite-react";
import Mitilyarka from '../public/Mitilyarka.png'
import Niqob from '../public/Niqob.png'
import Qol from '../public/Qol.png'
import Skrab from '../public/Skrab.png'
const CarouselComponent = () => {
    return (
        <div className="h-[45rem]  flex justify-center gap-10 py-[10rem] ">
            <Carousel className='h-[30rem] w-[40rem]'>
                <img className='w-[30rem] h-[28rem] rounded-lg' src={Acne} alt="..." />
                <img className='w-[30rem] h-[28rem] rounded-lg' src={Lifting} alt="..." />
                <img className='w-[30rem] h-[28rem] rounded-lg' src={Mitilyarka} alt="" />
            </Carousel>
            <Carousel className='h-[30rem] w-[40rem]'>
                <img className='w-[30rem] h-[28rem] rounded-lg' src={Niqob} alt="..." />
                <img className='w-[30rem] h-[28rem] rounded-lg' src={Qol} alt="..." />
                <img className='w-[30rem] h-[28rem] rounded-lg' src={Skrab} alt="" />
            </Carousel>
        </div>
    );
}

export default CarouselComponent
