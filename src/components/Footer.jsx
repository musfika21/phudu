import React from 'react';
import logoImg from '../assets/logo.png';
import { NavLink } from 'react-router';
import { FaFacebook } from "react-icons/fa";
import { FaGithubAlt } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
    return (
        <div className='py-10'>
            <div className='flex items-center gap-3 justify-center mb-10'>
                <img className='h-8' src={logoImg} />
                <h2 className="text-2xl font-medium">Phudu</h2>
            </div>
            <div className='mb-8'>
                <ul className='flex gap-10 justify-center'>
                    <li><NavLink className={({ isActive }) =>
                        isActive ? "underline underline-offset-8" : ''} to='/'>Home</NavLink></li>
                    <li><NavLink className={({ isActive }) =>
                        isActive ? "underline underline-offset-8" : ''} to='/myBookings'>My Bookings</NavLink></li>
                    <li><NavLink className={({ isActive }) =>
                        isActive ? "underline underline-offset-8" : ''} to='/blogs'>Blogs</NavLink></li>
                    <li><NavLink>Contact Us</NavLink></li>
                </ul>
            </div>
            <div className='border border-[#0F0F0F33] max-w-2/3 mx-auto mb-8'></div>
            <ul className='flex gap-7 justify-center'>
                <li className='text-blue-500'><a className='text-2xl' target='blank' href="https://www.facebook.com/"><FaFacebook /></a></li>
                <li className='text-rose-400'><a className='text-2xl' target='blank' href="https://github.com/programminghero1"><FaGithubAlt /></a></li>
                <li className='text-sky-600'><a className='text-2xl' target='blank' href="https://www.linkedin.com/feed/"><FaLinkedin /></a></li>
                <li className='text-red-500'><a className='text-2xl' target='blank' href="https://www.youtube.com/"><FaYoutube /></a></li>
            </ul>
        </div>
    );
};

export default Footer;