import React from 'react';
import logoImg from '../assets/logo.png';
import { NavLink } from 'react-router';
import { AlignJustify } from 'lucide-react';

const Navbar = () => {

    return (
        <div className='py-4 bg-[#1e1e1e15]'>
            <nav className='flex items-center justify-between max-w-6/7 mx-auto'>
                <div className='flex items-center gap-3'>
                    {/* responsive dropdown */}
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="cursor-pointer lg:hidden">
                            <AlignJustify />
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><NavLink
                                className={({ isActive }) =>
                                    isActive ? "underline" : ''}
                                to='/'>Home</NavLink></li>
                            <li><NavLink
                                className={({ isActive }) =>
                                    isActive ? "underline underline-offset-8" : ''}
                                to='/myBookings'>My Bookings</NavLink></li>
                            <li><NavLink
                                className={({ isActive }) =>
                                    isActive ? "underline underline-offset-8" : ''}
                                to='/blogs'>Blogs</NavLink></li>
                            <li><NavLink
                                className={({ isActive }) =>
                                    isActive ? "underline underline-offset-8" : ''}
                                to={'contactUs'}
                            >Contact Us</NavLink></li>
                        </ul>
                    </div>
                    <img className='h-8' src={logoImg} />
                    <h2 className="text-2xl font-medium">Phudu</h2>
                </div>
                <div>
                    <ul className='hidden lg:flex gap-10 text-lg'>
                        <li><NavLink
                            className={({ isActive }) =>
                                isActive ? "underline underline-offset-8" : ''}
                            to='/'>Home</NavLink></li>
                        <li><NavLink
                            className={({ isActive }) =>
                                isActive ? "underline underline-offset-8" : ''}
                            to='/myBookings'>My Bookings</NavLink></li>
                        <li><NavLink
                            className={({ isActive }) =>
                                isActive ? "underline underline-offset-8" : ''}
                            to='/blogs'>Blogs</NavLink></li>
                        <li><NavLink
                            className={({ isActive }) =>
                                isActive ? "underline underline-offset-8" : ''}
                            to='contactUs'>Contact Us</NavLink></li>
                    </ul>
                </div>
                <div>
                    <button className='bg-[#176AE5] font-medium text-white px-6 py-3 rounded-4xl text-lg'>Emergency</button>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;