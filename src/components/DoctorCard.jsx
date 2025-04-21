import React from 'react';
import { Link } from 'react-router';

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const DoctorCard = ({ doctor }) => {
    const { id, doctorImage, availableDays, experience, name, education, registrationNumber } = doctor;

    const today = new Date().getDay();
    const todayName = days[today];

    const isMatched = availableDays.includes(todayName);

    return (
        <div className='bg-white flex flex-col rounded-3xl p-4'>
            <div className='w-60 mx-auto py-3 bg-[#1e1e1e15] mb-4 rounded-4xl border border-blue-200'>
                <img className='w-40 rounded-full mx-auto' src={doctorImage} alt="" />
            </div>
            {/* buttons */}
            <div className='pl-5'>
                <button className={`btn btn-sm ${isMatched ? 'bg-green-200 text-green-600 border-green-500 rounded-4xl' : 'bg-red-200 text-red-600 border-red-500 rounded-4xl'} mr-3`}>
                    {isMatched ? 'Available Today' : 'Unavailable Today'}
                </button>
                <button className='btn btn-sm bg-blue-100 text-blue-500 border-blue-600 rounded-4xl'>{experience}+ Experience</button>
            </div>
            {/* content */}
            <h4 className='text-xl font-bold ml-5 mt-2'>{name}</h4>
            <p className='text-[#0F0F0F99] text-sm font-medium ml-5 mt-2'>
                {education}</p>
            <div className='border border-[#0F0F0F33] border-dashed my-3'></div>
            <div className='flex gap-5 items-center ml-4 mb-3'>
                <span className='text-[#0F0F0FB3] font-bold border-2 px-1 rounded-full text-xs'>R</span>
                <p className='text-[#0F0F0FB3] text-sm font-medium'>Reg No: {registrationNumber}</p>
            </div>
            <Link to = {`/doctorsDetails/${id}`}>
                <button className='btn border text-blue-600 text-xl border-blue-600 rounded-4xl bg-white w-full'> View Details</button>
            </Link>
        </div>
    );
};

export default DoctorCard;
