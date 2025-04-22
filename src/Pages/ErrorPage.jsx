import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div>
            <Navbar />
            <div className='min-h-[calc(100vh-84px)] max-w-11/12 mx-auto px-8 md:px-12 lg:px-16'>
                <div className='flex justify-center items-center relative'>
                    <h1 className='text-[#1e1e1e10] text-[400px] font-bold'>4 0 4</h1>
                </div>
                <div className='absolute top-70 left-100'>
                    <p className='text-center text-7xl text-[#1e1e1eAd]'>Sorry!</p>
                    <p className='text-center text-8xl text-[#1e1e1eAd]'>Page not Found</p>
                    <div className='flex justify-center mt-3'>
                        <Link to= '/'>
                            <button className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl btn-neutral">Go Home</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;