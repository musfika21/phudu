import React, { useState } from 'react';
import Banner from '../components/Banner';
import DoctorsContainer from '../components/DoctorsContainer';
import { useLoaderData } from 'react-router';
import Services from '../components/Services';

const Home = () => {
    const doctorsData = useLoaderData();

    // Log doctorsData to verify its structure
    console.log('doctorsData:', doctorsData);

    const [doctor, setDoctor] = useState(doctorsData);

    const handleSearch = (e, text) => {
        e.preventDefault();
        if (!text || text.trim() === '') {
            setDoctor(doctorsData); // Reset to full list if search is empty
            return;
        }

        const searchTerm = text.trim().toLowerCase();
        const searchedDoctor = doctorsData.filter((item) => {
            // Safely access name and specialty
            const name = item?.name ? item.name.toLowerCase() : '';
            const specialty = item?.specialty ? item.specialty.toLowerCase() : '';

            // Check for partial matches in name or specialty
            return name.includes(searchTerm) || specialty.includes(searchTerm);
        });

        // Log the filtered result to debug
        console.log('searchTerm:', searchTerm, 'searchedDoctor:', searchedDoctor);

        setDoctor(searchedDoctor);
    };

    return (
        <>
            <Banner handleSearch={handleSearch} />
            <DoctorsContainer doctorsData={doctor} />
            <Services />
        </>
    );
};

export default Home;