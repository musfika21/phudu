import React from 'react';
import Banner from '../components/Banner';
import DoctorsContainer from '../components/DoctorsContainer';
import { useLoaderData } from 'react-router';
import Services from '../components/Services';

const Home = () => {

    const doctorsData = useLoaderData();
    // console.log(doctorsData)

    return (
        <>
            <Banner/>
            <DoctorsContainer doctorsData = {doctorsData} />
            <Services/>
        </>
    );
};

export default Home;