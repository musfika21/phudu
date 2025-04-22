import React from 'react';
import { Link } from 'react-router';

const EmptyBookings = () => {
    return (
        <div>
            <h3 className='text-5xl text-center font-bold mb-5 text-[#0F0F0F] pt-20'>You Have not Booked any appointment yet</h3>
            <p className='text-[#0F0F0F] w-4/5 mx-auto text-center pb-5'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
            <Link to = '/'>
                <div className='flex justify-center'>
                    <button
                        className='bg-[#176AE5] font-medium text-white px-6 py-3 rounded-2xl text-lg my-3 cursor-pointer'
                    >Book an Appointment</button>
                </div>
            </Link>
        </div>
    );
};

export default EmptyBookings;