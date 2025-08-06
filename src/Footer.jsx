import React from 'react'
import Iconka from '../public/Iconka.png'
import Telegram from '../public/Telegram.png'
import F from '../public/F.jpg'
const Footer = () => {
  return (
    <>
      <section className='w-full h-[6rem] bg-[#f6d6ce] flex items-center  '>

        <div className='pl-[10rem] flex'>
          <div className='flex items-center w-[2rem]'>

            <a className='hover:underline text-[0.8rem]' href="https://www.instagram.com/miobeautyuz/">
              <img src={Iconka} alt="https://www.instagram.com/miobeautyuz/" />
            </a>
          </div>

          <div className='flex items-center  w-[2rem]'>
            <a className='text-[0.8rem] hover:underline' href="https://l.instagram.com/?u=http%3A%2F%2Ft.me%2Fmiobeautyadmin%3Ffbclid%3DPAZXh0bgNhZW0CMTEAAaZ6y1lf_1VOT6Y9d3wyTOxx7EKAkneogkgeOFxCKke5d3y1JRZE0yQi5N8_aem_SihDYGT01jF5CiWkgkQkHQ&e=AT17CkA4lGdR-14qUAO3iaFgKJLNgv8MkUAF8gE5UwtiB03ZeAOOcJy6bs3bBcd2hWIaCvoPv_PNdYS1VnjH7nK2Hn_rSlP5RvS8vOU">
              <img src={Telegram} alt="https://l.instagram.com/?u=http%3A%2F%2Ft.me%2Fmiobeautyadmin%3Ffbclid%3DPAZXh0bgNhZW0CMTEAAaZ6y1lf_1VOT6Y9d3wyTOxx7EKAkneogkgeOFxCKke5d3y1JRZE0yQi5N8_aem_SihDYGT01jF5CiWkgkQkHQ&e=AT17CkA4lGdR-14qUAO3iaFgKJLNgv8MkUAF8gE5UwtiB03ZeAOOcJy6bs3bBcd2hWIaCvoPv_PNdYS1VnjH7nK2Hn_rSlP5RvS8vOU" />
            </a>
          </div>

          <div className='flex items-center w-[2rem]'>
            <a className='text-[0.8rem] hover:underline' href="https://www.facebook.com/">
              <img className='rounded-full' src={F} alt="https://www.facebook.com/" />
            </a>
          </div>
        </div>

        <div className='pl-[12rem] flex justify-center  gap-[4rem]' >
          <div className='hover:underline'>
            <a className='text-orange-500' href="http://localhost:5173/">MIO</a>
          </div>
          <div className='hover:underline'>
            <a className='text-orange-500' href="http://localhost:5173/kasmetika">KARZINKA</a>
          </div>
          <div className='hover:underline'>
            <a className='text-orange-500' href="http://localhost:5173/natijalar">NATIJALAR</a>

          </div>
          <div className='hover:underline '>
            <a className='text-orange-500' href="http://localhost:5173/savat">SAVAT</a>
          </div>
        </div>
        <div>
          <p className='pl-[6rem] text-orange-500'>2025 000 MIO. Barcha huquqlar himoyalangan.</p>
        </div>
      </section>
    </>
  )
}

export default Footer