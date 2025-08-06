import React, { useState } from 'react'
import Bannerr from './assets/Bannerr.png'
import Qizlar from '../public/Qizlar.png'
import Qizlar2 from '../public/Qizlar2.png'
import Qizlar3 from '../public/Qizlar3.png'
import Qizlar4 from '../public/Qizlar4.png'
import Gidrafilniyog from '../public/Gidrafilniyog.png'
import Gidrafilniyog2 from '../public/Gidrafilniyog2.png'
import Namlantiruvchi from '../public/Namlantiruvchi.png'
import Namlantiruvchi2 from '../public/Namlantiruvchi2.png'
import Penka from '../public/Penka.png'
import Penka2 from '../public/Penka2.png'
import Serum from '../public/Serum.png'
import Serum2 from '../public/Serum2.png'
import Doglar from '../public/Doglar.png'
import Doglar2 from '../public/Doglar2.png'
import Droplets from '../public/Droplets.png'
import Droplets2 from '../public/Droplets2.png'
import Eye from '../public/Eye.png'
import Eye2 from '../public/Eye2.png'
import Gold from '../public/Gold.png'
import Gold2 from '../public/Gold2.png'
import Videoo from '../public/Video.mp4'
import CarouselComponent from './Carusel'
import Qizlar5 from '../public/Qizlar5.png'
import Qizlar6 from '../public/Qizlar6.png'
import Qizlar7 from '../public/Qizlar7.png'
const Mio = () => {
    const [hover, setHover] = useState(false)
    const [hover2, setHover2] = useState(false)
    const [hover3, setHover3] = useState(false)
    const [hover4, setHover4] = useState(false)
    const [hover5, setHover5] = useState(false)
    const [hover6, setHover6] = useState(false)
    const [hover7, setHover7] = useState(false)
    const [hover8, setHover8] = useState(false)



    return (
        <div className='bg-[#efb9ac]'>

            <div className='flex'>
                <div>
                    <video className='w-[48rem] h-[650px] rounded-lg ' loop muted autoPlay controls>
                        <source src="/Video.mp4" type='video/mp4' />
                    </video>
                </div>

                <div>
                    <video className='w-[48rem] h-[650px] rounded-lg' loop muted autoPlay controls>
                        <source src="/Video.mp4" type='video/mp4' />
                    </video>
                </div>
            </div>





            <div>
                <div>
                    <h1 className='text-[3rem] text-[#ed6f4f] flex justify-center hover:underline  mt-[8rem] '>TERI PARVARISHI</h1>
                </div>
                <div className='flex justify-center gap-[5rem] mt-[6rem]'>
                    <img className='w-[25rem] h-[23rem] rounded-lg hover:scale-105 shadow-lg transition-transform' src={Qizlar2} alt="" />
                    <img className='w-[22rem] h-[23rem] rounded-lg hover:scale-105 shadow-lg transition-transform' src={Qizlar7} alt="" />
                    <img className='w-[25rem] h-[23rem] rounded-lg hover:scale-105 shadow-lg transition-transform' src={Qizlar} alt="" />

                </div>
                <div className='flex justify-center gap-[5rem] mt-[4rem]'>
                    <img className='w-[25rem] h-[23rem] rounded-lg hover:scale-105 shadow-lg transition-transform' src={Qizlar6} alt="" />
                    <img className='w-[22rem] h-[23rem] rounded-lg hover:scale-105 shadow-lg transition-transform' src={Qizlar3} alt="" />
                    <img className='w-[25rem] h-[23rem] rounded-lg hover:scale-105 shadow-lg transition-transform' src={Qizlar4} alt="" />

                </div>
            </div>




            <div>
                <div className='w-full h-[1px] bg-gray-300 mt-[4]'>
                    <h1 className='text-[3rem] text-[#f3e4df] flex justify-center mt-[10rem] hover:underline '>Malumotlar</h1>
                </div>
                <div className='flex justify-center gap-[8rem] mt-[10rem]'>
                    <img className='h-[30rem] w-[20rem]' onMouseEnter={() => setHover(false)} onMouseLeave={() => setHover(true)} src={hover ? Gidrafilniyog2 : Gidrafilniyog} alt=""
                    />
                    <img className='h-[30rem] w-[20rem]' onMouseEnter={() => setHover2(false)} onMouseLeave={() => setHover2(true)} src={hover2 ? Namlantiruvchi2 : Namlantiruvchi} alt=""
                    />
                    <img className='h-[30rem] w-[20rem]' onMouseEnter={() => setHover3(false)} onMouseLeave={() => setHover3(true)} src={hover3 ? Penka2 : Penka} alt=""
                    />
                </div>



                <div className='flex justify-center gap-[8rem] mt-[10rem]'>
                    <img className='h-[30rem] w-[20rem]' onMouseEnter={() => setHover4(false)} onMouseLeave={() => setHover4(true)} src={hover4 ? Serum2 : Serum} alt=""
                    />
                    <img className='h-[30rem] w-[20rem]' onMouseEnter={() => setHover5(false)} onMouseLeave={() => setHover5(true)} src={hover5 ? Doglar2 : Doglar} alt=""
                    />
                    <img className='h-[30rem] w-[20rem]' onMouseEnter={() => setHover6(false)} onMouseLeave={() => setHover6(true)} src={hover6 ? Droplets2 : Droplets} alt=""
                    />
                </div>



                <div className='flex justify-center gap-[8rem] mt-[10rem]'>
                    <img className='h-[30rem] w-[20rem]' onMouseEnter={() => setHover7(false)} onMouseLeave={() => setHover7(true)} src={hover7 ? Eye2 : Eye} alt=""
                    />
                    <img className='h-[30rem] w-[20rem]' onMouseEnter={() => setHover8(false)} onMouseLeave={() => setHover8(true)} src={hover8 ? Gold2 : Gold} alt=""
                    />
                    <img className='h-[30rem] w-[20rem]' onMouseEnter={() => setHover6(false)} onMouseLeave={() => setHover6(true)} src={hover6 ? Droplets2 : Droplets} alt=""
                    />
                </div>
            </div>


            <div className=' mx-10 mt-[11rem] bg-gray-300 h-[1px]'></div>

            <div>
                <div>
                    <CarouselComponent />
                </div>
            </div>
        </div>
    )
}

export default Mio 