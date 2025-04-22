import React from 'react';
import { Link } from 'react-router';

const ErrorDoctor = () => {
    return (
        <div className='flex flex-col justify-center items-center bg-white rounded-3xl py-20 px-10'>
            <h1 className='text-3xl md:text-4xl lg:text-5xl font-medium text-red-500'>No Doctor Found!!</h1>
            <p className='text-xl md:text-2xl lg:text-3xl text-[#0F0F0FB0] my-5 text-center'>No Doctor found with this Registration Number</p>
            <Link to='/'>
                <button className='btn btn-neutral'>View all Doctors</button>
            </Link>
        </div>
    );
};

export default ErrorDoctor;