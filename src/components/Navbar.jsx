import React from 'react';
import logoImg from '../assets/logo.png';
import { NavLink } from 'react-router';
import { AlignJustify } from 'lucide-react';

const Navbar = () => {

    return (
        <div className='py-4 bg-amber-100'>
            <nav className='flex items-center justify-between max-w-6/7 mx-auto'>
                <div className='flex items-center gap-3'>
                    {/* responsive dropdown */}
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="cursor-pointer lg:hidden">
                            {/* <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg> */}
                            <AlignJustify/>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><NavLink>Home</NavLink></li>
                            <li><NavLink>My Bookings</NavLink></li>
                            <li><NavLink>Blogs</NavLink></li>
                            <li><NavLink>Contact Us</NavLink></li>
                        </ul>
                    </div>
                    <img className='h-8' src={logoImg} />
                    <h2 className="text-2xl font-medium">Phudu</h2>
                </div>
                <div>
                    <ul className='hidden lg:flex gap-10 text-lg'>
                        <li><NavLink>Home</NavLink></li>
                        <li><NavLink>My Bookings</NavLink></li>
                        <li><NavLink>Blogs</NavLink></li>
                        <li><NavLink>Contact Us</NavLink></li>
                    </ul>
                </div>
                <div>
                    <button className='bg-[#176AE5] text-white px-6 py-3 rounded-4xl text-xl'>Emergency</button>
                </div>
            </nav>
        </div>





    );
};

export default Navbar;