import React, { useEffect, useState } from 'react';
import DoctorCard from './DoctorCard';

const DoctorsContainer = ({doctorsData}) => {
    // console.log(doctorsData);
    const [ displayDoctors, setDisplayDoctors ] = useState([])
    const [ showAll, setShowAll ] = useState(false);

    useEffect(() => {
        if(showAll){
            setDisplayDoctors(doctorsData);
        } else{
            setDisplayDoctors(doctorsData.slice(0, 6))
        }
    }, [ doctorsData, showAll]);

    

    return (
        <>
            <h3 className='text-3xl md:text-4xl lg:text-5xl text-center font-bold mb-5 text-[#0F0F0F] mt-20'>Our Best Doctors</h3>
            <p className='text-[#0F0F0F] w-4/5 mx-auto text-center pb-5'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {
                    displayDoctors.map((doctor) => 
                        <DoctorCard 
                            key={doctor.id}
                            doctor = {doctor}
                        />)
                }
            </div>
            <div className='flex justify-center'>
                <button 
                    onClick={() => {
                        setShowAll(prev => !prev)
                        if (showAll) {
                            window.scrollTo(0, 730);
                        }
                    }}
                    className='bg-[#176AE5] font-medium text-white px-6 py-3 rounded-4xl text-lg my-8'>{showAll ? "Show Less Doctors" : "Show All Doctors"}
                </button>
            </div>
        </>
    );
};

export default DoctorsContainer;