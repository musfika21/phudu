import { ShieldAlert } from 'lucide-react';
import React from 'react';
import { addBooking } from '../utils';
import { ToastContainer } from 'react-toastify';

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DetailsCard = ({ doctor }) => {
    // console.log(doctor)
    const { doctorImage, name, education, collegeName, registrationNumber, availableDays, consultationFee, workingPlace } = doctor;

    const today = new Date().getDay();
    const todayName = days[today];

    const isMatched = availableDays.includes(todayName);

    const handleBooking = () =>{
        addBooking(doctor);
        ;
    }

    return (
        <>
            <div className='bg-white flex flex-col lg:flex-row gap-10 p-10 rounded-2xl items-center mb-10'>
                <div>
                    <img src={doctorImage} />
                </div>
                <div className='flex-1'>
                    <h3 className='text-2xl md:text-3xl lg:text-4xl font-bold'>{name}</h3>

                    <p className='text-[#0F0F0F99]  lg:text-lg mt-1 lg:mt-2'>{education}</p>

                    <p className='text-[#0F0F0F99] lg:text-lg '>{collegeName}</p>

                    <p className='text-[#0F0F0F80] text-lg lg:text-xl mt-1 lg:mt-2'>Working at: </p>

                    <p className='font-bold text-xl lg:text-2xl my-1 md:my-2 lg:my-3'>{workingPlace}</p>

                    <div className='border border-[#0F0F0F33] border-dashed my-2 lg:my-3'></div>

                    <div className='flex gap-5 items-center mb-3'>
                        <span className='text-[#0F0F0FB3] font-bold border-2 px-1 rounded-full text-sm'>R</span>
                        <p className='text-[#0F0F0FB3] font-medium'>Reg No: {registrationNumber}</p>
                    </div>

                    <div className='border border-[#0F0F0F33] border-dashed my-2 lg:my-3'></div>

                    <div className='flex flex-col md:flex-row gap-4 md:items-center my-2 md:my-4 lg:my-5'>
                        <p className='text-lg font-medium'>Availability </p>
                        {
                            availableDays.map((day) => <button className='btn bg-[#FFA0001A] text-[#FFA000] border-none rounded-4xl'>{day}</button>)
                        }
                    </div>

                    <div className='flex gap-1 md:gap-2'>
                        <p className='font-light text-sm md:text-lg lg:text-xl'>Consultation Fee:</p>

                        <p className='text-sm md:text-lg lg:text-xl text-[#176AE5] font-thin'>Taka: {consultationFee}</p>

                        <p className='text-sm md:text-lg lg:text-xl text-[#14141480] font-medium'>(Incl. Vat)<span className='text-[#176AE5] '> Per consultation</span></p>
                    </div>
                </div>
            </div>
            {/* appointment booking card */}
            <div className='bg-white gap-10 p-10 rounded-2xl items-center'>
                <h1 className='text-2xl font-bold text-center'>Book an Appointment</h1>

                <div className='border border-[#0F0F0F33] border-dashed my-2 lg:my-3'></div>

                <div className='flex items-center justify-between'>
                    <p className='font-medium'>Availability</p>
                    <button className={`btn btn-sm ${isMatched ? 'bg-green-200 text-green-600 border-green-500 rounded-4xl' : 'bg-red-200 text-red-600 border-red-500 rounded-4xl'} mr-3`}>
                    {isMatched ? 'Doctor Available Today' : 'Doctor Unavailable Today'}
                    </button>
                </div>

                <div className='border border-[#0F0F0F33] border-dashed my-2 lg:my-3'></div>
                
                <p className='btn bg-[#FFA0001A] text-[#FFA000] border-none rounded-4xl my-3'><ShieldAlert className=' text-[#FFA000]' /> Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>

                <ToastContainer/>
                <button
                    onClick={() => handleBooking()}
                    className='bg-[#176AE5] font-medium text-white px-6 py-3 rounded-4xl text-lg w-full mt-5 cursor-pointer'>Book an Appointment
                </button>
            </div>
        </>
    );
};

export default DetailsCard;