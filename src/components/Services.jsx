import React from 'react';
import doctorsImg from '../assets/success-doctor.png';
import ratingImg from '../assets/success-review.png';
import patientImg from '../assets/success-patients.png';
import staffImg from '../assets/success-staffs.png'

const Services = () => {
    return (
        <>
            <h3 className='text-5xl text-center font-bold mb-5 text-[#0F0F0F] mt-20'>We Provide Best Medical Services</h3>
            <p className='text-[#0F0F0F] w-4/5 mx-auto text-center pb-5'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
            <div className='grid grid-cols-2 lg:grid-cols-4 gap-5 pb-15'>
            <div className='bg-white rounded-2xl p-4 md:p-6 lg:p-8'>
                    <img src={doctorsImg} alt="" />
                    <h1 className='text-3xl md:text-4xl lg:text-6xl font-bold my-3'>467+</h1>
                    <p className='text-[#0F0F0F99] md:text-lg text-xl font-medium'>Total Reviews</p>
                </div>

                <div className='bg-white rounded-2xl p-4 md:p-6 lg:p-8'>
                    <img src={ratingImg} alt="" />
                    <h1 className='text-3xl md:text-4xl lg:text-6xl font-bold my-3'>467+</h1>
                    <p className='text-[#0F0F0F99] md:text-lg text-xl font-medium'>Total Reviews</p>
                </div>

                <div className='bg-white rounded-2xl p-4 md:p-6 lg:p-8'>
                    <img src={patientImg} alt="" />
                    <h1 className='text-3xl md:text-4xl lg:text-6xl font-bold my-3'>467+</h1>
                    <p className='text-[#0F0F0F99] md:text-lg text-xl font-medium'>Total Reviews</p>
                </div>

                <div className='bg-white rounded-2xl p-4 md:p-6 lg:p-8'>
                    <img src={staffImg} alt="" />
                    <h1 className='text-3xl md:text-4xl lg:text-6xl font-bold my-3'>467+</h1>
                    <p className='text-[#0F0F0F99] md:text-lg text-xl font-medium'>Total Reviews</p>
                </div>
            </div>
        </>
    );
};

export default Services;