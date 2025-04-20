import React from 'react';
import Banner from '../components/Banner';
import DoctorsContainer from '../components/DoctorsContainer';
import { useLoaderData } from 'react-router';

const Home = () => {

    const doctorsData = useLoaderData();
    // console.log(doctorsData)

    return (
        <>
            <Banner/>
            <DoctorsContainer doctorsData = {doctorsData} />
        </>
    );
};

export default Home;