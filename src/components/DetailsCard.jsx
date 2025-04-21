import React from 'react';

const DetailsCard = ({ doctor }) => {
    // console.log(doctor)
    const { doctorImage, name, education, collegeName, registrationNumber, availableDays, consultationFee, workingPlace } = doctor;

    return (
        <>
            <div className='bg-white flex gap-10 p-10 rounded-2xl'>
                <div>
                    <img src={doctorImage} alt="" />
                </div>
                <div>
                    <h3 className='text-4xl font-bold'>{name}</h3>
                    <p className='text-[#0F0F0F99] text-lg mt-2'>{education}</p>
                    <p className='text-[#0F0F0F99] text-lg '>{collegeName}</p>
                    <p className='text-[#0F0F0F80] text-xl mt-2'>Working at: </p>
                    <p className='font-bold text-lg'>{workingPlace}</p>
                    <div className='flex gap-5 items-center ml-4 mb-3'>
                        <span className='text-[#0F0F0FB3] font-bold border-2 px-1 rounded-full text-xs'>R</span>
                        <p className='text-[#0F0F0FB3] text-sm font-medium'>Reg No: {registrationNumber}</p>
                    </div>
                    <div>
                        <p>Availability: </p>
                        {
                            availableDays.map((day) => <button className=''>{day}</button>)
                        }
                    </div>
                    <div className='flex gap-2'>
                        <p>Consultation Fee:</p>
                        <p>Taka: {consultationFee}</p>
                        <p>(Incl. Vat)<span> Per consultation</span></p>
                    </div>
                    
                </div>
            </div>
        </>
    );
};

export default DetailsCard;