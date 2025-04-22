import React, { useState } from 'react';
import bannerImg from '../assets/banner-img-1.png';

const Banner = ({ handleSearch }) => {
    const [searchText, setSearchText] = useState('');

    return (
        <div className='bg-gradient-to-b from-transparent to-white border-3 rounded-4xl border-white py-10 px-15'>
            <h3 className='text-5xl text-center font-bold mb-5 text-[#0F0F0F]'>
                Dependable Care, Backed by Trusted<br /> Professionals.
            </h3>
            <p className='text-[#0f0f0f] text-center text-sm w-10/12 mx-auto mb-5'>
                Our platform Connectors you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
            </p>
            <form
                onSubmit={(e) => {
                    handleSearch(e, searchText);
                    setSearchText('');
                }}
                className='flex flex-col md:flex-row lg:flex-row justify-center mb-5'
            >
                <input
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className='bg-white px-4 py-2 rounded-4xl w-full lg:w-2/3 mr-3 border border-[#0f0f0f50] focus:outline-none mb-3 lg:mb-0'
                    placeholder='Search any doctor...'
                    type="text"
                />
                <input
                    className='bg-[#176AE5] text-white px-5 py-2 font-medium cursor-pointer rounded-4xl text-lg'
                    type="submit"
                    value="Search Now"
                />
            </form>
            <div className='flex justify-center gap-10'>
                <img className='w-3/7' src={bannerImg} alt="" />
                <img className='w-3/7' src={bannerImg} alt="" />
            </div>
        </div>
    );
};

export default Banner;