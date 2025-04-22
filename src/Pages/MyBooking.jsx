import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getBookings } from '../utils';
import EmptyBookings from '../components/EmptyBookings';
import AppointmentCard from '../components/AppointmentCard';

const MyBooking = () => {

    const doctorsData = useLoaderData();
    // console.log(doctorsData)
    const [ displayBookings, setDisplayBookings ] = useState([]);
    // console.log(displayBookings)
    useEffect(() =>{
        const savedBookings = getBookings();
        setDisplayBookings(savedBookings);
    }, []);

    if(displayBookings.length < 1) return <EmptyBookings/>
    return (
        <>
            <h3 className='text-3xl md:text-4xl lg:text-5xl text-center font-bold mb-5 text-[#0F0F0F] pt-20'>My Today Appointments</h3>
            <p className='text-[#0F0F0F] w-4/5 mx-auto text-center pb-5'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
            {
                displayBookings.map((singleBooking) =>
                    <AppointmentCard 
                        key={singleBooking.id}
                        doctorsData = {doctorsData}
                        singleBooking = {singleBooking} 
                    />)
            }
        </>
    );
};

export default MyBooking;