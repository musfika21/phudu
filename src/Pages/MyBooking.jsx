import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getBookings, cancelBooking } from '../utils';
import EmptyBookings from '../components/EmptyBookings';
import AppointmentCard from '../components/AppointmentCard';
import Chart from '../components/Chart';
import { toast, ToastContainer } from 'react-toastify';

const MyBooking = () => {

    const doctorsData = useLoaderData();

    const [displayBookings, setDisplayBookings] = useState([]);

    useEffect(() => {
        const savedBookings = getBookings();
        setDisplayBookings(savedBookings);
    }, []);

    const handleCancelBooking = (id, name) => {
        cancelBooking(id);
        setDisplayBookings(getBookings());
        toast.error(`${name} booking Canceled`);
    }

    if (displayBookings.length < 1) return <EmptyBookings />
    return (
        <div className='pb-10'>
            <Chart displayBookings={displayBookings} />
            <h3 className='text-3xl md:text-4xl lg:text-5xl text-center font-bold mb-5 text-[#0F0F0F] pt-20'>My Today Appointments</h3>
            <p className='text-[#0F0F0F] w-4/5 mx-auto text-center pb-5'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
            <ToastContainer/>
            {
                displayBookings.map((singleBooking) =>
                    <AppointmentCard
                        key={singleBooking.id}
                        doctorsData={doctorsData}
                        singleBooking={singleBooking}
                        deletable={true}
                        handleCancelBooking={handleCancelBooking}
                    />)
            }
        </div>
    );
};

export default MyBooking;