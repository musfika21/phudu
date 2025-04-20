import React from 'react';
import logoImg from '../assets/logo.png';
import { NavLink } from 'react-router';
import { FaFacebook } from "react-icons/fa";
import { FaGithubAlt } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
    return ( 
        <div>
            <div className='flex items-center gap-3'>
                <img className='h-8' src={logoImg} />
                <h2 className="text-2xl font-medium">Phudu</h2>
            </div>
            <div>
                <ul className='hidden lg:flex gap-10'>
                    <li><NavLink>Home</NavLink></li>
                    <li><NavLink>My Bookings</NavLink></li>
                    <li><NavLink>Blogs</NavLink></li>
                    <li><NavLink>Contact Us</NavLink></li>
                </ul>
            </div>
            <div className='border border-[#0F0F0F33]'></div>
            <ul>
                <li><a target='blank' href="https://www.facebook.com/"><FaFacebook /></a></li>
                <li><a target='blank' href="https://github.com/programminghero1"><FaGithubAlt /></a></li>
                <li><a target='blank' href=""><FaLinkedin /></a></li>
                <li><a target='blank' href=""><FaYoutube/></a></li>
            </ul>
        </div>
    );
};

export default Footer;