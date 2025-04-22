import React, { useState } from "react";
import Banner from "../components/Banner";
import DoctorsContainer from "../components/DoctorsContainer";
import { useLoaderData } from "react-router";
import Services from "../components/Services";

const Home = () => {
    const doctorsData = useLoaderData();

    const [doctor, setDoctor] = useState(doctorsData);

    const handleSearch = (e, text) => {
        e.preventDefault();
        if (!text || text.trim() === "") {
            setDoctor(doctorsData);
            return;
        }

        const searchTerm = text.trim().toLowerCase();
        const searchedDoctor = doctorsData.filter((item) => {
            const name = item?.name ? item.name.toLowerCase() : "";
            const specialty = item?.specialty ? item.specialty.toLowerCase() : "";
            return name.includes(searchTerm) || specialty.includes(searchTerm);
        });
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
