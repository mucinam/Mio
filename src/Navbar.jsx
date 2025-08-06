import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className='bg-[#faa38d] sticky top-0  w-full z-50 shadow-md h-[6rem] rounded-lg'>
            <div className='flex justify-between items-center px-6 py-4'>
                <img className='w-[4rem] h-[4rem]'
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3TaioATWhI_KjpkO5a9WOwghrbfc9qDhTSg&s"
                    alt="Logo" />
                <ul className='flex gap-10 text-[#e95834]'>
                    <li className='hover:underline'>
                        <Link to={'/'}>MIO</Link>
                    </li>
                    <li className='hover:underline'>
                        <Link to={'/kasmetika'}>KASMETIKA</Link>
                    </li>
                    <li className='hover:underline'>
                        <Link to={'/natijalar'}>NATIJALAR</Link>
                    </li>
                    <li className='hover:underline'>
                        <Link to={'/savat'}>SAVAT</Link>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;
